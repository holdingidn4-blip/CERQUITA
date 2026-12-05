/**
 * Variables públicas de la app. Expo solo expone al cliente las que empiezan con EXPO_PUBLIC_.
 * Nunca pongas aquí la service role key de Supabase.
 */
const configuredUrl = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '';

export const env = {
  // "same-origin": vistas previas web detrás de un proxy que reenvía /sb a Supabase.
  supabaseUrl:
    configuredUrl === 'same-origin'
      ? typeof window !== 'undefined'
        ? `${window.location.origin}/sb`
        : 'http://127.0.0.1:54321'
      : configuredUrl,
  supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '',
} as const;

export const isSupabaseConfigured = env.supabaseUrl !== '' && env.supabaseAnonKey !== '';

/** Sitio público (landing y páginas legales). Se puede cambiar por entorno cuando haya dominio propio. */
const siteUrl = (process.env.EXPO_PUBLIC_SITE_URL || 'https://cerquita-nine.vercel.app').replace(
  /\/$/,
  '',
);

/** Panel web de soporte (mismo sitio): para revisar documentos de verificación y constancias. */
export const panelUrl = siteUrl;

/** URLs legales: por defecto, las páginas publicadas en el sitio; cada una se puede reemplazar por entorno. */
export const legalUrls = {
  terms: process.env.EXPO_PUBLIC_TERMS_URL || `${siteUrl}/terminos`,
  privacy: process.env.EXPO_PUBLIC_PRIVACY_URL || `${siteUrl}/privacidad`,
  personalData: process.env.EXPO_PUBLIC_PERSONAL_DATA_URL || `${siteUrl}/privacidad#tus-derechos`,
} as const;
