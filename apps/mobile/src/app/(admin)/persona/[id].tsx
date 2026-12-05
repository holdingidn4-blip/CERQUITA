import {
  CRM_NOTE_LABELS,
  followUpBucket,
  followUpPresets,
  formatLimaDateTime,
  formatSoles,
  maskPhone,
  PRO_TRADE_STATUS_LABELS,
  SERVICE_LABELS,
  TICKET_STATUS_LABELS,
  timeAgo,
  type CrmNoteKind,
  type JobStatus,
  type ProTradeStatus,
} from '@cerquita/shared';
import { useLocalSearchParams } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AdminHeader, adminStyles, Card, Chip, Empty, SectionTitle, staffLabel } from '@/admin/ui';
import { Button } from '@/components/button';
import { InitialsAvatar } from '@/components/initials-avatar';
import { Segmented } from '@/components/segmented';
import { panelUrl } from '@/lib/env';
import { friendlyError, supabase } from '@/lib/supabase';
import { usePolling } from '@/lib/use-polling';
import { colors, fonts, radii } from '@/theme';

type Note = {
  id: string;
  kind: CrmNoteKind;
  body: string;
  follow_up_at: string | null;
  done_at: string | null;
  created_at: string;
  author: string;
};
type Person = {
  id: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  active_role: 'client' | 'pro';
  created_at: string;
  last_sign_in_at: string | null;
  deleted: boolean;
  suspended_reason: string | null;
  staff_role: string | null;
  rating_avg: number | null;
  rating_count: number;
  trades: { id: string; name: string; status: ProTradeStatus }[];
  jobs: {
    id: string;
    description: string;
    status: JobStatus;
    as: 'client' | 'pro';
    price_cents: number | null;
    created_at: string;
  }[];
  tickets: {
    id: string;
    subject: string;
    status: keyof typeof TICKET_STATUS_LABELS;
    created_at: string;
  }[];
  debt: { pending_cents: number; paused: boolean } | null;
  notes: Note[];
};

const KIND_OPTIONS = [
  { value: 'note', label: 'Nota' },
  { value: 'call', label: 'Llamada' },
  { value: 'follow_up', label: 'Seguimiento' },
] as const satisfies readonly { value: CrmNoteKind; label: string }[];

