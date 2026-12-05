import type { ColorValue } from 'react-native';
import Svg, { Path } from 'react-native-svg';

/** Íconos de línea de la barra inferior (24×24, mismo trazo que los de oficios). */
const PATHS = {
  inicio: 'M3.5 11 12 4l8.5 7 M5.5 9.5V20h13V9.5 M10 20v-5.5h4V20',
  pedidos: 'M8 4.5h8 M7 6.5h10v14H7z M9.5 10.5h5 M9.5 14h5 M9.5 17.5h3',
  ganancias: 'M3.5 7.5h17v11h-17z M3.5 11h17 M15.5 15h2',
  capacitaciones: 'M2.5 9.5 12 5l9.5 4.5L12 14z M6.5 11.5v4.5c3 2 8 2 11 0v-4.5 M21.5 9.5v5',
  perfil: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4.5 20.5c1.5-3.5 4.3-5 7.5-5s6 1.5 7.5 5',
  tablero: 'M4 4h7v7H4z M13 4h7v4h-7z M13 10h7v10h-7z M4 13h7v7H4z',
  personas:
    'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20c1.2-3.2 3.6-4.5 6.5-4.5s5.3 1.3 6.5 4.5 M16 4.5a3.2 3.2 0 0 1 0 6.3 M18 15.2c1.7.6 2.9 2 3.5 4.3',
  seguimiento: 'M4.5 6h15v14h-15z M4.5 10h15 M8.5 3.5v4 M15.5 3.5v4 M9 15l2 2 4-4',
  bandeja: 'M3.5 13.5 6 5h12l2.5 8.5v6h-17z M3.5 13.5h5l1.5 2.5h4l1.5-2.5h5',
} as const;

export type NavIconName = keyof typeof PATHS;

export function NavIcon({
  name,
  color,
  size = 24,
}: {
  name: NavIconName;
  color: ColorValue;
  size?: number;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" accessibilityElementsHidden>
      <Path
        d={PATHS[name]}
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
