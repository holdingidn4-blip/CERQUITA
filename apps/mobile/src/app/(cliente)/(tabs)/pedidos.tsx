import {
  CLIENT_ACTIVE_STATUSES,
  CLIENT_JOB_STATUS_TEXT,
  clientJobScreen,
  formatSoles,
  type JobStatus,
} from '@cerquita/shared';
import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, Pressable, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AreaBadge } from '@/components/area-badge';
import { Button } from '@/components/button';
import { Segmented } from '@/components/segmented';
import { SkeletonList } from '@/components/skeleton';
import { friendlyError, supabase } from '@/lib/supabase';
import { usePolling } from '@/lib/use-polling';
import { colors, fonts, radii } from '@/theme';

type Job = {
  id: string;
  description: string;
  status: JobStatus;
  offered_price_cents: number;
  final_price_cents: number | null;
  created_at: string;
  trades: { pro_name: string } | null;
};

type View_ = 'activos' | 'historial';
const VIEWS = [
  { value: 'activos', label: 'En curso' },
  { value: 'historial', label: 'Historial' },
] as const;

const dateLabel = (iso: string) =>
  new Date(iso).toLocaleDateString('es-PE', {
    day: 'numeric',
    month: 'short',
    timeZone: 'America/Lima',
  });

/** Todos los pedidos del cliente: los que siguen en curso y el historial, con un toque a cada uno. */
export default function MisPedidos() {
  const [jobs, setJobs] = useState<Job[] | null>(null);
  const [view, setView] = useState<View_>('activos');
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    const { data: s } = await supabase.auth.getSession();
    const uid = s.session?.user.id;
    if (!uid) return;
    const { data, error: e } = await supabase
      .from('jobs')
      .select(
        'id, description, status, offered_price_cents, final_price_cents, created_at, trades(pro_name)',
      )
      .eq('client_id', uid)
      .order('created_at', { ascending: false })
      .limit(60);
    if (e)
      return setError(friendlyError(e, 'No pudimos cargar tus pedidos. Desliza para reintentar.'));
    setError(null);
    setJobs((data ?? []) as unknown as Job[]);
  }, []);
  usePolling(load, 20000);

  async function refresh() {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }

  const active = (jobs ?? []).filter((j) => CLIENT_ACTIVE_STATUSES.includes(j.status));
  const past = (jobs ?? []).filter((j) => !CLIENT_ACTIVE_STATUSES.includes(j.status));
  const list = view === 'activos' ? active : past;

  function open(job: Job) {
    router.push(
      clientJobScreen(job.status) === 'ofertas'
        ? { pathname: '/pedido/[id]/ofertas', params: { id: job.id } }
        : { pathname: '/servicio/[id]', params: { id: job.id } },
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FlatList
        data={jobs ? list : []}
        keyExtractor={(j) => j.id}
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}
        ListHeaderComponent={
          <View style={styles.header}>
            <AreaBadge area="client" />
            <Text style={styles.title} accessibilityRole="header">
              Mis pedidos
            </Text>
            <Segmented
              look="pill"
              label="Ver pedidos"
              options={[
                { ...VIEWS[0], label: `${VIEWS[0].label} (${active.length})` },
                { ...VIEWS[1], label: `${VIEWS[1].label} (${past.length})` },
              ]}
              value={view}
              onChange={setView}
            />
            {error && (
              <Text style={styles.error} accessibilityRole="alert">
                {error}
              </Text>
            )}
          </View>
        }
        ListEmptyComponent={
          jobs === null ? (
            <SkeletonList rows={3} testID="pedidos-cargando" />
          ) : (
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>
                {view === 'activos'
                  ? 'No tienes pedidos en curso'
                  : 'Aún no tienes pedidos terminados'}
              </Text>
              <Text style={styles.secondary}>
                Publica lo que necesitas y recibe ofertas de profesionales verificados cerca de ti.
              </Text>
              <Button label="Pedir un servicio" onPress={() => router.navigate('/inicio')} />
            </View>
          )
        }
        renderItem={({ item }) => {
          const live = CLIENT_ACTIVE_STATUSES.includes(item.status);
          return (
            <Pressable
              accessibilityRole="link"
              onPress={() => open(item)}
              style={({ pressed }) => [
                styles.card,
                live && styles.cardLive,
                pressed && styles.pressed,
              ]}
              testID="cliente-pedido"
            >
              <View style={styles.flex}>
                <Text style={[styles.status, live && styles.statusLive]}>
                  {CLIENT_JOB_STATUS_TEXT[item.status]}
                </Text>
                <Text style={styles.name} numberOfLines={1}>
                  {item.trades?.pro_name ?? 'Servicio'} · {item.description}
                </Text>
                <Text style={styles.secondary}>
                  {formatSoles(item.final_price_cents ?? item.offered_price_cents)} ·{' '}
                  {dateLabel(item.created_at)}
                </Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </Pressable>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, gap: 10 },
  header: { gap: 12, marginBottom: 4 },
  title: { fontFamily: fonts.display, fontSize: 28, color: colors.text },
  flex: { flex: 1, gap: 2 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 14,
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardLive: { borderColor: colors.primary, borderWidth: 1.5 },
  pressed: { opacity: 0.85 },
  status: {
    fontFamily: fonts.bodySemibold,
    fontSize: 12,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    color: colors.textSecondary,
  },
  statusLive: { color: colors.primary },
  name: { fontFamily: fonts.bodySemibold, fontSize: 15, color: colors.text },
  secondary: { fontFamily: fonts.body, fontSize: 14, lineHeight: 19, color: colors.textSecondary },
  chevron: { fontSize: 22, color: colors.textSecondary },
  error: { fontFamily: fonts.bodyMedium, fontSize: 14, color: colors.danger },
  empty: {
    gap: 12,
    padding: 18,
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  emptyTitle: { fontFamily: fonts.bodySemibold, fontSize: 17, color: colors.text },
});
