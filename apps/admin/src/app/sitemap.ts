import type { MetadataRoute } from 'next';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://cerquita-nine.vercel.app').replace(
  /\/$/,
  '',
);

/** Páginas públicas: landing, textos legales y eliminar cuenta. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/inicio`, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/terminos`, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${SITE_URL}/privacidad`, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${SITE_URL}/eliminar-cuenta`, changeFrequency: 'monthly', priority: 0.3 },
  ];
}
