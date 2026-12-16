import type { MetadataRoute } from 'next';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://cerquita-nine.vercel.app').replace(
  /\/$/,
  '',
);

/** Solo el sitio público se indexa; el panel de soporte queda fuera de los buscadores. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: ['/inicio', '/terminos', '/privacidad', '/eliminar-cuenta'],
      disallow: '/',
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
