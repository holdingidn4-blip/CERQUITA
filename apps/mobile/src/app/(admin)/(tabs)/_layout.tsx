import { AreaTabs, type AreaTab } from '@/components/area-tabs';

const TABS: AreaTab[] = [
  { name: 'tablero', title: 'Tablero', icon: 'tablero' },
  { name: 'personas', title: 'Personas', icon: 'personas' },
  { name: 'seguimiento', title: 'Seguimiento', icon: 'seguimiento' },
  { name: 'bandeja', title: 'Bandeja', icon: 'bandeja' },
];

/** Barra inferior del área de administración (CRM), en violeta. */
export default function AdminTabs() {
  return <AreaTabs area="admin" tabs={TABS} />;
}
