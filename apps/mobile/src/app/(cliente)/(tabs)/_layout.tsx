import { AreaTabs, type AreaTab } from '@/components/area-tabs';

const TABS: AreaTab[] = [
  { name: 'inicio', title: 'Inicio', icon: 'inicio' },
  { name: 'pedidos', title: 'Mis pedidos', icon: 'pedidos' },
  { name: 'cuenta', title: 'Cuenta', icon: 'perfil', opens: '/ajustes' },
];

/** Barra inferior del cliente, en verde: pedir, seguir sus pedidos y su cuenta. */
export default function ClienteTabs() {
  return <AreaTabs area="client" tabs={TABS} />;
}
