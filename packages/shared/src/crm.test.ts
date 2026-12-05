import { describe, expect, it } from 'vitest';

import { homeRouteFor } from './auth';
import {
  dashboardHeadline,
  followUpBucket,
  followUpPresets,
  groupFollowUps,
  type CrmDashboard,
} from './crm';

// 05/12/2026 10:00 en Lima = 15:00 UTC.
const now = new Date('2026-12-05T15:00:00Z');

describe('followUpPresets', () => {
  it('ofrece 2 horas, mañana, 3 días y una semana a las 9 a. m. de Lima', () => {
    const [h2, manana, d3, d7] = followUpPresets(now);
    expect(h2?.at).toBe('2026-12-05T17:00:00.000Z');
    expect(manana?.at).toBe('2026-12-06T14:00:00.000Z');
    expect(d3?.at).toBe('2026-12-08T14:00:00.000Z');
    expect(d7?.at).toBe('2026-12-12T14:00:00.000Z');
  });
  it('de noche en Lima (ya es otro día en UTC) "mañana" sigue siendo el día siguiente de Lima', () => {
    const night = new Date('2026-12-06T03:30:00Z'); // 05/12 22:30 en Lima
    expect(followUpPresets(night)[1]?.at).toBe('2026-12-06T14:00:00.000Z');
  });
});

describe('followUpBucket', () => {
  it('vencido, para hoy o próximo según la hora de Lima', () => {
    expect(followUpBucket('2026-12-05T14:00:00Z', now)).toBe('overdue');
    expect(followUpBucket('2026-12-06T04:00:00Z', now)).toBe('today'); // 23:00 en Lima
    expect(followUpBucket('2026-12-06T05:30:00Z', now)).toBe('later'); // 00:30 del 06 en Lima
  });
  it('agrupa en orden y sin grupos vacíos', () => {
    const groups = groupFollowUps(
      [
        { id: 'b', follow_up_at: '2026-12-09T14:00:00Z' },
        { id: 'a', follow_up_at: '2026-12-01T14:00:00Z' },
      ],
      now,
    );
    expect(groups.map((g) => g.bucket)).toEqual(['overdue', 'later']);
  });
});

describe('dashboardHeadline', () => {
  const base: CrmDashboard = {
    jobs_today: 3,
    active_services: 1,
    open_requests: 2,
    pending_verifications: 0,
    open_sos: 0,
    open_tickets: 0,
    pending_proofs: 0,
    follow_ups_due: 0,
    new_people_7d: 4,
    pros_online: 2,
  };
  it('SOS primero, luego pendientes, si no "Todo al día"', () => {
    expect(dashboardHeadline({ ...base, open_sos: 1, open_tickets: 2 })).toEqual({
      tone: 'danger',
      text: 'Hay 1 alerta SOS abierta',
    });
    expect(dashboardHeadline({ ...base, open_tickets: 2, follow_ups_due: 1 }).text).toBe(
      'Tienes 3 pendientes por atender',
    );
    expect(dashboardHeadline(base)).toEqual({ tone: 'ok', text: 'Todo al día' });
  });
});

describe('homeRouteFor', () => {
  it('el personal entra al área de administración', () => {
    expect(homeRouteFor('client', false, 'support')).toBe('/tablero');
    expect(homeRouteFor('client', false, null)).toBe('/inicio');
    expect(homeRouteFor('pro', true)).toBe('/solicitudes');
  });
});
