import { AREA_LABELS, type AppArea } from '@cerquita/shared';
import { StyleSheet, Text, View } from 'react-native';

import { areas, fonts, radii } from '@/theme';

/** Insignia "Cliente", "Profesional" o "Administración" con el color del área: siempre sabes dónde estás. */
export function AreaBadge({ area }: { area: AppArea }) {
  const a = areas[area];
  return (
    <View
      style={[styles.badge, { backgroundColor: a.soft }]}
      accessibilityLabel={`Estás en el área de ${AREA_LABELS[area]}`}
      testID={`area-${area}`}
    >
      <View style={[styles.dot, { backgroundColor: a.accent }]} />
      <Text style={[styles.text, { color: a.accent }]}>{AREA_LABELS[area]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radii.pill,
  },
  dot: { width: 8, height: 8, borderRadius: 4 },
  text: { fontFamily: fonts.bodySemibold, fontSize: 14 },
});
