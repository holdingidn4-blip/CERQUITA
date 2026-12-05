/** CRM del área de administración: tipos de nota, atajos de seguimiento y agrupación por fecha. */

export const CRM_NOTE_KINDS = ['note', 'call', 'follow_up'] as const;
export type CrmNoteKind = (typeof CRM_NOTE_KINDS)[number];

export const CRM_NOTE_LABELS: Record<CrmNoteKind, string> = {
  note: 'Nota',
  call: 'Llamada',
  follow_up: 'Seguimiento',
};

/** Perú no cambia de hora: Lima siempre es UTC−5. */
const LIMA_OFFSET_MS = 5 * 3_600_000;

/** Día calendario en Lima, como número comparable (AAAAMMDD). */
function limaDay(date: Date): number {
  const d = new Date(date.getTime() - LIMA_OFFSET_MS);
  return d.getUTCFullYear() * 10_000 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate();
}

/** Las 9 a. m. en Lima, `days` días después de hoy. */
function limaNineAm(now: Date, days: number): Date {
  const d = new Date(now.getTime() - LIMA_OFFSET_MS);
  return new Date(
    Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + days, 9) + LIMA_OFFSET_MS,
  );
}

export type FollowUpPreset = { key: string; label: string; at: string };

/** Atajos para agendar un seguimiento sin teclear fechas. */
export function followUpPresets(now: Date = new Date()): FollowUpPreset[] {
  return [
    { key: '2h', label: 'En 2 horas', at: new Date(now.getTime() + 2 * 3_600_000).toISOString() },
    { key: 'manana', label: 'Mañana 9 a. m.', at: limaNineAm(now, 1).toISOString() },
    { key: '3d', label: 'En 3 días', at: limaNineAm(now, 3).toISOString() },
    { key: '7d', label: 'En 1 semana', at: limaNineAm(now, 7).toISOString() },
  ];
}

export type FollowUpBucket = 'overdue' | 'today' | 'later';

export const FOLLOW_UP_BUCKET_LABELS: Record<FollowUpBucket, string> = {
  overdue: 'Vencidos',
  today: 'Para hoy',
  later: 'Próximos',
};

/** Vencido si ya pasó la hora; "para hoy" si es más tarde hoy (hora de Lima); si no, próximo. */
export function followUpBucket(at: Date | string, now: Date = new Date()): FollowUpBucket {
  const when = typeof at === 'string' ? new Date(at) : at;
  if (when.getTime() < now.getTime()) return 'overdue';
  return limaDay(when) === limaDay(now) ? 'today' : 'later';
}

/** Agrupa seguimientos en el orden Vencidos → Para hoy → Próximos (sin grupos vacíos). */
export function groupFollowUps<T extends { follow_up_at: string }>(
  items: readonly T[],
  now: Date = new Date(),
): { bucket: FollowUpBucket; items: T[] }[] {
  const order: FollowUpBucket[] = ['overdue', 'today', 'later'];
  return order
    .map((bucket) => ({
      bucket,
      items: items
        .filter((i) => followUpBucket(i.follow_up_at, now) === bucket)
        .sort((a, b) => a.follow_up_at.localeCompare(b.follow_up_at)),
    }))
    .filter((g) => g.items.length > 0);
}

export type CrmDashboard = {
  jobs_today: number;
  active_services: number;
  open_requests: number;
  pending_verifications: number;
  open_sos: number;
  open_tickets: number;
  pending_proofs: number;
  follow_ups_due: number;
  new_people_7d: number;
  pros_online: number;
};

/** Lo urgente primero: si hay alertas SOS abiertas, el tablero lo dice antes que todo. */
export function dashboardHeadline(d: CrmDashboard): {
  tone: 'danger' | 'warning' | 'ok';
  text: string;
} {
  if (d.open_sos > 0)
    return {
      tone: 'danger',
      text:
        d.open_sos === 1 ? 'Hay 1 alerta SOS abierta' : `Hay ${d.open_sos} alertas SOS abiertas`,
    };
  const pending = d.pending_verifications + d.open_tickets + d.pending_proofs + d.follow_ups_due;
  if (pending > 0)
    return {
      tone: 'warning',
      text:
        pending === 1
          ? 'Tienes 1 pendiente por atender'
          : `Tienes ${pending} pendientes por atender`,
    };
  return { tone: 'ok', text: 'Todo al día' };
}
