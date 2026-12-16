'use client';

import { isValidEmail, isValidOtp, maskEmail, normalizeEmail, OTP_LENGTH } from '@cerquita/shared';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { useRef, useState, type FormEvent } from 'react';

import { supabaseAnonKey, supabaseUrl } from '@/lib/env';

import styles from '../sitio.module.css';

type Step = 'email' | 'code' | 'confirm' | 'done';

/**
 * Eliminar la cuenta sin la app (requisito de Google Play): código al correo y la misma función
 * del servidor que usa Ajustes → Eliminar cuenta. La sesión vive solo en memoria: no toca la
 * cookie del panel de soporte ni queda guardada en el navegador.
 */
export function DeleteAccountForm() {
  const client = useRef<SupabaseClient | null>(null);
  const [step, setStep] = useState<Step>('email');
  const [rawEmail, setRawEmail] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const email = normalizeEmail(rawEmail);

  const supabase = () =>
    (client.current ??= createClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    }));

  async function sendCode(event: FormEvent) {
    event.preventDefault();
    if (!isValidEmail(email)) return setError('Escribe el correo con el que entras a Cerquita.');
    setBusy(true);
    setError(null);
    const { error: otpError } = await supabase().auth.signInWithOtp({
      email,
      options: { shouldCreateUser: false },
    });
    setBusy(false);
    if (otpError?.status === 429)
      return setError(
        'Ya te enviamos un código hace poco. Espera un minuto y vuelve a intentarlo.',
      );
    // Si el correo no tiene cuenta seguimos igual: así nadie puede averiguar quién usa Cerquita.
    if (otpError && otpError.status !== 422 && otpError.status !== 400)
      return setError('No pudimos enviar el código. Intenta de nuevo en unos minutos.');
    setCode('');
    setStep('code');
  }

  async function verify(event: FormEvent) {
    event.preventDefault();
    if (!isValidOtp(code)) return setError(`Escribe los ${OTP_LENGTH} dígitos del código.`);
    setBusy(true);
    setError(null);
    const { error: verifyError } = await supabase().auth.verifyOtp({
      email,
      token: code,
      type: 'email',
    });
    setBusy(false);
    if (verifyError) return setError('El código venció o no es correcto. Pide uno nuevo.');
    setStep('confirm');
  }

  async function deleteAccount() {
    setBusy(true);
    setError(null);
    const { error: rpcError } = await supabase().rpc('delete_my_account');
    if (rpcError) {
      setBusy(false);
      // El servidor explica el motivo (por ejemplo, un servicio en curso).
      return setError(rpcError.message || 'No pudimos eliminar tu cuenta. Intenta de nuevo.');
    }
    // Las sesiones ya se cerraron en el servidor: solo queda olvidar la de esta página.
    await supabase()
      .auth.signOut({ scope: 'local' })
      .catch(() => undefined);
    setBusy(false);
    setStep('done');
  }

  const alert = error && (
    <p role="alert" className={styles.formError} data-testid="borrar-error">
      {error}
    </p>
  );

  if (step === 'done')
    return (
      <div className={styles.formCard} role="status" data-testid="borrar-listo">
        <p className={styles.formTitle}>Tu cuenta fue eliminada</p>
        <p>
          Borramos tu perfil, tus documentos y tu correo, y cerramos tu sesión en todos tus
          teléfonos. Si quieres volver, puedes crear una cuenta nueva cuando quieras.
        </p>
      </div>
    );

  if (step === 'confirm')
    return (
      <div className={styles.formCard}>
        <p className={styles.formTitle}>¿Eliminar la cuenta de {maskEmail(email)}?</p>
        <p>
          Borramos tu perfil, fotos y documentos, y cerramos tu sesión. Tus pedidos sin aceptar se
          cancelan. <strong>No se puede deshacer.</strong>
        </p>
        {alert}
        <button
          type="button"
          className={`${styles.formButton} ${styles.formDanger}`}
          onClick={deleteAccount}
          disabled={busy}
          data-testid="borrar-confirmar"
        >
          {busy ? 'Eliminando…' : 'Sí, eliminar mi cuenta'}
        </button>
      </div>
    );

  if (step === 'code')
    return (
      <form onSubmit={verify} className={styles.formCard}>
        <label className={styles.formLabel}>
          Si {maskEmail(email)} tiene una cuenta en Cerquita, te enviamos un código de {OTP_LENGTH}{' '}
          dígitos. Escríbelo aquí:
          <input
            className={`${styles.formInput} ${styles.formCode}`}
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={OTP_LENGTH}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
            autoFocus
            required
            data-testid="borrar-codigo"
          />
        </label>
        {alert}
        <button className={styles.formButton} disabled={busy || code.length < OTP_LENGTH}>
          {busy ? 'Verificando…' : 'Continuar'}
        </button>
        <button
          type="button"
          className={styles.formLink}
          onClick={() => {
            setError(null);
            setStep('email');
          }}
        >
          Usar otro correo
        </button>
      </form>
    );

  return (
    <form onSubmit={sendCode} className={styles.formCard}>
      <label className={styles.formLabel}>
        Correo de tu cuenta
        <input
          className={styles.formInput}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="tu@correo.com"
          value={rawEmail}
          onChange={(e) => setRawEmail(e.target.value)}
          required
          data-testid="borrar-correo"
        />
      </label>
      {alert}
      <button className={styles.formButton} disabled={busy}>
        {busy ? 'Enviando…' : 'Recibir código por correo'}
      </button>
    </form>
  );
}
