import { TRADE_ICON_PATHS } from '@cerquita/shared';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import styles from '../sitio.module.css';

export const metadata: Metadata = {
  title: 'Cerquita · Servicios del hogar en Huancayo',
  description:
    'Tú pones el precio y profesionales verificados por oficio te responden. Gasfiteros, electricistas, carpinteros y más, cerquita de ti. Pagas directo al terminar.',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Cerquita · Servicios del hogar, cerquita de ti',
    description:
      'Profesionales verificados por oficio en Huancayo. Tú pones el precio, comparas y pagas al terminar.',
    locale: 'es_PE',
    type: 'website',
  },
};

// Enlace de descarga (Google Play o prueba cerrada): se define al publicar; mientras tanto, "muy pronto".
const DOWNLOAD_URL = process.env.NEXT_PUBLIC_DOWNLOAD_URL ?? '';

/** Ícono de trazo simple (mismo estilo que la app). */
function Icon({ d, size = 24 }: { d: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={d} />
    </svg>
  );
}

const I = {
  shield: 'M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z M9 12l2 2 4-4',
  star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z M12 9a3 3 0 100 6 3 3 0 000-6z',
  chat: 'M4 5h16v11H8l-4 4z',
  pin: 'M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z M12 7.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z',
  sos: 'M12 3a9 9 0 100 18 9 9 0 000-18z M12 8v5 M12 16h.01',
  cap: 'M2 9l10-5 10 5-10 5z M6 11v5c3 2 9 2 12 0v-5',
  coin: 'M12 3a9 9 0 100 18 9 9 0 000-18z M9 10h6 M9 14h6',
  route:
    'M6 19a2 2 0 100-4 2 2 0 000 4z M18 9a2 2 0 100-4 2 2 0 000 4z M8 17h6a3 3 0 000-6h-4a3 3 0 010-6h6',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  badge:
    'M12 3l2.2 2.1 3-.3.6 3 2.6 1.6-1.3 2.7 1.3 2.7-2.6 1.6-.6 3-3-.3L12 21l-2.2-2.1-3 .3-.6-3L3.6 14.6l1.3-2.7-1.3-2.7 2.6-1.6.6-3 3 .3z M9 12l2 2 4-4',
  phone: 'M7 3h10v18H7z M11 18h2',
};

/** Oficios del piloto con ejemplos del catálogo (Panel → Catálogo tiene la lista completa). */
const TRADES: { slug: string; name: string; jobs: string }[] = [
  { slug: 'gasfiteria', name: 'Gasfitería', jobs: 'Fugas, termas, desatoros' },
  { slug: 'electricidad', name: 'Electricidad', jobs: 'Cortocircuitos, tomacorrientes, tableros' },
  { slug: 'hogar', name: 'Técnico del hogar', jobs: 'Lavadoras, refrigeradoras, cerrajería' },
  { slug: 'carpinteria', name: 'Carpintería', jobs: 'Muebles a medida, closets, puertas' },
  { slug: 'pintura', name: 'Pintura', jobs: 'Interiores, fachadas, humedad' },
  { slug: 'albanileria', name: 'Albañilería', jobs: 'Muros, pisos y enchapes, baños' },
  {
    slug: 'limpieza',
    name: 'Limpieza del hogar',
    jobs: 'Casa, limpieza profunda, después de obra',
  },
  { slug: 'cuidado', name: 'Cuidado de personas', jobs: 'Adulto mayor, niños, citas médicas' },
  { slug: 'chofer', name: 'Chofer', jobs: 'Particular, mudanzas, aeropuerto' },
];

/** Puntos del radar: un oficio en cada uno (posición en % del cuadro). */
const RADAR_DOTS: { slug: string; x: number; y: number }[] = [
  { slug: 'gasfiteria', x: 22, y: 30 },
  { slug: 'electricidad', x: 74, y: 22 },
  { slug: 'limpieza', x: 50, y: 8 },
  { slug: 'pintura', x: 86, y: 56 },
  { slug: 'carpinteria', x: 13, y: 60 },
];

