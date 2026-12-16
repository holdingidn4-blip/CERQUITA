import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, fonts } from '@/theme';

type Props = {
  label: string;
  onPress: () => void;
  role?: 'link' | 'button';
};

/**
 * Enlace "‹ Volver" de la cabecera. El área táctil mide 48 px de alto (mínimo de Android y de nuestro diseño),
 * pero el margen negativo hace que ocupe lo mismo que el texto: el diseño no se mueve.
 */
export function BackLink({ label, onPress, role = 'link' }: Props) {
  return (
    <Pressable accessibilityRole={role} onPress={onPress} style={styles.hit}>
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  hit: { minHeight: 48, justifyContent: 'center', marginVertical: -14 },
  text: { fontFamily: fonts.bodySemibold, fontSize: 15, color: colors.primary },
});
