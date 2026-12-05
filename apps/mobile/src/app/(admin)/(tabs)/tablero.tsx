import { dashboardHeadline, type CrmDashboard } from '@cerquita/shared';
import { router, type Href } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useCallback, useState } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AdminHeader, adminStyles, staffLabel } from '@/admin/ui';
import { useAuth } from '@/auth/auth-provider';
import { Button } from '@/components/button';
import { panelUrl } from '@/lib/env';
import { friendlyError, supabase } from '@/lib/supabase';
import { usePolling } from '@/lib/use-polling';
import { colors, fonts, radii } from '@/theme';

type Tile = {
  key: keyof CrmDashboard;
  label: string;
  /** Si hay casos, el número se pinta como urgente. */
  urgent?: boolean;
  go?: Href | (() => void);
};

const TILES: Tile[] = [
  {
    key: 'open_sos',
    label: 'Alertas SOS abiertas',
    urgent: true,
    go: { pathname: '/bandeja', params: { ver: 'sos' } },
  },
  {
    key: 'open_tickets',
    label: 'Consultas sin responder',
    urgent: true,
    go: { pathname: '/bandeja', params: { ver: 'tickets' } },
  },
  {
    key: 'pending_verifications',
    label: 'Oficios por verificar',
    urgent: true,
    go: { pathname: '/bandeja', params: { ver: 'verificacion' } },
  },
  { key: 'follow_ups_due', label: 'Seguimientos para hoy', urgent: true, go: '/seguimiento' },
  {
    key: 'pending_proofs',
    label: 'Constancias de pago por revisar',
    urgent: true,
    go: () => WebBrowser.openBrowserAsync(`${panelUrl}/constancias`),
  },
  { key: 'jobs_today', label: 'Pedidos de hoy' },
  { key: 'open_requests', label: 'Pedidos buscando profesional' },
  { key: 'active_services', label: 'Servicios en curso' },
  { key: 'pros_online', label: 'Profesionales en línea' },
  { key: 'new_people_7d', label: 'Personas nuevas (7 días)', go: '/personas' },
];

/** Tablero del personal: lo urgente arriba y los números del día, con un toque a cada lista. */
export default function Tablero() {
  const { account } = useAuth();
  const [data, setData] = useState<CrmDashboard | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    const { data: d, error: e } = await supabase.rpc('crm_dashboard');
    if (e)
      return setError(friendlyError(e, 'No pudimos cargar el tablero. Desliza para reintentar.'));
    setError(null);
    setData(d as unknown as CrmDashboard);
  }, []);
  usePolling(load, 30000);

  async function refresh() {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }

  const headline = data ? dashboardHeadline(data) : null;
  const first = account?.fullName?.trim().split(/\s+/)[0];

  return (
    <SafeAreaView style={adminStyles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={adminStyles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}
      >
        <AdminHeader
          title={first ? `Hola, ${first}` : 'Tablero'}
          subtitle={`Área de administración · ${staffLabel(account?.staffRole)}`}
        />
        {error && (
          <Text style={adminStyles.error} accessibilityRole="alert">
            {error}
          </Text>
        )}
        {headline && (
          <View
            style={[styles.banner, BANNER[headline.tone]]}
            accessibilityRole="summary"
            testID="tablero-resumen"
          >
            <Text style={[styles.bannerText, BANNER_TEXT[headline.tone]]}>{headline.text}</Text>
          </View>
        )}
        <View style={styles.grid}>
          {TILES.map((t) => {
            const value = data ? Number(data[t.key] ?? 0) : null;
            const hot = Boolean(t.urgent && value && value > 0);
            const onPress = t.go
              ? () => (typeof t.go === 'function' ? t.go() : router.push(t.go as Href))
              : undefined;
            return (
              <Pressable
                key={t.key}
                onPress={onPress}
                disabled={!onPress}
                accessibilityRole={onPress ? 'link' : 'text'}
                accessibilityLabel={`${t.label}: ${value ?? 'cargando'}`}
                style={({ pressed }) => [
                  styles.tile,
                  hot && styles.tileHot,
                  pressed && styles.pressed,
                ]}
                testID={`kpi-${t.key}`}
              >
                <Text style={[styles.value, hot && styles.valueHot]}>{value ?? '—'}</Text>
                <Text style={styles.label}>{t.label}</Text>
                {onPress ? <Text style={styles.more}>Ver ›</Text> : null}
              </Pressable>
            );
          })}
        </View>
        <Button
          variant="outline"
          label="Abrir el panel web completo"
          onPress={() => WebBrowser.openBrowserAsync(panelUrl)}
        />
        <Text style={adminStyles.secondary}>
          En el panel web revisas documentos de verificación, constancias, tarifario y parámetros.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const BANNER = StyleSheet.create({
  danger: { backgroundColor: colors.dangerSoft, borderColor: colors.danger },
  warning: { backgroundColor: colors.amberSoft, borderColor: colors.amber },
  ok: { backgroundColor: colors.primarySoft, borderColor: colors.primary },
});
const BANNER_TEXT = StyleSheet.create({
  danger: { color: colors.danger },
  warning: { color: colors.warningText },
  ok: { color: colors.primary },
});

const styles = StyleSheet.create({
  banner: { borderWidth: 1, borderRadius: radii.lg, paddingHorizontal: 16, paddingVertical: 14 },
  bannerText: { fontFamily: fonts.bodySemibold, fontSize: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  tile: {
    flexBasis: '47%',
    flexGrow: 1,
    minHeight: 112,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.lg,
    padding: 14,
    gap: 4,
  },
  tileHot: { borderColor: colors.primary, borderWidth: 1.5 },
  pressed: { opacity: 0.85 },
  value: { fontFamily: fonts.display, fontSize: 30, color: colors.text },
  valueHot: { color: colors.primary },
  label: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    lineHeight: 19,
    color: colors.textSecondary,
  },
  more: { fontFamily: fonts.bodySemibold, fontSize: 13, color: colors.primary, marginTop: 'auto' },
});
