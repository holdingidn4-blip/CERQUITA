import { DEFAULT_TRADE_ICON_PATH, TRADE_ICON_PATHS } from '@cerquita/shared';
import Svg, { Path } from 'react-native-svg';

import { colors } from '@/theme';

export function TradeIcon({
  slug,
  size = 28,
  color = colors.primary,
}: {
  slug: string;
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessibilityElementsHidden>
      <Path
        d={TRADE_ICON_PATHS[slug] ?? DEFAULT_TRADE_ICON_PATH}
        fill="none"
        stroke={color}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
