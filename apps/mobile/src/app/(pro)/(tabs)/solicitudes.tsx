import {
  approxPointWkt,
  distanceAndEta,
  formatRating,
  formatRatingStat,
  formatSoles,
  debtMessage,
  formatSchedule,
  levelLabel,
  debtState,
  formatSolesShort,
  jobTitle,
  ACTIVE_SERVICE_STATUSES,
  SERVICE_LABELS,
  type JobStatus,
} from '@cerquita/shared';
import { Link, router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AreaBadge } from '@/components/area-badge';
import { Button } from '@/components/button';
import { CautionBadge } from '@/components/caution-badge';
import { confirm } from '@/lib/confirm';
import type { NearbyJob } from '@/orders/types';
import { useDebt } from '@/pro/use-debt';
import { getCurrentPoint } from '@/lib/location';
import {
  hasLocationPermission,
  locationDisclosureSeen,
  startPresence,
  stopPresence,
} from '@/service/tracking';
import { supabase } from '@/lib/supabase';
import { usePolling } from '@/lib/use-polling';
import { colors, fonts, radii } from '@/theme';

type Status = {
  approvedTrades: string[];
  tradeNames: string[];
  online: boolean;
  radiusM: number;
  hasPresence: boolean;
};

type Reliability = {
  no_shows: number;
  strikes_limit: number;
  window_days: number;
  paused: boolean;
};

