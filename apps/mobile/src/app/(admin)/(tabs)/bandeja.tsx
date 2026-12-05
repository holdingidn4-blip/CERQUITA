import { PRO_TRADE_STATUS_LABELS, timeAgo, type Database } from '@cerquita/shared';
import { router, useLocalSearchParams } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useCallback, useEffect, useState } from 'react';
import { Linking, RefreshControl, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AdminHeader, adminStyles, Card, Chip, Empty } from '@/admin/ui';
import { SkeletonList } from '@/components/skeleton';
import { Button } from '@/components/button';
import { Segmented } from '@/components/segmented';
import { panelUrl } from '@/lib/env';
import { friendlyError, supabase } from '@/lib/supabase';
import { usePolling } from '@/lib/use-polling';
import { colors } from '@/theme';

type Tab = 'sos' | 'tickets' | 'verificacion';
const TABS = [
  { value: 'sos', label: 'SOS' },
  { value: 'tickets', label: 'Consultas' },
  { value: 'verificacion', label: 'Oficios' },
] as const satisfies readonly { value: Tab; label: string }[];

type Sos = Database['public']['Functions']['sos_open_alerts']['Returns'][number];
type Queue = Database['public']['Functions']['verification_queue']['Returns'][number];
type Ticket = {
  id: string;
  subject: string;
  body: string;
  created_at: string;
  user: { id: string; full_name: string | null } | null;
};

