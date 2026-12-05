// Genera los íconos de la app (Expo) y del panel desde un solo dibujo vectorial de la marca.
// Uso: node scripts/brand-assets.mjs   (necesita Playwright con Chromium, el mismo del e2e)
//
// La marca: un pin de ubicación con la casa recortada y dos ondas de "radar" (= cerca de ti),
// sobre el degradado verde Cerquita. Colores tomados de packages/shared/src/theme.ts.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = (p) => resolve(root, p);

const GREEN = '#00735C';
const GREEN_END = '#00A889';
const MINT = '#3BE8BC';

/** Pin con casa recortada y ondas, dibujado en un lienzo de 1024 y centrado en (512, 512). */
function mark({ color, waves = true, waveColor = color }) {
  return `
  <defs>
    <mask id="cut" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024">
      <path fill="#fff" d="M512 846c-30-34-212-232-212-386a212 212 0 1 1 424 0c0 154-182 352-212 386z"/>
      <path fill="#000" stroke="#000" stroke-width="22" stroke-linejoin="round"
        d="M512 330 396 430h30v118h172V430h30z"/>
      <rect fill="#fff" x="486" y="476" width="52" height="72" rx="10"/>
    </mask>
  </defs>
  <rect width="1024" height="1024" fill="${color}" mask="url(#cut)"/>
  ${
    waves
      ? `<g fill="none" stroke="${waveColor}" stroke-linecap="round">
    <path stroke-width="34" opacity="0.75" d="M700 214a290 290 0 0 1 98 134"/>
    <path stroke-width="34" opacity="0.45" d="M748 140a376 376 0 0 1 128 176"/>
  </g>`
      : ''
  }`;
}

const gradient = `
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="${GREEN}"/><stop offset="1" stop-color="${GREEN_END}"/>
  </linearGradient>`;

/** SVG completo: fondo opcional (degradado, color o transparente) y la marca escalada al centro. */
function svg({ background, radius = 0, scale = 1, ...m }) {
  const bg =
    background === 'gradient'
      ? `<defs>${gradient}</defs><rect width="1024" height="1024" rx="${radius}" fill="url(#bg)"/>`
      : background
        ? `<rect width="1024" height="1024" rx="${radius}" fill="${background}"/>`
        : '';
  // Las ondas suman peso arriba a la derecha: el conjunto se corre un poco para verse centrado.
  const t = `translate(512 512) scale(${scale}) translate(-548 -500)`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">${bg}<g transform="${t}">${mark(m)}</g></svg>`;
}

const ASSETS = [
  // Ícono general (iOS y Android antiguo): marca blanca sobre el degradado, a sangre.
  {
    file: 'apps/mobile/assets/images/icon.png',
    size: 1024,
    svg: svg({ background: 'gradient', color: '#fff', waveColor: MINT, scale: 0.92 }),
  },
  // Ícono adaptable de Android: el sistema recorta un círculo o una gota; la marca va dentro del 66 % central.
  {
    file: 'apps/mobile/assets/images/android-icon-background.png',
    size: 1024,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024"><defs>${gradient}</defs><rect width="1024" height="1024" fill="url(#bg)"/></svg>`,
  },
  {
    file: 'apps/mobile/assets/images/android-icon-foreground.png',
    size: 1024,
    svg: svg({ color: '#fff', waveColor: MINT, scale: 0.6 }),
  },
  // Ícono temático (Android 13+) y de notificaciones: una sola tinta.
  {
    file: 'apps/mobile/assets/images/android-icon-monochrome.png',
    size: 1024,
    svg: svg({ color: '#fff', scale: 0.6 }),
  },
  // Pantalla de inicio: la marca sola; el fondo lo pone expo-splash-screen (verde en claro, noche en oscuro).
  {
    file: 'apps/mobile/assets/images/splash-icon.png',
    size: 512,
    svg: svg({ color: '#fff', waveColor: MINT }),
  },
  {
    file: 'apps/mobile/assets/images/splash-icon-dark.png',
    size: 512,
    svg: svg({ color: MINT, waveColor: '#7DF9FF' }),
  },
  // Web: favicon de la app exportada y logo para materiales.
  {
    file: 'apps/mobile/assets/images/favicon.png',
    size: 48,
    svg: svg({ background: 'gradient', radius: 224, color: '#fff', waves: false, scale: 1.08 }),
  },
  {
    file: 'apps/mobile/assets/images/logo-cerquita.png',
    size: 512,
    svg: svg({ background: 'gradient', radius: 224, color: '#fff', waveColor: MINT, scale: 0.92 }),
  },
  // Panel y landing (Next.js toma app/icon.png y app/apple-icon.png).
  {
    file: 'apps/admin/src/app/icon.png',
    size: 64,
    svg: svg({ background: 'gradient', radius: 224, color: '#fff', waves: false, scale: 1.08 }),
  },
  {
    file: 'apps/admin/src/app/apple-icon.png',
    size: 180,
    svg: svg({ background: 'gradient', color: '#fff', waveColor: MINT, scale: 0.92 }),
  },
];

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
for (const a of ASSETS) {
  await page.setViewportSize({ width: a.size, height: a.size });
  await page.setContent(
    `<html><body style="margin:0;background:transparent">${a.svg.replace('width="1024" height="1024"', `width="${a.size}" height="${a.size}"`)}</body></html>`,
  );
  const png = await page.screenshot({
    omitBackground: true,
    clip: { x: 0, y: 0, width: a.size, height: a.size },
  });
  mkdirSync(dirname(out(a.file)), { recursive: true });
  writeFileSync(out(a.file), png);
  console.log(`${a.file} (${a.size}px)`);
}
// Fuente vectorial para quien haga materiales (redes, volantes).
writeFileSync(
  out('apps/mobile/assets/images/cerquita-mark.svg'),
  svg({ background: 'gradient', radius: 224, color: '#fff', waveColor: MINT, scale: 0.92 }),
);
await browser.close();
