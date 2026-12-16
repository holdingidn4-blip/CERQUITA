import type { ReactNode } from 'react';

import styles from './sitio.module.css';

/** Marco común de las páginas legales públicas: encabezado simple, aviso de versión y pie. */
export function LegalPage({
  title,
  version,
  children,
}: {
  title: string;
  version: string;
  children: ReactNode;
}) {
  return (
    <div className={styles.page}>
      <header className={styles.legalHeader}>
        <div className={styles.wrap}>
          <nav className={styles.nav} aria-label="Principal">
            <a href="/inicio" className={styles.brand}>
              <span className={styles.logo} aria-hidden="true">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z M12 7.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z" />
                </svg>
              </span>
              Cerquita
            </a>
          </nav>
        </div>
      </header>
      <main className={styles.wrap}>
        <article className={styles.legal}>
          <h1 className={styles.h2}>{title}</h1>
          <p className={styles.legalVersion}>{version}</p>
          {children}
        </article>
      </main>
      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <nav className={styles.footerLinks} aria-label="Legal">
            <a href="/inicio">Inicio</a>
            <a href="/terminos">Términos y condiciones</a>
            <a href="/privacidad">Política de privacidad</a>
            <a href="/eliminar-cuenta">Eliminar tu cuenta</a>
          </nav>
          <p>© {new Date().getFullYear()} Cerquita · Huancayo, Perú</p>
        </div>
      </footer>
    </div>
  );
}
