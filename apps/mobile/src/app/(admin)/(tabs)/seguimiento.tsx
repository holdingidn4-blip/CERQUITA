import { FOLLOW_UP_BUCKET_LABELS, formatLimaDateTime, groupFollowUps } from '@cerquita/shared';
import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { RefreshControl, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AdminHeader, adminStyles, Card, Chip, Empty, SectionTitle } from '@/admin/ui';
import { SkeletonList } from '@/components/skeleton';
import { Button } from '@/components/button';
import { friendlyError, supabase } from '@/lib/supabase';
import { usePolling } from '@/lib/use-polling';

type FollowUp = {
  id: string;
  profile_id: string;
  full_name: string;
  body: string;
  follow_up_at: string;
  author: string;
};

/** Seguimientos del CRM: vencidos, de hoy y próximos, con "Hecho" en un toque. */
export default function Seguimiento() {
  const [items, setItems] = useState<FollowUp[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    const { data, error: e } = await supabase.rpc('crm_follow_ups');
    if (e) return setError(friendlyError(e, 'No pudimos cargar los seguimientos.'));
    setError(null);
    setItems((data ?? []) as FollowUp[]);
  }, []);
  usePolling(load, 60000);

  async function done(id: string) {
    setBusy(id);
    const { error: e } = await supabase.rpc('crm_complete_follow_up', { p_note: id });
    setBusy(null);
    if (e) return setError(friendlyError(e, e.message));
    setItems((prev) => (prev ?? []).filter((i) => i.id !== id));
  }

  const groups = groupFollowUps(items ?? []);

  return (
    <SafeAreaView style={adminStyles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={adminStyles.content}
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
        <AdminHeader title="Seguimiento" subtitle="Llamadas y tareas agendadas por el equipo" />
        {error && (
          <Text style={adminStyles.error} accessibilityRole="alert">
            {error}
          </Text>
        )}
        {items === null && <SkeletonList rows={3} />}
        {items !== null && groups.length === 0 && (
          <Empty
            title="Sin seguimientos pendientes"
            body="Agenda uno desde la ficha de una persona (Personas → elige a alguien → Seguimiento)."
          />
        )}
        {groups.map((g) => (
          <View key={g.bucket} style={{ gap: 10 }}>
            <SectionTitle>
              {FOLLOW_UP_BUCKET_LABELS[g.bucket]} · {g.items.length}
            </SectionTitle>
            {g.items.map((f) => (
              <Card
                key={f.id}
                accent={g.bucket === 'overdue' ? 'danger' : undefined}
                testID="seguimiento"
              >
                <View style={adminStyles.between}>
                  <Text style={adminStyles.name}>{f.full_name}</Text>
                  <Chip
                    label={formatLimaDateTime(f.follow_up_at)}
                    tone={
                      g.bucket === 'overdue'
                        ? 'danger'
                        : g.bucket === 'today'
                          ? 'warning'
                          : 'neutral'
                    }
                  />
                </View>
                <Text style={adminStyles.body}>{f.body}</Text>
                <Text style={adminStyles.secondary}>Agendó: {f.author}</Text>
                <View style={adminStyles.row}>
                  <Button
                    label="Hecho"
                    onPress={() => done(f.id)}
                    loading={busy === f.id}
                    style={adminStyles.flex}
                  />
                  <Button
                    label="Ver ficha"
                    variant="outline"
                    onPress={() =>
                      router.push({ pathname: '/persona/[id]', params: { id: f.profile_id } })
                    }
                    style={adminStyles.flex}
                  />
                </View>
              </Card>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