export default function Solicitudes() {
  // Vuelta de la pantalla de explicación de la ubicación: conectar sola y avisar si quedó sin segundo plano.
  const { conectar, segundoPlano } = useLocalSearchParams<{
    conectar?: string;
    segundoPlano?: string;
  }>();
  const [status, setStatus] = useState<Status | null>(null);
  const [jobs, setJobs] = useState<NearbyJob[]>([]);
  const [active, setActive] = useState<{ id: string; status: JobStatus; description: string }[]>(
    [],
  );
  const [switching, setSwitching] = useState(false);
  const [rank, setRank] = useState<{ position: number; score: number } | null>(null);
  const [rep, setRep] = useState<{
    level: string;
    progress: number;
    next_level: string | null;
    next_at: number | null;
    points: number;
    ratings_count: number;
    rating_avg: number | null;
  } | null>(null);
  useEffect(() => {
    supabase.rpc('pro_ranking', { p_limit: 5 }).then(({ data }) => {
      const me = (data ?? []).find((r) => r.is_me);
      setRank(me ? { position: me.rank_position, score: me.score } : null);
    });
    supabase.rpc('my_reputation').then(({ data }) => setRep(data?.[0] ?? null));
  }, []);
  const { debt } = useDebt();
  const paused = debt?.paused ?? false;
  const [reliability, setReliability] = useState<Reliability | null>(null);
  const noShowPaused = reliability?.paused ?? false;
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    const { data: session } = await supabase.auth.getSession();
    const uid = session.session?.user.id;
    if (!uid) return;
    const [trades, presence, nearby, mine] = await Promise.all([
      supabase
        .from('pro_trades')
        .select('status, trade:trades(name, pro_name)')
        .eq('pro_id', uid)
        .in('status', ['approved_observation', 'approved_full']),
      supabase.from('pro_presence').select('online, radius_m').eq('pro_id', uid).maybeSingle(),
      supabase.rpc('nearby_jobs'),
      supabase
        .from('offers')
        .select('job:jobs!offers_job_id_fkey(id, status, description)')
        .eq('pro_id', uid)
        .eq('status', 'accepted'),
    ]);
    setActive(
      (mine.data ?? [])
        .map((o) => o.job)
        .filter(
          (j): j is { id: string; status: JobStatus; description: string } =>
            j !== null && ACTIVE_SERVICE_STATUSES.includes(j.status),
        ),
    );
    setStatus({
      approvedTrades: (trades.data ?? []).map((t) => t.trade?.pro_name ?? '').filter(Boolean),
      tradeNames: (trades.data ?? []).map((t) => t.trade?.name ?? '').filter(Boolean),
      online: presence.data?.online ?? false,
      radiusM: presence.data?.radius_m ?? 3000,
      hasPresence: presence.data !== null,
    });
    setJobs((nearby.data ?? []) as NearbyJob[]);
    const { data: rel } = await supabase.rpc('my_reliability');
    setReliability((rel?.[0] as Reliability | undefined) ?? null);
  }, []);

  usePolling(load, 10000);

  // Antifraude: en línea, la última posición va solo al servidor (sin historial) cada 60 s.
  const online = status?.online ?? false;
  useEffect(() => {
    if (!online) return;
    const ping = async () => {
      const p = await getCurrentPoint();
      if (p) await supabase.rpc('update_presence', { p_lat: p.latitude, p_lng: p.longitude });
    };
    ping();
    // En el teléfono, en segundo plano (ACCESS_BACKGROUND_LOCATION); el intervalo queda de respaldo.
    startPresence().catch(() => undefined);
    const id = setInterval(ping, 60000);
    return () => clearInterval(id);
  }, [online]);
  // Al volver a Solicitudes (por ejemplo, después de terminar un servicio) se reanuda la presencia.
  useFocusEffect(
    useCallback(() => {
      if (online) startPresence().catch(() => undefined);
    }, [online]),
  );

  /** Cambia el estado en línea; devuelve si quedó como se pidió. */
  async function toggleOnline(next: boolean): Promise<boolean> {
    const { data: session } = await supabase.auth.getSession();
    const uid = session.session?.user.id;
    if (!uid || !status) return false;
    // Aviso destacado antes del permiso de ubicación en segundo plano (política de Google Play).
    if (
      next &&
      Platform.OS !== 'web' &&
      !(await hasLocationPermission()) &&
      !(await locationDisclosureSeen())
    ) {
      router.push({ pathname: '/permiso-ubicacion', params: { modo: 'en-linea' } });
      return false;
    }
    setSwitching(true);
    setError(null);
    let lastPoint: string | undefined;
    if (next) {
      const point = await getCurrentPoint();
      if (!point) {
        setSwitching(false);
        setError('Para recibir pedidos cerca necesitamos tu ubicación mientras estés en línea.');
        return false;
      }
      lastPoint = approxPointWkt(point.latitude, point.longitude);
    }
    const values = { online: next, ...(lastPoint ? { last_point: lastPoint } : {}) };
    const { error: saveError } = status.hasPresence
      ? await supabase.from('pro_presence').update(values).eq('pro_id', uid)
      : await supabase
          .from('pro_presence')
          .insert({ pro_id: uid, radius_m: status.radiusM, ...values });
    setSwitching(false);
    if (saveError) setError('No pudimos cambiar tu estado. Intenta de nuevo.');
    if (!next) await stopPresence();
    await load();
    return !saveError;
  }

  useEffect(() => {
    if (conectar !== '1' || !status || status.online || switching) return;
    // Se difiere un instante: la conexión hace varias llamadas y actualiza el estado al terminar.
    const timer = setTimeout(() => {
      router.setParams({ conectar: undefined });
      toggleOnline(true).then((online) => {
        // Solo si de verdad quedó en línea: si negó la ubicación, ya se muestra ese error.
        if (online && segundoPlano === 'no')
          setError(
            'Estás en línea solo con la app abierta. Para recibir pedidos con la app cerrada, permite la ubicación “todo el tiempo” en los ajustes del teléfono.',
          );
      });
    }, 0);
    return () => clearTimeout(timer);
    // toggleOnline cambia en cada render; basta con reaccionar al regreso de la explicación.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [conectar, status]);

  async function acceptPrice(job: NearbyJob) {
    const ok = await confirm(
      `¿Aceptar ${formatSolesShort(job.offered_price_cents)}?`,
      'Le enviaremos tu oferta al cliente con su mismo precio.',
      'Enviar',
    );
    if (!ok) return;
    setBusy(job.id);
    const { error: offerError } = await supabase
      .from('offers')
      .insert({ job_id: job.id, price_cents: job.offered_price_cents });
    setBusy(null);
    if (offerError)
      setError('No pudimos enviar tu oferta. Puede que el pedido ya no esté disponible.');
    await load();
  }

  async function withdraw(job: NearbyJob) {
    if (!job.my_offer_id) return;
    const ok = await confirm('¿Retirar tu oferta?', 'El cliente dejará de verla.', 'Retirar');
    if (!ok) return;
    await supabase.from('offers').update({ status: 'withdrawn' }).eq('id', job.my_offer_id);
    await load();
  }

  if (!status) {
    return (
      <SafeAreaView style={[styles.safe, styles.center]}>
        <ActivityIndicator color={colors.primary} />
      </SafeAreaView>
    );
  }

  const tradesLabel = status.approvedTrades.join(' · ');

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topRow}>
          <AreaBadge area="pro" />
          <Link href="/ajustes" style={styles.link} accessibilityLabel="Cuenta y privacidad">
            Cuenta
          </Link>
        </View>

        <View style={styles.hero} testID="mi-nivel-inicio">
          <View style={styles.heroRow}>
            <View style={styles.flex}>
              <Text style={styles.heroKicker}>Tu nivel</Text>
              <Text style={styles.heroLevel}>{levelLabel(rep?.level)}</Text>
            </View>
            {rank && (
              <Text style={styles.rankBadge} testID="mi-ranking">
                #{rank.position} en Huancayo
              </Text>
            )}
          </View>
          {rep?.next_level && rep.next_at ? (
            <View style={styles.progressBox}>
              <View
                style={styles.progressTrack}
                accessibilityRole="progressbar"
                accessibilityValue={{
                  min: 0,
                  max: rep.next_at,
                  now: Math.min(rep.progress, rep.next_at),
                }}
                accessibilityLabel={`Avance a ${levelLabel(rep.next_level)}`}
              >
                <View
                  style={[
                    styles.progressFill,
                    { width: `${Math.min(100, Math.round((rep.progress / rep.next_at) * 100))}%` },
                  ]}
                />
              </View>
              <Text style={styles.heroSmall}>
                {rep.progress} de {rep.next_at} para “{levelLabel(rep.next_level)}”
              </Text>
            </View>
          ) : null}
          <View style={styles.stats}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{rep?.points ?? 0}</Text>
              <Text style={styles.statLabel}>Puntos</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{formatRatingStat(rep?.rating_avg ?? null)}</Text>
              <Text style={styles.statLabel}>Calificación</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{rep?.ratings_count ?? 0}</Text>
              <Text style={styles.statLabel}>Reseñas</Text>
            </View>
          </View>
        </View>

        {debt && debtState(debt) !== 'ok' && (
          <View
            style={[styles.card, paused ? styles.pausedCard : styles.graceCard]}
            testID="aviso-comision"
          >
            <Text style={styles.h2}>
              {paused ? 'Tus nuevas ofertas están en pausa' : 'Comisión sobre el límite'}
            </Text>
            <Text style={styles.body}>{debtMessage(debt)}</Text>
            {paused && (
              <>
                <Text style={styles.body}>
                  Para reactivarte, paga más de {formatSoles(debt.payToReactivateCents)}. Mientras
                  tanto puedes terminar los servicios que ya aceptaste; tus calificaciones y oficios
                  verificados se mantienen.
                </Text>
              </>
            )}
            <View style={styles.actions}>
              <Button
                label="Pagar comisión"
                style={styles.flex}
                onPress={() => router.push('/comision/pagar')}
              />
              <Button
                variant="outline"
                label="Ver movimientos"
                style={styles.flex}
                onPress={() => router.push('/comision')}
              />
            </View>
          </View>
        )}

        {reliability && reliability.no_shows > 0 && (
          <View
            style={[styles.card, noShowPaused ? styles.pausedCard : styles.graceCard]}
            testID="aviso-llegadas"
          >
            <Text style={styles.h2}>
              {noShowPaused ? 'Tus nuevas ofertas están en pausa' : 'Llegadas incumplidas'}
            </Text>
            <Text style={styles.body}>
              {noShowPaused
                ? `Tienes ${reliability.no_shows} llegadas incumplidas en los últimos ${reliability.window_days} días. La pausa se levanta sola cuando bajen de ${reliability.strikes_limit}.`
                : `Llevas ${reliability.no_shows} de ${reliability.strikes_limit} en ${reliability.window_days} días. Con ${reliability.strikes_limit}, tus ofertas nuevas se pausan.`}
            </Text>
            <Pressable accessibilityRole="link" onPress={() => router.push('/llegadas')}>
              <Text style={styles.linkText}>Ver detalle y apelar</Text>
            </Pressable>
          </View>
        )}

        {active.map((job) => (
          <Pressable
            key={job.id}
            accessibilityRole="link"
            onPress={() => router.push({ pathname: '/trabajo/[id]', params: { id: job.id } })}
            style={[styles.card, styles.activeCard]}
          >
            <Text style={styles.activeKicker}>
              Servicio en curso · {SERVICE_LABELS[job.status]}
            </Text>
            <Text style={styles.jobTitle}>{jobTitle(job.description)}</Text>
          </Pressable>
        ))}

        {status.approvedTrades.length === 0 ? (
          <View style={styles.card}>
            <Text style={styles.h2}>Aún no tienes oficios aprobados</Text>
            <Text style={styles.body}>
              Cuando verifiquemos un oficio podrás ponerte en línea y ver pedidos cerca.
            </Text>
            <Button
              variant="outline"
              label="Ver mis oficios"
              onPress={() => router.push('/oficios')}
            />
          </View>
        ) : (
          <>
            <View style={[styles.card, styles.onlineRow]}>
              <View style={styles.flex}>
                <Text style={styles.h2}>
                  {tradesLabel} · {status.online ? 'En línea' : 'Desconectado'}
                </Text>
                <Text style={styles.secondary}>
                  {status.online
                    ? `Recibes pedidos hasta ${status.radiusM / 1000} km. Tu ubicación solo la usa el servidor.`
                    : 'Ponte en línea para ver pedidos cerca de ti.'}
                </Text>
              </View>
              <Switch
                accessibilityLabel="En línea"
                value={status.online}
                disabled={switching}
                onValueChange={(next) => {
                  toggleOnline(next);
                }}
                trackColor={{ true: colors.primary, false: colors.borderStrong }}
              />
            </View>

            <Text style={styles.title} accessibilityRole="header">
              Solicitudes cerca de ti
            </Text>
            <Text style={styles.secondary}>
              {status.online
                ? jobs.length === 0
                  ? 'No hay pedidos nuevos en tu zona por ahora. Mantente en línea: te avisamos cuando llegue uno.'
                  : `${jobs.length} ${jobs.length === 1 ? 'pedido' : 'pedidos'} de ${status.tradeNames.join(' y ').toLowerCase()} en tu zona`
                : 'Estás desconectado.'}
            </Text>
          </>
        )}

        {error && (
          <Text style={styles.error} accessibilityRole="alert">
            {error}
          </Text>
        )}

        {jobs.map((job) => (
          <View key={job.id} style={styles.card} testID="solicitud">
            <View style={styles.jobHeader}>
              <View style={styles.flex}>
                <Text style={styles.jobTitle}>{jobTitle(job.description)}</Text>
                {job.caution && <CautionBadge />}
                {job.video_path && (
                  <Text style={styles.secondary}>
                    🎥 Video de {job.video_seconds} s · expira en 48 h
                  </Text>
                )}
                {job.schedule_kind !== 'now' && (
                  <Text style={styles.secondary}>
                    🗓 {formatSchedule(job.scheduled_for, job.schedule_kind)}
                  </Text>
                )}
                {job.diagnostic_visit && (
                  <Text style={styles.secondary}>Visita de diagnóstico</Text>
                )}
                {job.specialty_name && (
                  <Text style={styles.jobType} testID="trabajo-solicitud">
                    {job.specialty_name}
                  </Text>
                )}
                <Text style={styles.secondary}>
                  {job.trade_name} · {distanceAndEta(job.distance_m, 'a')}
                </Text>
                <Text style={styles.secondary}>
                  {job.client_name} · {formatRating(job.client_rating)}
                </Text>
              </View>
              <View style={styles.priceCol}>
                <Text style={styles.price}>{formatSoles(job.offered_price_cents)}</Text>
                <Text style={styles.secondary}>precio del cliente</Text>
              </View>
            </View>
            {job.my_offer_status === 'pending' ? (
              <View style={styles.sent}>
                <Text style={[styles.body, styles.flex]}>
                  Oferta enviada: {formatSoles(job.my_offer_price_cents ?? 0)} · esperando al
                  cliente
                </Text>
                <Button variant="ghost" label="Retirar" onPress={() => withdraw(job)} />
              </View>
            ) : job.my_offer_status ? (
              <Text style={styles.secondary}>Tu oferta ya no está activa.</Text>
            ) : paused ? (
              <Text style={styles.secondary}>Cotizar en pausa hasta que pagues tu comisión.</Text>
            ) : noShowPaused ? (
              <Text style={styles.secondary}>Cotizar en pausa por llegadas incumplidas.</Text>
            ) : (
              <View style={styles.actions}>
                <Button
                  variant="outline"
                  label="Cotizar"
                  style={styles.flex}
                  onPress={() =>
                    router.push({ pathname: '/solicitudes/[id]/cotizar', params: { id: job.id } })
                  }
                />
                <Button
                  label={`Aceptar ${formatSolesShort(job.offered_price_cents)}`}
                  style={styles.flex}
                  loading={busy === job.id}
                  onPress={() => acceptPrice(job)}
                />
              </View>
            )}
          </View>
        ))}
        <Pressable accessibilityRole="button" onPress={load}>
          <Text style={[styles.link, styles.refresh]}>Actualizar</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  jobType: { fontFamily: fonts.bodySemibold, fontSize: 15, color: colors.primary },
  linkText: {
    fontFamily: fonts.bodySemibold,
    fontSize: 15,
    color: colors.primary,
    paddingVertical: 6,
  },
  safe: { flex: 1, backgroundColor: colors.background },
  center: { alignItems: 'center', justifyContent: 'center' },
  content: { padding: 20, gap: 12 },
  flex: { flex: 1 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  links: { flexDirection: 'row', gap: 12 },
  // Toque de 47 px; el margen negativo mantiene el alto visible de antes.
  link: {
    fontFamily: fonts.bodySemibold,
    fontSize: 15,
    color: colors.primary,
    paddingVertical: 14,
    marginVertical: -6,
  },
  hero: {
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    borderWidth: 1.5,
    borderColor: colors.primary,
    padding: 16,
    gap: 12,
    shadowColor: colors.accent,
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 3,
  },
  heroRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  heroKicker: { fontFamily: fonts.bodySemibold, fontSize: 14, color: colors.textSecondary },
  heroLevel: { fontFamily: fonts.display, fontSize: 28, color: colors.primary },
  heroSmall: { fontFamily: fonts.body, fontSize: 14, color: colors.textSecondary },
  rankBadge: {
    fontFamily: fonts.bodySemibold,
    fontSize: 13,
    color: colors.primary,
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radii.pill,
    overflow: 'hidden',
  },
  progressBox: { gap: 6 },
  progressTrack: {
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.surfaceMuted,
    overflow: 'hidden',
  },
  progressFill: { height: 10, borderRadius: 5, backgroundColor: colors.primary },
  stats: { flexDirection: 'row', gap: 8 },
  stat: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: radii.md,
    backgroundColor: colors.surfaceMuted,
  },
  statValue: { fontFamily: fonts.display, fontSize: 20, color: colors.text },
  statLabel: { fontFamily: fonts.body, fontSize: 13, color: colors.textSecondary },
  rank: { fontFamily: fonts.bodySemibold, fontSize: 14, color: colors.primary },
  refresh: { textAlign: 'center', paddingVertical: 14, marginVertical: 0 },
  title: { fontFamily: fonts.display, fontSize: 22, color: colors.text, marginTop: 4 },
  h2: { fontFamily: fonts.bodySemibold, fontSize: 16, color: colors.text },
  body: { fontFamily: fonts.body, fontSize: 14, lineHeight: 20, color: colors.text },
  secondary: { fontFamily: fonts.body, fontSize: 13, lineHeight: 18, color: colors.textSecondary },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 10,
  },
  pausedCard: { backgroundColor: colors.dangerSoft, borderColor: colors.danger },
  graceCard: { backgroundColor: colors.amberSoft, borderColor: colors.amber },
  activeCard: { borderColor: colors.primary, borderWidth: 1.5 },
  activeKicker: { fontFamily: fonts.bodySemibold, fontSize: 13, color: colors.primary },
  onlineRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  jobHeader: { flexDirection: 'row', gap: 12 },
  jobTitle: { fontFamily: fonts.bodySemibold, fontSize: 16, color: colors.text },
  priceCol: { alignItems: 'flex-end' },
  price: { fontFamily: fonts.display, fontSize: 20, color: colors.text },
  actions: { flexDirection: 'row', gap: 8 },
  sent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.primarySoft,
    borderRadius: radii.md,
    paddingLeft: 12,
  },
  error: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: colors.danger,
    backgroundColor: colors.dangerSoft,
    borderRadius: radii.md,
    padding: 12,
  },
});