const FAQ: { q: string; a: string }[] = [
  {
    q: '¿Cuánto cuesta usar Cerquita?',
    a: 'Para clientes es gratis. El profesional paga 10 % solo de la mano de obra de los trabajos que hace por la app; los materiales no pagan comisión.',
  },
  {
    q: '¿Cómo pago el servicio?',
    a: 'Directo al profesional al terminar: efectivo, Yape o Plin. Cerquita no recibe ese pago ni pide adelantos.',
  },
  {
    q: '¿Cómo sé que el profesional es confiable?',
    a: 'Cada oficio se verifica por separado: DNI y selfie, antecedentes y fotos o certificados de su trabajo, revisados por una persona. Los trabajos de riesgo, como gas o tableros eléctricos, se aprueban uno por uno.',
  },
  {
    q: '¿Qué pasa si el profesional no llega?',
    a: 'Pasada la tolerancia puedes elegir a otro profesional sin costo y recibes un cupón que asume Cerquita.',
  },
  {
    q: '¿Ven mi dirección y mi número?',
    a: 'Tu número nunca se muestra: todo se conversa por el chat de la app. La dirección exacta solo la ve el profesional que aceptaste.',
  },
  {
    q: 'Soy profesional, ¿cómo me registro?',
    a: 'Descarga la app, elige “Ofrezco mis servicios” y sigue los 6 pasos: datos y DNI, oficios y trabajos, pruebas de tu trabajo, antecedentes, zona y revisión.',
  },
];

function Card({ icon, title, children }: { icon: string; title: string; children: ReactNode }) {
  return (
    <article className={styles.card}>
      <div className={styles.icon}>
        <Icon d={icon} />
      </div>
      <h3>{title}</h3>
      <p>{children}</p>
    </article>
  );
}

function DownloadButton({ testId, compact }: { testId?: string; compact?: boolean }) {
  if (DOWNLOAD_URL) {
    return (
      <a
        className={compact ? styles.navCta : styles.ctaMain}
        href={DOWNLOAD_URL}
        data-testid={testId}
        rel="noopener"
      >
        <Icon d={I.phone} size={20} />
        {compact ? 'Descargar' : 'Descargar la app'}
      </a>
    );
  }
  return (
    <a className={compact ? styles.navCta : styles.ctaMain} href="#empezar" data-testid={testId}>
      <Icon d={I.phone} size={20} />
      {compact ? 'Descargar' : 'Necesito un servicio'}
    </a>
  );
}

