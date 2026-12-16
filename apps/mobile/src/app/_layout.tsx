import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold } from '@expo-google-fonts/inter';
import { SpaceGrotesk_500Medium, SpaceGrotesk_700Bold } from '@expo-google-fonts/space-grotesk';
import { useFonts } from 'expo-font';
import { Stack, type ErrorBoundaryProps } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import * as Updates from 'expo-updates';
import { useEffect } from 'react';
import { Appearance, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';

import { AuthProvider, useAuth } from '@/auth/auth-provider';
import { ErrorScreen } from '@/components/error-screen';
import { withMonitoring } from '@/lib/monitoring';
import { listenToNotificationTaps, registerForPush } from '@/lib/notifications';
// Registra la tarea de ubicación en segundo plano al arrancar (expo-task-manager lo exige).
import '@/service/tracking';
import { colors, scheme } from '@/theme';

SplashScreen.preventAutoHideAsync();

/** Si una pantalla falla al dibujarse, Expo Router muestra esto en vez de cerrar la app. */
export function ErrorBoundary(props: ErrorBoundaryProps) {
  // Si el error ocurrió antes de ocultar el splash, lo ocultamos para que se vea el mensaje.
  useEffect(() => {
    SplashScreen.hideAsync().catch(() => undefined);
  }, []);
  return <ErrorScreen {...props} />;
}

function Navigator() {
  const { loading, session } = useAuth();
  const userId = session?.user.id;

  // Push: registra el token al iniciar sesión y abre la pantalla de la notificación al tocarla.
  useEffect(() => {
    if (userId) registerForPush().catch(() => undefined);
  }, [userId]);
  useEffect(() => listenToNotificationTaps(), []);

  // Tema claro u oscuro: fondo del sistema acorde y recarga si la persona cambia el modo.
  useEffect(() => {
    SystemUI.setBackgroundColorAsync(colors.background).catch(() => undefined);
    const sub = Appearance.addChangeListener(({ colorScheme }) => {
      if ((colorScheme === 'dark' ? 'dark' : 'light') === scheme) return;
      if (Platform.OS === 'web') window.location.reload();
      else Updates.reloadAsync().catch(() => undefined);
    });
    return () => sub.remove();
  }, []);
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    SpaceGrotesk_500Medium,
    SpaceGrotesk_700Bold,
  });
  const ready = (fontsLoaded || fontError) && !loading;

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;
  return (
    // Android dibuja de borde a borde y la ventana ya no se achica con el teclado: sin esto, los campos
    // de abajo (chat, pedido, cotización, pagos) quedan tapados. El relleno del tamaño del teclado
    // devuelve el comportamiento de antes en todas las pantallas. iOS sigue con lo de cada pantalla.
    <KeyboardAvoidingView
      behavior={Platform.OS === 'android' ? 'padding' : undefined}
      style={styles.root}
    >
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
});

function RootLayout() {
  return (
    <AuthProvider>
      <Navigator />
    </AuthProvider>
  );
}

export default withMonitoring(RootLayout);
