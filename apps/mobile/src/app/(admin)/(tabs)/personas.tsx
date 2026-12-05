import { maskPhone } from '@cerquita/shared';
import { router } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { FlatList, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AdminHeader, adminStyles, Card, Chip, Empty, staffLabel } from '@/admin/ui';
import { SkeletonList } from '@/components/skeleton';
import { InitialsAvatar } from '@/components/initials-avatar';
import { Segmented } from '@/components/segmented';
import { friendlyError, supabase } from '@/lib/supabase';
import { colors } from '@/theme';

type Person = {
  id: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  is_pro: boolean;
  trades_approved: number;
  trades_pending: number;
  jobs_count: number;
  rating_avg: number | null;
  rating_count: number;
  open_follow_ups: number;
  suspended: boolean;
  deleted: boolean;
  staff_role: string | null;
};

type Filter = 'all' | 'client' | 'pro';
const FILTERS = [
  { value: 'all', label: 'Todos' },
  { value: 'client', label: 'Clientes' },
  { value: 'pro', label: 'Profesionales' },
] as const satisfies readonly { value: Filter; label: string }[];

/** Personas: busca por nombre, correo o celular y filtra clientes o profesionales. */
export default function Personas() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [people, setPeople] = useState<Person[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const search = useCallback(async (q: string, f: Filter) => {
    const { data, error: e } = await supabase.rpc('crm_people', {
      p_query: q,
      p_role: f === 'all' ? undefined : f,
      p_limit: 50,
    });
    if (e) return setError(friendlyError(e, 'No pudimos buscar. Intenta de nuevo.'));
    setError(null);
    setPeople((data ?? []) as Person[]);
  }, []);

  // Espera a que dejes de escribir antes de buscar.
  useEffect(() => {
    const id = setTimeout(() => search(query, filter), 300);
    return () => clearTimeout(id);
  }, [query, filter, search]);

  return (
    <SafeAreaView style={adminStyles.safe} edges={['top']}>
      <FlatList
        data={people ?? []}
        keyExtractor={(p) => p.id}
        contentContainerStyle={adminStyles.content}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View style={{ gap: 12 }}>
            <AdminHeader title="Personas" subtitle="Clientes y profesionales de Cerquita" />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Nombre, correo o celular"
              placeholderTextColor={colors.textSecondary}
              autoCapitalize="none"
              autoCorrect={false}
              accessibilityLabel="Buscar personas"
              style={adminStyles.input}
              testID="crm-buscar"
            />
            <Segmented
              look="pill"
              label="Tipo de persona"
              options={FILTERS}
              value={filter}
              onChange={setFilter}
            />
            {error && (
              <Text style={adminStyles.error} accessibilityRole="alert">
                {error}
              </Text>
            )}
          </View>
        }
        ListEmptyComponent={
          people === null ? (
            <SkeletonList rows={4} />
          ) : (
            <Empty
              title="Sin resultados"
              body="Prueba con otra parte del nombre, el correo o los últimos dígitos del celular."
            />
          )
        }
        renderItem={({ item: p }) => (
          <Card
            onPress={() => router.push({ pathname: '/persona/[id]', params: { id: p.id } })}
            testID="crm-persona"
          >
            <View style={adminStyles.row}>
              <InitialsAvatar name={p.full_name} size={40} />
              <View style={adminStyles.flex}>
                <Text style={adminStyles.name}>{p.full_name || 'Sin nombre'}</Text>
                <Text style={adminStyles.secondary} numberOfLines={1}>
                  {p.email || (p.phone ? maskPhone(p.phone) : 'Sin datos de contacto')}
                </Text>
              </View>
            </View>
            <View style={adminStyles.wrap}>
              {p.staff_role ? (
                <Chip label={`Equipo Cerquita · ${staffLabel(p.staff_role)}`} tone="primary" />
              ) : (
                <Chip
                  label={
                    p.is_pro
                      ? `Profesional · ${p.trades_approved} ${p.trades_approved === 1 ? 'oficio' : 'oficios'}`
                      : 'Cliente'
                  }
                  tone={p.is_pro ? 'info' : 'neutral'}
                />
              )}
              {p.trades_pending > 0 && (
                <Chip label={`${p.trades_pending} por verificar`} tone="warning" />
              )}
              {p.rating_count > 0 && <Chip label={`${p.rating_avg} ★ (${p.rating_count})`} />}
              {p.jobs_count > 0 && (
                <Chip label={`${p.jobs_count} ${p.jobs_count === 1 ? 'pedido' : 'pedidos'}`} />
              )}
              {p.open_follow_ups > 0 && (
                <Chip label={`${p.open_follow_ups} seguimiento`} tone="primary" />
              )}
              {p.suspended && <Chip label="Suspendido" tone="danger" />}
              {p.deleted && <Chip label="Cuenta eliminada" tone="danger" />}
            </View>
          </Card>
        )}
      />
    </SafeAreaView>
  );
}