/** Landing pública: propuesta, cómo funciona, oficios, confianza, profesionales, preguntas y descarga. */
export default function Inicio() {
  return (
    <div className={styles.page}>
      <a className={styles.skip} href="#contenido">
        Saltar al contenido
      </a>
      <header className={styles.hero}>
        <div className={styles.glowA} aria-hidden="true" />
        <div className={styles.glowB} aria-hidden="true" />
        <div className={styles.wrap}>
          <nav className={styles.nav} aria-label="Principal">
            <a href="/inicio" className={styles.brand}>
              <span className={styles.logo}>
                <Icon d={I.pin} size={22} />
              </span>
              Cerquita
            </a>
            <div className={styles.navLinks}>
              <a href="#como">Cómo funciona</a>
              <a href="#oficios">Oficios</a>
              <a href="#profesionales">Profesionales</a>
              <a href="#preguntas">Preguntas</a>
            </div>
            <DownloadButton compact />
          </nav>

          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <span className={styles.kicker}>
                <span className={styles.liveDot} aria-hidden="true" />
                Piloto en Huancayo
              </span>
              <h1 className={styles.h1}>
                Servicios del hogar, <span className={styles.h1Accent}>cerquita</span> de ti.
              </h1>
              <p className={styles.lead}>
                Tú pones el precio. Profesionales verificados por oficio te responden desde tu zona,
                comparas y eliges. Pagas directo al terminar.
              </p>
              <div className={styles.ctas}>
                <DownloadButton testId="cta-cliente" />
                <a className={styles.ctaAlt} href="#profesionales" data-testid="cta-profesional">
                  Soy profesional
                </a>
              </div>
              <ul className={styles.pills} aria-label="Lo que te garantizamos">
                <li>
                  <Icon d={I.check} size={18} /> Verificados por oficio
                </li>
                <li>
                  <Icon d={I.check} size={18} /> Precio transparente
                </li>
                <li>
                  <Icon d={I.check} size={18} /> Seguimiento en vivo
                </li>
              </ul>
            </div>

            <div className={styles.radarBox}>
              <div className={styles.radar} aria-hidden="true">
                <span className={styles.ring} />
                <span className={`${styles.ring} ${styles.ring2}`} />
                <span className={`${styles.ring} ${styles.ring3}`} />
                <span className={styles.sweep} />
                <span className={styles.center}>
                  <Icon d={I.pin} size={26} />
                </span>
                {RADAR_DOTS.map((d, i) => (
                  <span
                    key={d.slug}
                    className={styles.dot}
                    style={{
                      left: `${d.x}%`,
                      top: `${d.y}%`,
                      animationDelay: `${300 + i * 450}ms`,
                    }}
                  >
                    <Icon d={TRADE_ICON_PATHS[d.slug] ?? I.pin} size={18} />
                  </span>
                ))}
              </div>
              <div className={styles.offer}>
                <span className={styles.offerTag}>Ejemplo de oferta</span>
                <div className={styles.offerRow}>
                  <span className={styles.offerIcon} aria-hidden="true">
                    <Icon d={TRADE_ICON_PATHS.gasfiteria ?? I.pin} size={22} />
                  </span>
                  <div>
                    <strong>Gasfitero verificado</strong>
                    <span className={styles.offerMeta}>Llega en 20 min · a 1,2 km</span>
                  </div>
                  <strong className={styles.offerPrice}>S/ 80</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main id="contenido" className={styles.wrap}>
        <section className={styles.section} id="como" aria-labelledby="como-t">
          <h2 id="como-t" className={styles.h2}>
            Así de simple
          </h2>
          <p className={styles.sub}>
            Pide en un minuto, compara y elige. Sin llamadas ni regateos.
          </p>
          <ol className={styles.steps}>
            <li className={styles.stepCard}>
              <span className={styles.stepNum}>1</span>
              <h3>Cuenta qué necesitas</h3>
              <p>
                Elige el oficio y el trabajo, describe el problema con una foto y pon tu precio
                dentro del tarifario de la ciudad.
              </p>
            </li>
            <li className={styles.stepCard}>
              <span className={styles.stepNum}>2</span>
              <h3>Compara y acepta</h3>
              <p>
                Ves el desglose (visita, mano de obra, materiales y movilidad), la calificación, el
                nivel y la hora de llegada. Aceptas con un botón.
              </p>
            </li>
            <li className={styles.stepCard}>
              <span className={styles.stepNum}>3</span>
              <h3>Sigue la llegada y paga al terminar</h3>
              <p>
                Ves al profesional en el mapa, recibes un código de llegada y confirmas con fotos de
                antes y después. Pagas en efectivo, Yape o Plin.
              </p>
            </li>
          </ol>
        </section>

        <section className={styles.section} id="oficios" aria-labelledby="oficios-t">
          <h2 id="oficios-t" className={styles.h2}>
            Oficios del piloto
          </h2>
          <p className={styles.sub}>
            Nueve oficios con más de 80 trabajos frecuentes. Busca el tuyo en la app.
          </p>
          <ul className={styles.trades}>
            {TRADES.map((t) => (
              <li key={t.slug} className={styles.trade}>
                <span className={styles.tradeIcon}>
                  <Icon d={TRADE_ICON_PATHS[t.slug] ?? I.pin} size={26} />
                </span>
                <span>
                  <strong>{t.name}</strong>
                  <span className={styles.tradeJobs}>{t.jobs}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section} id="confianza" aria-labelledby="conf-t">
          <h2 id="conf-t" className={styles.h2}>
            Confianza en cada visita
          </h2>
          <p className={styles.sub}>Cuidamos a clientes y profesionales por igual.</p>
          <div className={styles.grid}>
            <Card icon={I.shield} title="Verificación por oficio">
              DNI y selfie, antecedentes y pruebas de su trabajo, revisados por una persona. Los
              trabajos de riesgo (gas, tableros, termas) se aprueban uno por uno.
            </Card>
            <Card icon={I.route} title="Llegada en vivo y con código">
              Ves en el mapa cuándo sale y cuánto falta. Al llegar te pide tu código de 4 dígitos.
            </Card>
            <Card icon={I.chat} title="Tu número queda privado">
              Todo se conversa por el chat de la app. La dirección exacta solo la ve quien
              aceptaste.
            </Card>
            <Card icon={I.eye} title="Primer trabajo supervisado">
              Revisamos llegada, trato, que se haga lo acordado y la seguridad. También al azar en
              oficios de riesgo.
            </Card>
            <Card icon={I.star} title="Calificaciones de ida y vuelta">
              Cliente y profesional se califican solo después de un trabajo confirmado en la app.
            </Card>
            <Card icon={I.sos} title="Botón SOS">
              En un servicio en curso, una alerta avisa a soporte y a tus contactos de confianza.
            </Card>
          </div>
        </section>

        <section className={styles.section} id="profesionales" aria-labelledby="pros-t">
          <div className={styles.prosBand}>
            <div>
              <h2 id="pros-t" className={styles.h2}>
                ¿Eres profesional?
              </h2>
              <p className={styles.sub}>
                Recibe trabajos cerca de ti, cobra directo y crece con tu reputación.
              </p>
              <ul className={styles.checks}>
                <li>
                  <Icon d={I.check} size={20} />
                  <span>
                    <strong>Comisión justa:</strong> 10 % solo de la mano de obra. Los materiales no
                    pagan.
                  </span>
                </li>
                <li>
                  <Icon d={I.check} size={20} />
                  <span>
                    <strong>Cobras directo</strong> al cliente: efectivo, Yape o Plin. Sin recargas
                    ni planes.
                  </span>
                </li>
                <li>
                  <Icon d={I.check} size={20} />
                  <span>
                    <strong>Niveles:</strong> Nuevo, Verificado, De confianza y Destacado. Más
                    nivel, más arriba en las ofertas.
                  </span>
                </li>
                <li>
                  <Icon d={I.check} size={20} />
                  <span>
                    <strong>Registro guiado</strong> en 6 pasos, con fotos desde tu celular.
                  </span>
                </li>
              </ul>
            </div>
            <div className={styles.levels} aria-hidden="true">
              {['Nuevo', 'Verificado', 'De confianza', 'Destacado'].map((l, i) => (
                <span key={l} className={styles.level} style={{ animationDelay: `${i * 140}ms` }}>
                  <Icon d={I.badge} size={20} />
                  {l}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} id="capacitaciones" aria-labelledby="cap-t">
          <div className={styles.band}>
            <div className={styles.icon}>
              <Icon d={I.cap} />
            </div>
            <h2 id="cap-t" className={styles.h2}>
              Capacitaciones
            </h2>
            <p className={styles.sub}>
              Charlas gratuitas por ciudad y oficio: seguridad, atención al cliente y buenas
              prácticas. Registras tu asistencia con un código o QR, respondes un cuestionario corto
              y recibes tu certificado y puntos que suben tu nivel.
            </p>
            <p className={styles.note}>
              Canje de premios: próximamente. Los puntos no se compran ni se cambian por dinero.
            </p>
          </div>
        </section>

        <section className={styles.section} id="preguntas" aria-labelledby="faq-t">
          <h2 id="faq-t" className={styles.h2}>
            Preguntas frecuentes
          </h2>
          <div className={styles.faq}>
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.section} id="empezar" aria-labelledby="emp-t">
          <div className={styles.final}>
            <h2 id="emp-t" className={styles.h2}>
              Empieza hoy
            </h2>
            <p className={styles.sub}>
              {DOWNLOAD_URL
                ? 'Descarga la app e ingresa con tu número de celular.'
                : 'Muy pronto en Google Play. Durante el piloto en Huancayo, el equipo de Cerquita comparte el enlace de prueba.'}
            </p>
            {DOWNLOAD_URL ? (
              <a className={styles.ctaMain} href={DOWNLOAD_URL} rel="noopener">
                <Icon d={I.phone} size={20} />
                Descargar en Google Play
              </a>
            ) : (
              <span className={styles.soon}>Muy pronto en Google Play</span>
            )}
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <nav className={styles.footerLinks} aria-label="Legal">
            <a href="/terminos">Términos y condiciones</a>
            <a href="/privacidad">Política de privacidad</a>
          </nav>
          <p>
            Cerquita es una plataforma intermediaria: conecta clientes con profesionales
            independientes. La calidad del trabajo es responsabilidad del profesional; si hay un
            problema, repórtalo desde la app.
          </p>
          <p>© {new Date().getFullYear()} Cerquita · Huancayo, Perú</p>
        </div>
      </footer>
    </div>
  );
}