/** Bandeja: lo que el equipo atiende hoy. SOS y consultas se resuelven aquí; los documentos, en el panel. */
export default function Bandeja() {
  const params = useLocalSearchParams<{ ver?: string }>();
  const [tab, setTab] = useState<Tab>('sos');
  const [sos, setSos] = useState<Sos[] | null>(null);
  const [tickets, setTickets] = useState<Ticket[] | null>(null);
  const [queue, setQueue] = useState<Queue[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  // El tablero abre la bandeja en la pestaña que corresponde.
  useEffect(() => {
    const ver = params.ver;
    if (ver === 'sos' || ver === 'tickets' || ver === 'verificacion') {
      const id = setTimeout(() => setTab(ver), 0);
      return () => clearTimeout(id);
    }
  }, [params.ver]);

  const load = useCallback(async () => {
    const [a, t, q] = await Promise.all([
      supabase.rpc('sos_open_alerts'),
      supabase
        .from('support_tickets')
        .select(
          'id, subject, body, created_at, user:profiles!support_tickets_user_id_fkey(id, full_name)',
        )
        .eq('status', 'open')
        .order('created_at')
        .limit(50),
      supabase.rpc('verification_queue'),
    ]);
    const e = a.error ?? t.error ?? q.error;
    if (e) setError(friendlyError(e, 'No pudimos cargar la bandeja. Desliza para reintentar.'));
    else setError(null);
    setSos(a.data ?? []);
    setTickets((t.data ?? []) as Ticket[]);
    setQueue(q.data ?? []);
  }, []);
  usePolling(load, 30000);

  const counts: Record<Tab, number> = {
    sos: sos?.length ?? 0,
    tickets: tickets?.length ?? 0,
    verificacion: queue?.length ?? 0,
  };
  const options = TABS.map((t) => ({
    value: t.value,
    label: counts[t.value] ? `${t.label} (${counts[t.value]})` : t.label,
  }));

  return (
    <SafeAreaView style={adminStyles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={adminStyles.content}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={async () => {
              setRefreshing(true);
              await load();
              setRefreshing(false);
            }}
          />
        }
      >
        <AdminHeader title="Bandeja" subtitle="Alertas, consultas y verificaciones" />
        <Segmented
          look="pill"
          label="Qué atender"
          options={options}
          value={tab}
          onChange={setTab}
        />
        {error && (
          <Text style={adminStyles.error} accessibilityRole="alert">
            {error}
          </Text>
        )}
        {sos === null && <SkeletonList rows={2} />}
        {tab === 'sos' &&
          (sos?.length === 0 ? (
            <Empty
              title="Sin alertas SOS abiertas"
              body="Cuando alguien toque SOS aparecerá aquí primero."
            />
          ) : (
            (sos ?? []).map((a) => <SosCard key={a.id} alert={a} onDone={load} />)
          ))}
        {tab === 'tickets' &&
          (tickets?.length === 0 ? (
            <Empty title="Sin consultas por responder" body="Las consultas de Ayuda llegan aquí." />
          ) : (
            (tickets ?? []).map((t) => <TicketCard key={t.id} ticket={t} onDone={load} />)
          ))}
        {tab === 'verificacion' &&
          (queue?.length === 0 ? (
            <Empty
              title="Sin oficios por verificar"
              body="Los registros nuevos de profesionales aparecen aquí."
            />
          ) : (
            (queue ?? []).map((q) => (
              <Card
                key={q.pro_trade_id}
                accent={q.overdue ? 'danger' : undefined}
                testID="cola-item"
              >
                <View style={adminStyles.between}>
                  <Text style={adminStyles.name}>{q.pro_name ?? 'Sin nombre'}</Text>
                  <Chip label={PRO_TRADE_STATUS_LABELS[q.status]} tone="warning" />
                </View>
                <Text style={adminStyles.body}>{q.trade_name}</Text>
                <Text style={adminStyles.secondary}>
                  Enviado {timeAgo(q.submitted_at)}
                  {q.overdue ? ' · más de 24 h esperando' : ''}
                </Text>
                <Button
                  label="Revisar documentos en el panel"
                  onPress={() =>
                    WebBrowser.openBrowserAsync(`${panelUrl}/verificacion/${q.pro_trade_id}`)
                  }
                />
                <Text
                  style={[adminStyles.secondary, { color: colors.primary }]}
                  accessibilityRole="link"
                  onPress={() =>
                    router.push({ pathname: '/persona/[id]', params: { id: q.pro_id } })
                  }
                >
                  Ver ficha de {q.pro_name ?? 'la persona'} ›
                </Text>
              </Card>
            ))
          ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function SosCard({ alert, onDone }: { alert: Sos; onDone: () => Promise<unknown> }) {
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function close() {
    setBusy(true);
    const { error: e } = await supabase.rpc('sos_close', { p_alert: alert.id, p_note: note });
    setBusy(false);
    if (e) return setError(friendlyError(e, e.message));
    await onDone();
  }

  return (
    <Card accent="danger" testID="sos-item">
      <View style={adminStyles.between}>
        <Text style={adminStyles.name}>{alert.user_name ?? 'Sin nombre'}</Text>
        <Chip label={timeAgo(alert.opened_at)} tone="danger" />
      </View>
      {alert.job_description ? <Text style={adminStyles.body}>{alert.job_description}</Text> : null}
      <View style={adminStyles.row}>
        {alert.user_phone ? (
          <Button
            label="Llamar"
            variant="outline"
            onPress={() => Linking.openURL(`tel:+${alert.user_phone}`)}
            style={adminStyles.flex}
          />
        ) : null}
        {alert.latitude != null && alert.longitude != null ? (
          <Button
            label="Ver en el mapa"
            variant="outline"
            onPress={() =>
              Linking.openURL(`https://maps.google.com/?q=${alert.latitude},${alert.longitude}`)
            }
            style={adminStyles.flex}
          />
        ) : null}
      </View>
      <TextInput
        value={note}
        onChangeText={setNote}
        placeholder="Qué pasó y cómo se resolvió"
        placeholderTextColor={colors.textSecondary}
        accessibilityLabel="Nota de cierre"
        multiline
        style={adminStyles.input}
      />
      {error && <Text style={adminStyles.error}>{error}</Text>}
      <Button
        label="Cerrar alerta"
        variant="danger"
        onPress={close}
        loading={busy}
        disabled={note.trim().length < 3}
      />
    </Card>
  );
}

function TicketCard({ ticket, onDone }: { ticket: Ticket; onDone: () => Promise<unknown> }) {
  const [reply, setReply] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function send(close: boolean) {
    setBusy(true);
    const { error: e } = await supabase.rpc('reply_ticket', {
      p_ticket: ticket.id,
      p_reply: reply,
      p_close: close,
    });
    setBusy(false);
    if (e) return setError(friendlyError(e, e.message));
    await onDone();
  }

  return (
    <Card testID="ticket-item">
      <View style={adminStyles.between}>
        <Text style={[adminStyles.name, adminStyles.flex]}>{ticket.subject}</Text>
        <Chip label={timeAgo(ticket.created_at)} tone="warning" />
      </View>
      <Text style={adminStyles.body}>{ticket.body}</Text>
      {ticket.user && (
        <Text
          style={[adminStyles.secondary, { color: colors.primary }]}
          accessibilityRole="link"
          onPress={() =>
            router.push({ pathname: '/persona/[id]', params: { id: ticket.user!.id } })
          }
        >
          {ticket.user.full_name ?? 'Sin nombre'} · ver ficha ›
        </Text>
      )}
      <TextInput
        value={reply}
        onChangeText={setReply}
        placeholder="Escribe la respuesta"
        placeholderTextColor={colors.textSecondary}
        accessibilityLabel="Respuesta"
        multiline
        style={adminStyles.input}
        testID="ticket-respuesta"
      />
      {error && <Text style={adminStyles.error}>{error}</Text>}
      <View style={adminStyles.row}>
        <Button
          label="Responder"
          onPress={() => send(false)}
          loading={busy}
          disabled={reply.trim().length < 2}
          style={adminStyles.flex}
        />
        <Button
          label="Responder y cerrar"
          variant="outline"
          onPress={() => send(true)}
          disabled={busy || reply.trim().length < 2}
          style={adminStyles.flex}
        />
      </View>
    </Card>
  );
}
