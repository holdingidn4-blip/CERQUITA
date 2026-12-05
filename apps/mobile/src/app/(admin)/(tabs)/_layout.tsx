import { Tabs } from 'expo-router';

import { NavIcon, type NavIconName } from '@/components/nav-icon';
import { colors, fonts } from '@/theme';

const TABS: { name: string; title: string; icon: NavIconName }[] = [
  { name: 'tablero', title: 'Tablero', icon: 'tablero' },
  { name: 'personas', title: 'Personas', icon: 'personas' },
  { name: 'seguimiento', title: 'Seguimiento', icon: 'seguimiento' },
  { name: 'bandeja', title: 'Bandeja', icon: 'bandeja' },
];

/** Barra inferior del área de administración (CRM). */
export default function AdminTabs() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 66,
          paddingTop: 6,
          paddingBottom: 8,
        },
        tabBarLabelStyle: { fontFamily: fonts.bodySemibold, fontSize: 12 },
        sceneStyle: { backgroundColor: colors.background },
      }}
    >
      {TABS.map((t) => (
        <Tabs.Screen
          key={t.name}
          name={t.name}
          options={{
            title: t.title,
            tabBarAccessibilityLabel: t.title,
            tabBarIcon: ({ color }) => <NavIcon name={t.icon} color={color} />,
          }}
        />
      ))}
    </Tabs>
  );
}
