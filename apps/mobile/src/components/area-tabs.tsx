import type { AppArea } from '@cerquita/shared';
import { router, Tabs, type Href } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { NavIcon, type NavIconName } from '@/components/nav-icon';
import { selectionFeedback } from '@/lib/haptics';
import { areas, colors, fonts, radii } from '@/theme';

export type AreaTab = {
  name: string;
  title: string;
  icon: NavIconName;
  /** Pestaña que abre otra pantalla (p. ej. la cuenta) en vez de mostrar contenido propio. */
  opens?: Href;
};

/**
 * Barra inferior de un área (cliente, profesional o administración): la pestaña activa lleva una
 * píldora con el color del área y cada cambio vibra suave.
 */
export function AreaTabs({ area, tabs }: { area: AppArea; tabs: AreaTab[] }) {
  const a = areas[area];
  // La barra del sistema (gestos o 3 botones) se dibuja encima de la app: la barra de pestañas suma su alto.
  const { bottom } = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: a.accent,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 70 + bottom,
          paddingTop: 8,
          paddingBottom: 8 + bottom,
        },
        // Con el teclado abierto la barra se esconde para no quedar encima de los campos.
        tabBarHideOnKeyboard: true,
        tabBarLabelStyle: { fontFamily: fonts.bodySemibold, fontSize: 12, marginTop: 2 },
        sceneStyle: { backgroundColor: colors.background },
      }}
      screenListeners={{ tabPress: () => selectionFeedback() }}
    >
      {tabs.map((t) => (
        <Tabs.Screen
          key={t.name}
          name={t.name}
          options={{
            title: t.title,
            tabBarAccessibilityLabel: t.title,
            tabBarButtonTestID: `tab-${t.name}`,
            tabBarIcon: ({ color, focused }) => (
              <View style={[styles.pill, focused && { backgroundColor: a.soft }]}>
                <NavIcon name={t.icon} color={color} />
              </View>
            ),
          }}
          listeners={
            t.opens
              ? {
                  tabPress: (e) => {
                    e.preventDefault();
                    router.push(t.opens as Href);
                  },
                }
              : undefined
          }
        />
      ))}
    </Tabs>
  );
}

const styles = StyleSheet.create({
  pill: {
    width: 56,
    height: 30,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
