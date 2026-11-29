import { maskPhone, type OpsHealth, opsIssues } from '@cerquita/shared';

import { createClient, requireStaff } from '@/lib/supabase/server';

import { signOut } from '../actions';
import { NavLink } from './_components/nav-link';
import styles from './panel.module.css';

const STAFF_LABELS = { reviewer: 'Revisor', support: 'Soporte', admin: 'Administrador' } as const;

export default async function PanelLayout({ children }: LayoutProps<'/'>) {
  const staff = await requireStaff();
  const supabase = await createClient();
  const { count } = await supabase
    .from('pro_trades')
    .select('id', { count: 'exact', head: true })
    .in('status', ['submitted', 'in_review']);
  const { count: proofs } = await supabase
    .from('payment_proofs')
    .select('id', { count: 'exact', head: true })
    .eq('status', 'pending');
  const { data: sosAlerts } = await supabase.rpc('sos_open_alerts');
  const sos = sosAlerts?.length ?? 0;
  const { data: bypass } = await supabase.rpc('bypass_queue');
  const suspicions = (bypass ?? []).filter((b) => b.status === 'open').length;
  const { count: tickets } = await supabase
    .from('support_tickets')
    .select('id', { count: 'exact', head: true })
    .eq('status', 'open');
  const { count: reportsOpen } = await supabase
    .from('user_reports')
    .select('id', { count: 'exact', head: true })
    .eq('status', 'open');
  const { count: appeals } = await supabase
    .from('pro_no_shows')
    .select('id', { count: 'exact', head: true })
    .eq('appeal_status', 'pending');
  const { count: supervisions } = await supabase
    .from('job_supervisions')
    .select('id', { count: 'exact', head: true })
    .eq('status', 'pending');
  const { count: jobRequests } = await supabase
    .from('specialty_requests')
    .select('id', { count: 'exact', head: true })
    .eq('status', 'pending');
  const { data: health } = await supabase.rpc('ops_health');
  const systemIssues = health ? opsIssues(health as unknown as OpsHealth).length : 0;
  const { data: me } = await supabase
    .from('profiles')
    .select('full_name')
    .eq('id', staff.userId)
    .maybeSingle();

  // Menú por áreas: lo que se atiende cada día arriba, la configuración al final.
  const areas: {
    title: string;
    links: { href: string; label: string; count?: number | null }[];
  }[] = [
    {
      title: 'Operación',
      links: [
        { href: '/buscar', label: 'Buscar' },
        { href: '/sos', label: 'Alertas SOS', count: sos },
        { href: '/soporte', label: 'Soporte', count: tickets },
        { href: '/reportes', label: 'Reportes', count: reportsOpen },
        { href: '/reclamos', label: 'Reclamos' },
        { href: '/sospechas', label: 'Sospechas', count: suspicions },
        { href: '/apelaciones', label: 'Apelaciones', count: appeals },
        { href: '/supervision', label: 'Supervisión', count: supervisions },
      ],
    },
    {
      title: 'Verificación',
      links: [
        { href: '/verificacion', label: 'Verificación', count },
        { href: '/catalogo', label: 'Catálogo', count: jobRequests },
        { href: '/lista-negra', label: 'Lista negra' },
        { href: '/capacitaciones', label: 'Capacitaciones' },
      ],
    },
    {
      title: 'Finanzas',
      links: [
        { href: '/constancias', label: 'Constancias', count: proofs },
        { href: '/tarifario', label: 'Tarifario' },
      ],
    },
    {
      title: 'Sistema',
      links: [
        { href: '/metricas', label: 'Métricas' },
        { href: '/sistema', label: 'Sistema', count: systemIssues },
        { href: '/parametros', label: 'Parámetros' },
      ],
    },
  ];

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>Cerquita · Admin</div>
        <nav className={styles.nav} aria-label="Secciones">
          {areas.map((area) => (
            <div key={area.title} className={styles.navGroup}>
              <h2 className={styles.navTitle}>{area.title}</h2>
              {area.links.map((l) => (
                <NavLink key={l.href} href={l.href} label={l.label} count={l.count} />
              ))}
            </div>
          ))}
        </nav>
        <div className={styles.me}>
          <span>
            {STAFF_LABELS[staff.staffRole]}: {me?.full_name ?? maskPhone(staff.phone)}
          </span>
          <form action={signOut}>
            <button className={styles.signOut}>Cerrar sesión</button>
          </form>
        </div>
      </aside>
      <main className={styles.main}>{children}</main>
    </div>
  );
}
