import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { AreaBadge } from '@/components/area-badge';

import { colors, fonts, radii } from '@/theme';

/** Piezas comunes del área de administración (CRM): encabezado, etiquetas, tarjetas y vacíos. */

const STAFF_LABELS: Record<string, string> = {
  reviewer: 'Revisión',
  support: 'Soporte',
  admin: 'Administración',
};

export function staffLabel(role: string | null | undefined): string {
  return (role && STAFF_LABELS[role]) || 'Personal';
}

export function AdminHeader({
  title,
  subtitle,
  back,
}: {
  title: string;
  subtitle?: string;
  back?: boolean;
}) {
  return (
    <View style={styles.header}>
      {back && (
        <Pressable
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/tablero'))}
          accessibilityRole="button"
          accessibilityLabel="Volver"
          hitSlop={8}
          style={({ pressed }) => [styles.iconBtn, pressed && styles.pressed]}
        >
          <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
            <Path
              d="M15 5l-7 7 7 7"
              stroke={colors.text}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </Pressable>
      )}
      <View style={styles.flex}>
        {!back && <AreaBadge area="admin" />}
        <Text style={styles.title} accessibilityRole="header">
          {title}
        </Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {!back && (
        <Pressable
          onPress={() => router.push('/ajustes')}
          accessibilityRole="button"
          accessibilityLabel="Ajustes de tu cuenta"
          hitSlop={8}
          style={({ pressed }) => [styles.iconBtn, pressed && styles.pressed]}
          testID="admin-ajustes"
        >
          <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
            <Path
              d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M19.4 13.5l1.6 1.2-2 3.4-1.9-.7a7.6 7.6 0 0 1-1.7 1l-.3 2h-4l-.3-2a7.6 7.6 0 0 1-1.7-1l-1.9.7-2-3.4 1.6-1.2a7.7 7.7 0 0 1 0-3L3 9.3l2-3.4 1.9.7a7.6 7.6 0 0 1 1.7-1l.3-2h4l.3 2a7.6 7.6 0 0 1 1.7 1l1.9-.7 2 3.4-1.6 1.2a7.7 7.7 0 0 1 0 3z"
              stroke={colors.text}
              strokeWidth={1.6}
              strokeLinejoin="round"
            />
          </Svg>
        </Pressable>
      )}
    </View>
  );
}

export type ChipTone = 'neutral' | 'primary' | 'warning' | 'danger' | 'info';

export function Chip({ label, tone = 'neutral' }: { label: string; tone?: ChipTone }) {
  return <Text style={[styles.chip, CHIP_TONES[tone]]}>{label}</Text>;
}

const CHIP_TONES = StyleSheet.create({
  neutral: { color: colors.textSecondary, backgroundColor: colors.surfaceMuted },
  primary: { color: colors.primary, backgroundColor: colors.primarySoft },
  warning: { color: colors.warningText, backgroundColor: colors.amberSoft },
  danger: { color: colors.danger, backgroundColor: colors.dangerSoft },
  info: { color: colors.infoText, backgroundColor: colors.infoSoft },
});

export function Card({
  children,
  onPress,
  testID,
  accent,
}: {
  children: ReactNode;
  onPress?: () => void;
  testID?: string;
  accent?: 'danger' | 'primary';
}) {
  const style = [
    styles.card,
    accent === 'danger' && styles.cardDanger,
    accent === 'primary' && styles.cardPrimary,
  ];
  if (!onPress)
    return (
      <View style={style} testID={testID}>
        {children}
      </View>
    );
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="link"
      style={({ pressed }) => [...style, pressed && styles.pressed]}
      testID={testID}
    >
      {children}
    </Pressable>
  );
}

export function Empty({ title, body }: { title: string; body: string }) {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyBody}>{body}</Text>
    </View>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <Text style={styles.section} accessibilityRole="header">
      {children}
    </Text>
  );
}

export const adminStyles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 40, gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  name: { fontFamily: fonts.bodySemibold, fontSize: 16, color: colors.text },
  body: { fontFamily: fonts.body, fontSize: 15, lineHeight: 21, color: colors.text },
  secondary: { fontFamily: fonts.body, fontSize: 14, lineHeight: 20, color: colors.textSecondary },
  error: { fontFamily: fonts.bodyMedium, fontSize: 14, color: colors.danger },
  notice: { fontFamily: fonts.bodyMedium, fontSize: 14, color: colors.primary },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    borderRadius: radii.md,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontFamily: fonts.body,
    fontSize: 16,
    color: colors.text,
    backgroundColor: colors.surface,
  },
  flex: { flex: 1 },
});

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingTop: 4, paddingBottom: 4 },
  flex: { flex: 1 },
  title: { fontFamily: fonts.display, fontSize: 26, color: colors.text },
  subtitle: { fontFamily: fonts.body, fontSize: 14, color: colors.textSecondary, marginTop: 2 },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: { opacity: 0.8 },
  chip: {
    fontFamily: fonts.bodySemibold,
    fontSize: 13,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: radii.pill,
    overflow: 'hidden',
    alignSelf: 'flex-start',
  },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.lg,
    padding: 14,
    gap: 8,
  },
  cardDanger: { borderColor: colors.danger, borderWidth: 1.5 },
  cardPrimary: { borderColor: colors.primary, borderWidth: 1.5 },
  empty: {
    padding: 18,
    borderRadius: radii.lg,
    backgroundColor: colors.surfaceMuted,
    gap: 4,
  },
  emptyTitle: { fontFamily: fonts.bodySemibold, fontSize: 16, color: colors.text },
  emptyBody: { fontFamily: fonts.body, fontSize: 14, lineHeight: 20, color: colors.textSecondary },
  section: { fontFamily: fonts.display, fontSize: 18, color: colors.text, marginTop: 8 },
});
