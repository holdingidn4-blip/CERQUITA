import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';

import { env } from '@/lib/env';
import { supabase } from '@/lib/supabase';

/** Dirección a la que Google devuelve la sesión: cerquita://auth/callback en el APK. */
export const authRedirectUrl = Linking.createURL('auth/callback');

/**
 * ¿Google está activado en Supabase? (Authentication → Providers → Google). Se consulta al abrir el
 * ingreso: así el botón aparece solo cuando funciona, sin compilar un APK nuevo.
 */
export async function googleEnabled(): Promise<boolean> {
  try {
    const res = await fetch(`${env.supabaseUrl}/auth/v1/settings`, {
      headers: { apikey: env.supabaseAnonKey },
    });
    if (!res.ok) return false;
    const settings = (await res.json()) as { external?: { google?: boolean } };
    return settings.external?.google === true;
  } catch {
    return false;
  }
}

/** Lee los tokens que Supabase deja en la dirección de regreso y abre la sesión. */
export async function sessionFromRedirect(url: string): Promise<boolean> {
  const fragment = url.includes('#') ? url.slice(url.indexOf('#') + 1) : '';
  const query = url.includes('?') ? url.slice(url.indexOf('?') + 1).split('#')[0] : '';
  const params = new URLSearchParams(fragment || query);
  const accessToken = params.get('access_token');
  const refreshToken = params.get('refresh_token');
  if (accessToken && refreshToken) {
    const { error } = await supabase.auth.setSession({
      access_token: accessToken,
      refresh_token: refreshToken,
    });
    return !error;
  }
  const code = new URLSearchParams(query).get('code');
  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    return !error;
  }
  return false;
}

export type GoogleResult = 'ok' | 'cancelled' | 'error';

/** Abre Google en el navegador del teléfono y vuelve a la app con la sesión. */
export async function signInWithGoogle(): Promise<GoogleResult> {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: authRedirectUrl, skipBrowserRedirect: true },
  });
  if (error || !data.url) return 'error';
  const result = await WebBrowser.openAuthSessionAsync(data.url, authRedirectUrl);
  if (result.type !== 'success') return 'cancelled';
  return (await sessionFromRedirect(result.url)) ? 'ok' : 'error';
}
