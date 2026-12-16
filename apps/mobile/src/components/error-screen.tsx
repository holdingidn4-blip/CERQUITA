import type { ErrorBoundaryProps } from 'expo-router';
import * as Updates from 'expo-updates';
import { useEffect } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { LogoMark } from '@/components/logo';
import { captureError } from '@/lib/monitoring';
import { colors, fonts } from '@/theme';

/** Recarga la app completa: sirve aunque el error haya roto la navegación. */
function restartApp() {
  if (Platform.OS === 'web') window.location.reload();
  else Updates.reloadAsync().catch(() => undefined);
}

/**
 * Pantalla de error de Expo Router: si una pantalla falla al dibujarse, la app no se cierra;
 * muestra esto, avisa a Sentry (si está activo) y deja reintentar.
 */
export function ErrorScreen({ error, retry }: ErrorBoundaryProps) {
  useEffect(() => {
    captureError(error, { boundary: 'expo-router' });
  }, [error]);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.content} accessibilityRole="alert" testID="pantalla-error">
        <LogoMark size={64} />
        <Text style={styles.title} accessibilityRole="header">
          Algo salió mal
        </Text>
        <Text style={styles.body}>
          Tuvimos un problema al mostrar esta pantalla. Tus datos y tus pedidos están a salvo.
        </Text>
        <View style={styles.actions}>
          <Button label="Reintentar" onPress={() => retry()} />
          <Button label="Reiniciar la app" variant="outline" onPress={restartApp} />
        </View>
        <Text style={styles.help}>
          Si vuelve a pasar, escríbenos desde Cuenta → Ayuda y soporte.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    padding: 24,
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  title: { fontFamily: fonts.display, fontSize: 26, color: colors.text, textAlign: 'center' },
  body: {
    fontFamily: fonts.body,
    fontSize: 17,
    lineHeight: 24,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  actions: { alignSelf: 'stretch', gap: 12, marginTop: 8 },
  help: { fontFamily: fonts.body, fontSize: 15, color: colors.textSecondary, textAlign: 'center' },
});
