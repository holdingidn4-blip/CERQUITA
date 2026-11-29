import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { requestLocationAlways } from '@/service/tracking';
import { colors, fonts, radii } from '@/theme';

/**
 * Pantalla 13: aviso destacado antes del permiso del sistema (política de Google Play para la ubicación
 * en segundo plano). El permiso se pide recién al tocar "Continuar"; "Ahora no" no lo pide ni insiste.
 * Viene de "En línea" (modo=en-linea) o de "Ir al domicilio" (job).
 */
export default function PermisoUbicacion() {
  const { job, modo } = useLocalSearchParams<{ job?: string; modo?: string }>();
  const [asking, setAsking] = useState(false);
  const back = async () => {
    setAsking(true);
    const always = await requestLocationAlways().catch(() => false);
    setAsking(false);
    // dismissTo vuelve a la pantalla de origen (sin duplicarla en la pila) y le pasa el resultado.
    if (job) {
      router.dismissTo({ pathname: '/trabajo/[id]', params: { id: job, permiso: 'ok' } });
    } else if (modo === 'en-linea') {
      router.dismissTo({
        pathname: '/solicitudes',
        params: { conectar: '1', ...(always ? {} : { segundoPlano: 'no' }) },
      });
    } else {
      router.back();
    }
  };
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.content}>
        <Text style={styles.title} accessibilityRole="header">
          Cerquita usa tu ubicación
        </Text>
        <Text style={styles.body}>
          Cerquita recopila tu ubicación mientras estás en línea o tienes un servicio aceptado,
          incluso con la app cerrada o en segundo plano, para:
        </Text>
        {[
          'Mostrar a clientes cercanos tu disponibilidad',
          'Que tu cliente te vea llegar',
          'Activar el botón de emergencia (SOS)',
          'Prevenir fraudes: solo Cerquita ve tu última posición, sin historial',
        ].map((item) => (
          <View key={item} style={styles.item}>
            <View style={styles.dot} />
            <Text style={styles.body}>{item}</Text>
          </View>
        ))}
        <View style={styles.note}>
          <Text style={styles.noteText}>
            Con el cliente solo se comparte durante un servicio y se corta al terminar o cancelar.
            Desconectado no se envía nada. Para recibir pedidos con la app cerrada, elige “Permitir
            todo el tiempo”. Puedes cambiarlo en los ajustes del teléfono.
          </Text>
        </View>
      </View>
      <View style={styles.footer}>
        <Button label="Continuar" onPress={back} loading={asking} />
        <Button variant="ghost" label="Ahora no" onPress={() => router.back()} />
        <Text style={styles.secondary}>
          Después de “Continuar” verás el permiso de tu teléfono.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
    justifyContent: 'space-between',
  },
  content: { gap: 14, marginTop: 24 },
  title: { fontFamily: fonts.display, fontSize: 26, color: colors.text },
  body: { fontFamily: fonts.body, fontSize: 16, lineHeight: 23, color: colors.text, flex: 1 },
  item: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.primary },
  note: { backgroundColor: colors.primarySoft, borderRadius: radii.md, padding: 14 },
  noteText: { fontFamily: fonts.body, fontSize: 14, lineHeight: 20, color: colors.text },
  footer: { gap: 8 },
  secondary: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
