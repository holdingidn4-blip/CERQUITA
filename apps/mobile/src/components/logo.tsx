import { StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, G, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

import { colors, fonts } from '@/theme';

/** Marca de Cerquita: pin con la casa y ondas de "cerca de ti" (misma fuente que scripts/brand-assets.mjs). */
export function LogoMark({ size = 44 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 1024 1024" accessibilityElementsHidden>
      <Defs>
        <LinearGradient id="cerquita-bg" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#00735C" />
          <Stop offset="1" stopColor="#00A889" />
        </LinearGradient>
      </Defs>
      <Rect width={1024} height={1024} rx={240} fill="url(#cerquita-bg)" />
      <G transform="translate(512 512) scale(0.92) translate(-548 -500)">
        <Path
          fill="#fff"
          d="M512 846c-30-34-212-232-212-386a212 212 0 1 1 424 0c0 154-182 352-212 386z"
        />
        <Path
          fill="#00826A"
          stroke="#00826A"
          strokeWidth={22}
          strokeLinejoin="round"
          d="M512 330 396 430h30v118h172V430h30z"
        />
        <Rect fill="#fff" x={486} y={476} width={52} height={72} rx={10} />
        <Path
          fill="none"
          stroke="#3BE8BC"
          strokeLinecap="round"
          strokeWidth={34}
          opacity={0.75}
          d="M700 214a290 290 0 0 1 98 134"
        />
        <Path
          fill="none"
          stroke="#3BE8BC"
          strokeLinecap="round"
          strokeWidth={34}
          opacity={0.45}
          d="M748 140a376 376 0 0 1 128 176"
        />
      </G>
    </Svg>
  );
}

export function Logo() {
  return (
    <View style={styles.row}>
      <LogoMark size={48} />
      <Text style={styles.name}>Cerquita</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  name: { fontFamily: fonts.display, fontSize: 32, letterSpacing: -0.5, color: colors.text },
});
