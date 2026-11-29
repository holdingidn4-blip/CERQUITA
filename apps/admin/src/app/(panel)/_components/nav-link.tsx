'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import styles from '../panel.module.css';

/** Enlace del menú lateral: marca la sección actual (también para lectores de pantalla). */
export function NavLink({
  href,
  label,
  count,
}: {
  href: string;
  label: string;
  count?: number | null;
}) {
  const path = usePathname();
  const active = path === href || path.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      className={`${styles.navItem} ${active ? styles.navActive : ''}`}
      aria-current={active ? 'page' : undefined}
    >
      {label}
      {count !== undefined && <span className={styles.count}>{count ?? 0}</span>}
    </Link>
  );
}
