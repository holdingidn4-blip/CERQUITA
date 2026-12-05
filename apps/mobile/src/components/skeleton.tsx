import { useEffect, useState } from 'react';
import { Animated, Platform, StyleSheet, View, type DimensionValue } from 'react-native';

import { useReduceMotion } from '@/lib/motion';
import { colors, radii } from '@/theme';

/**
 * Bloque gris que late mientras carga una lista: la pantalla muestra su forma desde el primer
 * momento en vez de quedar en blanco. Con "reducir movimiento" queda fijo.
 */
export function Skeleton({
  width = '100%',
  height = 16,
  radius = radii.sm,
}: {
  width?: DimensionValue;
  height?: number;
  radius?: number;
}) {
  const reduce = useReduceMotion();
  const [opacity] = useState(() => new Animated.Value(1));
  useEffect(() => {
    if (reduce) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.45,
          duration: 650,
          useNativeDriver: Platform.OS !== 'web',
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 650,
          useNativeDriver: Platform.OS !== 'web',
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [opacity, reduce]);
  return (
    <Animated.View
      style={[
        styles.block,
        { width, height, borderRadius: radius, opacity: reduce ? 0.7 : opacity },
      ]}
    />
  );
}

/** Tarjetas de relleno para listas (personas, pedidos, bandeja). */
export function SkeletonList({ rows = 3, testID }: { rows?: number; testID?: string }) {
  return (
    <View
      style={styles.list}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="Cargando"
      testID={testID}
    >
      {Array.from({ length: rows }, (_, i) => (
        <View key={i} style={styles.card}>
          <Skeleton width="55%" height={18} />
          <Skeleton width="85%" />
          <Skeleton width="35%" height={14} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  block: { backgroundColor: colors.surfaceMuted },
  list: { gap: 10 },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.lg,
    padding: 16,
    gap: 10,
  },
});
