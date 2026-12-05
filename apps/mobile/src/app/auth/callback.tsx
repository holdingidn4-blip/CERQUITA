import * as Linking from 'expo-linking';
import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { sessionFromRedirect } from '@/auth/google';
import { colors, fonts } from '@/theme';

/**
 * Regreso de Google (cerquita://auth/callback). Normalmente lo atrapa el navegador del ingreso; esta
 * pantalla cubre el caso en que el teléfono abre la app directo con el enlace.
 */
export default function AuthCallback() {
  const url = Linking.useURL();
  const [state, setState] = useState<'working' | 'done' | 'failed'>('working');

  useEffect(() => {
    if (!url) return;
    let active = true;
    sessionFromRedirect(url).then((ok) => {
      if (active) setState(ok ? 'done' : 'failed');
    });
    return () => {
      active = false;
    };
  }, [url]);

  if (state === 'done') return <Redirect href="/" />;
  if (state === 'failed') return <Redirect href="/ingreso" />;
  return (
    <View style={styles.wrap}>
      <ActivityIndicator color={colors.primary} />
      <Text style={styles.text}>Entrando a tu cuenta…</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    backgroundColor: colors.background,
  },
  text: { fontFamily: fonts.bodyMedium, fontSize: 16, color: colors.text },
});