/** Ficha CRM: quién es, qué ha hecho en Cerquita y el historial de notas del equipo. */
export default function PersonaCrm() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [person, setPerson] = useState<Person | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!id) return;
    const { data, error: e } = await supabase.rpc('crm_person', { p_profile: id });
    if (e) return setError(friendlyError(e, 'No pudimos abrir la ficha.'));
    setError(null);
    setPerson(data as unknown as Person);
  }, [id]);
  usePolling(load, 60000);

  const p = person;
  const isPro = (p?.trades.length ?? 0) > 0;

  return (
    <SafeAreaView style={adminStyles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={adminStyles.content} keyboardShouldPersistTaps="handled">
        <AdminHeader
          title="Ficha"
          subtitle={
            person?.staff_role
              ? `Equipo Cerquita · ${staffLabel(person.staff_role)}`
              : isPro
                ? 'Profesional'
                : 'Cliente'
          }
          back
        />
        {error && (
          <Text style={adminStyles.error} accessibilityRole="alert">
            {error}
          </Text>
        )}
        {p && (
          <>
            <Card>
              <View style={adminStyles.row}>
                <InitialsAvatar name={p.full_name} size={52} />
                <View style={adminStyles.flex}>
                  <Text style={styles.name} testID="crm-nombre">
                    {p.full_name || 'Sin nombre'}
                  </Text>
                  {p.email ? (
                    <Text style={adminStyles.secondary} selectable>
                      {p.email}
                    </Text>
                  ) : null}
                  {p.phone ? <Text style={adminStyles.secondary}>{maskPhone(p.phone)}</Text> : null}
                </View>
              </View>
              <View style={adminStyles.wrap}>
                <Chip
                  label={`En Cerquita desde ${formatLimaDateTime(p.created_at).split(/[ ,]/)[0]}`}
                />
                {p.last_sign_in_at && <Chip label={`Entró ${timeAgo(p.last_sign_in_at)}`} />}
                {p.suspended_reason && (
                  <Chip label={`Suspendido: ${p.suspended_reason}`} tone="danger" />
                )}
                {p.deleted && <Chip label="Cuenta eliminada" tone="danger" />}
              </View>
              <View style={styles.stats}>
                <Stat label="Pedidos" value={String(p.jobs.length)} />
                <Stat
                  label="Calificación"
                  value={p.rating_count ? `${p.rating_avg} ★` : '—'}
                  hint={p.rating_count ? `${p.rating_count} opiniones` : undefined}
                />
                {isPro && (
                  <Stat
                    label="Comisión"
                    value={formatSoles(p.debt?.pending_cents ?? 0)}
                    hint={p.debt?.paused ? 'En pausa' : 'Al día'}
                    danger={Boolean(p.debt?.paused)}
                  />
                )}
              </View>
            </Card>

            <Composer profileId={p.id} onSaved={load} />

            <SectionTitle>Historial del equipo</SectionTitle>
            {p.notes.length === 0 ? (
              <Empty title="Sin notas todavía" body="Lo que anotes aquí lo ve todo el equipo." />
            ) : (
              p.notes.map((n) => <NoteCard key={n.id} note={n} onChanged={load} />)
            )}

            {isPro && (
              <>
                <SectionTitle>Oficios</SectionTitle>
                <Card>
                  {p.trades.map((t) => (
                    <View key={t.id} style={adminStyles.between}>
                      <Text style={adminStyles.body}>{t.name}</Text>
                      <Chip
                        label={PRO_TRADE_STATUS_LABELS[t.status]}
                        tone={t.status.startsWith('approved') ? 'primary' : 'warning'}
                      />
                    </View>
                  ))}
                </Card>
              </>
            )}

            <SectionTitle>Pedidos recientes</SectionTitle>
            {p.jobs.length === 0 ? (
              <Empty title="Sin pedidos" body="Todavía no publicó ni atendió pedidos." />
            ) : (
              <Card>
                {p.jobs.map((j) => (
                  <View key={j.id} style={styles.line}>
                    <View style={adminStyles.between}>
                      <Chip label={SERVICE_LABELS[j.status]} />
                      <Text style={adminStyles.secondary}>
                        {j.price_cents ? formatSoles(j.price_cents) : ''}
                      </Text>
                    </View>
                    <Text style={adminStyles.body} numberOfLines={2}>
                      {j.description}
                    </Text>
                    <Text style={adminStyles.secondary}>
                      {j.as === 'client' ? 'Como cliente' : 'Como profesional'} ·{' '}
                      {formatLimaDateTime(j.created_at)}
                    </Text>
                  </View>
                ))}
              </Card>
            )}

            {p.tickets.length > 0 && (
              <>
                <SectionTitle>Consultas a soporte</SectionTitle>
                <Card>
                  {p.tickets.map((t) => (
                    <View key={t.id} style={adminStyles.between}>
                      <Text style={[adminStyles.body, adminStyles.flex]}>{t.subject}</Text>
                      <Chip
                        label={TICKET_STATUS_LABELS[t.status]}
                        tone={t.status === 'open' ? 'warning' : 'neutral'}
                      />
                    </View>
                  ))}
                </Card>
              </>
            )}

            <Button
              variant="outline"
              label="Ver ficha completa en el panel"
              onPress={() => WebBrowser.openBrowserAsync(`${panelUrl}/usuarios/${p.id}`)}
            />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function Stat({
  label,
  value,
  hint,
  danger,
}: {
  label: string;
  value: string;
  hint?: string;
  danger?: boolean;
}) {
  return (
    <View style={styles.stat}>
      <Text style={[styles.statValue, danger && { color: colors.danger }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
      {hint ? <Text style={styles.statHint}>{hint}</Text> : null}
    </View>
  );
}

function Composer({ profileId, onSaved }: { profileId: string; onSaved: () => Promise<unknown> }) {
  const [kind, setKind] = useState<CrmNoteKind>('note');
  const [body, setBody] = useState('');
  const [when, setWhen] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [presets] = useState(() => followUpPresets());

  async function save() {
    setBusy(true);
    setError(null);
    const { error: e } = await supabase.rpc('crm_add_note', {
      p_profile: profileId,
      p_body: body,
      p_kind: kind,
      p_follow_up_at: kind === 'follow_up' ? (when ?? undefined) : undefined,
    });
    setBusy(false);
    if (e) return setError(friendlyError(e, e.message));
    setBody('');
    setWhen(null);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
    await onSaved();
  }

  const ready = body.trim().length >= 2 && (kind !== 'follow_up' || when !== null);

  return (
    <Card accent="primary">
      <Text style={adminStyles.name}>Agregar al historial</Text>
      <Segmented
        look="pill"
        label="Tipo de registro"
        options={KIND_OPTIONS}
        value={kind}
        onChange={setKind}
      />
      <TextInput
        value={body}
        onChangeText={setBody}
        placeholder={
          kind === 'call'
            ? 'De qué hablaron'
            : kind === 'follow_up'
              ? 'Qué hay que hacer'
              : 'Escribe la nota para el equipo'
        }
        placeholderTextColor={colors.textSecondary}
        accessibilityLabel="Texto de la nota"
        multiline
        maxLength={1000}
        style={[adminStyles.input, { minHeight: 80, textAlignVertical: 'top' }]}
        testID="crm-nota"
      />
      {kind === 'follow_up' && (
        <View style={adminStyles.wrap} accessibilityRole="radiogroup" accessibilityLabel="Cuándo">
          {presets.map((p) => {
            const on = when === p.at;
            return (
              <Pressable
                key={p.key}
                onPress={() => setWhen(p.at)}
                accessibilityRole="radio"
                accessibilityState={{ checked: on }}
                style={[styles.preset, on && styles.presetOn]}
              >
                <Text style={[styles.presetText, on && styles.presetTextOn]}>{p.label}</Text>
              </Pressable>
            );
          })}
        </View>
      )}
      {error && <Text style={adminStyles.error}>{error}</Text>}
      {saved && (
        <Text style={adminStyles.notice} accessibilityRole="alert">
          Guardado en el historial.
        </Text>
      )}
      <Button label="Guardar" onPress={save} loading={busy} disabled={!ready} />
    </Card>
  );
}

function NoteCard({ note, onChanged }: { note: Note; onChanged: () => Promise<unknown> }) {
  const [busy, setBusy] = useState(false);
  const pending = note.follow_up_at && !note.done_at;
  const overdue = pending && followUpBucket(note.follow_up_at!) === 'overdue';

  async function done() {
    setBusy(true);
    await supabase.rpc('crm_complete_follow_up', { p_note: note.id });
    setBusy(false);
    await onChanged();
  }

  return (
    <Card accent={overdue ? 'danger' : undefined} testID="crm-historial">
      <View style={adminStyles.between}>
        <Chip
          label={CRM_NOTE_LABELS[note.kind]}
          tone={note.kind === 'follow_up' ? 'primary' : note.kind === 'call' ? 'info' : 'neutral'}
        />
        <Text style={adminStyles.secondary}>{timeAgo(note.created_at)}</Text>
      </View>
      <Text style={adminStyles.body}>{note.body}</Text>
      <Text style={adminStyles.secondary}>Por {note.author}</Text>
      {note.follow_up_at && (
        <View style={adminStyles.between}>
          <Text style={[adminStyles.secondary, overdue && { color: colors.danger }]}>
            {note.done_at
              ? `Hecho ${timeAgo(note.done_at)}`
              : `${overdue ? 'Venció' : 'Para'} ${formatLimaDateTime(note.follow_up_at)}`}
          </Text>
          {pending && <Button label="Hecho" variant="outline" onPress={done} loading={busy} />}
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  name: { fontFamily: fonts.display, fontSize: 22, color: colors.text },
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 },
  stat: {
    flexGrow: 1,
    flexBasis: 96,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radii.md,
    paddingVertical: 10,
    paddingHorizontal: 10,
    gap: 2,
  },
  statValue: { fontFamily: fonts.display, fontSize: 20, color: colors.text },
  statLabel: { fontFamily: fonts.bodyMedium, fontSize: 13, color: colors.textSecondary },
  statHint: { fontFamily: fonts.body, fontSize: 12, color: colors.textSecondary },
  line: {
    gap: 4,
    paddingBottom: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  preset: {
    minHeight: 40,
    paddingHorizontal: 14,
    justifyContent: 'center',
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.surface,
  },
  presetOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  presetText: { fontFamily: fonts.bodySemibold, fontSize: 14, color: colors.text },
  presetTextOn: { color: colors.onPrimary },
});
