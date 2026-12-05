import { AreaTabs, type AreaTab } from '@/components/area-tabs';

const TABS: AreaTab[] = [
  { name: 'solicitudes', title: 'Inicio', icon: 'inicio' },
  { name: 'trabajos', title: 'Pedidos', icon: 'pedidos' },
  { name: 'comision', title: 'Ganancias', icon: 'ganancias' },
  { name: 'capacitaciones', title: 'Cursos', icon: 'capacitaciones' },
  { name: 'oficios', title: 'Perfil', icon: 'perfil' },
];

/** Barra inferior del profesional: cinco secciones claras con ícono y texto, en ámbar. */
export default function ProTabs() {
  return <AreaTabs area="pro" tabs={TABS} />;
}
