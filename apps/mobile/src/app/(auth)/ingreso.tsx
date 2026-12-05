import {
  homeRouteFor,
  isValidEmail,
  isValidOtp,
  maskEmail,
  normalizeEmail,
  OTP_LENGTH,
  OTP_RESEND_SECONDS,
  type Role,
} from '@cerquita/shared';
import { Redirect, router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useEffect, useRef, useState, type ComponentRef } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import { useAuth, type Account } from '@/auth/auth-provider';
import { googleEnabled, signInWithGoogle } from '@/auth/google';
import { Button } from '@/components/button';
import {
  GradientBackground,
  OtpBoxes,
  ProsRadar,
  RoleSwitch,
  RotatingMessage,
  SuccessCheck,
} from '@/auth/ingreso-ui';
import { Logo } from '@/components/logo';
import { isSupabaseConfigured, legalUrls } from '@/lib/env';
import { authErrorMessage, supabase } from '@/lib/supabase';
import { colors, fonts, radii, spacing } from '@/theme';

/** Tras estos códigos equivocados seguidos se exige pedir uno nuevo (Supabase además limita por IP). */
const MAX_WRONG_CODES = 3;

/** Logo de Google para el botón (colores oficiales, como indica Google para "Continuar con Google"). */
function GoogleMark() {
  return (
    <Svg width={20} height={20} viewBox="0 0 48 48" accessibilityElementsHidden>
      <Path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <Path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <Path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <Path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </Svg>
  );
}

export default function Ingreso() {
  const { session, account, refreshAccount, setActiveRole } = useAuth();
  // Solo al abrir la pantalla: si ya hay sesión, no se muestra el ingreso.
  // (Durante la verificación no redirige, para no saltar con el modo anterior.)
  const [alreadyIn] = useState(() =>
    session && account
      ? homeRouteFor(account.activeRole, account.hasProTrades, account.staffRole)
      : null,
  );
  // "Crear cuenta" (por defecto) o "Iniciar sesión" para quien ya tiene cuenta con ese correo.
  const [mode, setMode] = useState<'signup' | 'login'>('signup');
  const [step, setStep] = useState<'email' | 'code'>('email');
  const [rawEmail, setRawEmail] = useState('');
  const [role, setRole] = useState<Role>('client');
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [google, setGoogle] = useState(false);
  const [resendIn, setResendIn] = useState(0);
  // Códigos equivocados seguidos: al tercero se pide un código nuevo.
  const [wrongCodes, setWrongCodes] = useState(0);
  // Animación de éxito antes de entrar.
  const [done, setDone] = useState(false);
  const codeInput = useRef<ComponentRef<typeof TextInput>>(null);

  const email = normalizeEmail(rawEmail);
  const emailOk = isValidEmail(email);

  useEffect(() => {
    let active = true;
    googleEnabled().then((on) => {
      if (active) setGoogle(on);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (resendIn <= 0) return;
    const id = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [resendIn]);

  /** Después de entrar: modo de la cuenta, nombre de Google si no tiene y pantalla de inicio. */
  async function finishSignIn() {
    setDone(true);
    const current = await refreshAccount();
    // Al iniciar sesión se respeta el modo que ya tiene la cuenta; al crearla, se usa el que eligió.
    let next: Account | null = current;
    if (mode === 'signup' && current?.activeRole !== role) next = await setActiveRole(role);
    const { data } = await supabase.auth.getUser();
    const googleName = data.user?.user_metadata?.full_name as string | undefined;
    if (googleName && !current?.fullName && data.user) {
      await supabase
        .from('profiles')
        .update({ full_name: googleName.slice(0, 120) })
        .eq('id', data.user.id);
    }
    await new Promise((r) => setTimeout(r, 350));
    const finalRole = mode === 'signup' ? role : (next?.activeRole ?? role);
    router.replace(homeRouteFor(finalRole, next?.hasProTrades ?? false, next?.staffRole));
  }

  async function sendCode() {
    if (!emailOk) {
      setError('Escribe un correo válido, por ejemplo tucorreo@gmail.com.');
      return;
    }
    setBusy(true);
    setError(null);
    // Se limpia al pedir, no al responder: lo que escriba mientras llega la respuesta no se borra.
    setCode('');
    const { error: otpError } = await supabase.auth.signInWithOtp({
      email,
      // Iniciar sesión nunca crea cuentas: si el correo no tiene cuenta, se avisa y se ofrece crearla.
      options: { shouldCreateUser: mode === 'signup' },
    });
    setBusy(false);
    if (otpError) {
      setError(authErrorMessage(otpError));
      return;
    }
    setStep('code');
    setWrongCodes(0);
    setResendIn(OTP_RESEND_SECONDS);
    setTimeout(() => codeInput.current?.focus(), 100);
  }

  async function verify() {
    if (!emailOk || !isValidOtp(code)) {
      setError(`Escribe los ${OTP_LENGTH} dígitos del código.`);
      return;
    }
    setBusy(true);
    setError(null);
    const { error: verifyError } = await supabase.auth.verifyOtp({
      email,
      token: code,
      type: 'email',
    });
    if (verifyError) {
      setBusy(false);
      const wrong = verifyError.code === 'otp_expired' ? wrongCodes + 1 : wrongCodes;
      setWrongCodes(wrong);
      setCode('');
      setError(
        wrong >= MAX_WRONG_CODES
          ? `Escribiste mal el código ${MAX_WRONG_CODES} veces. Por seguridad, pide un código nuevo.`
          : authErrorMessage(verifyError),
      );
      return;
    }
    try {
      await finishSignIn();
    } catch {
      setError('Ingresaste, pero no pudimos guardar tu modo. Cámbialo en Cuenta y privacidad.');
      router.replace('/ajustes');
    } finally {
      setBusy(false);
    }
  }

  async function continueWithGoogle() {
    setBusy(true);
    setError(null);
    const result = await signInWithGoogle();
    if (result !== 'ok') {
      setBusy(false);
      if (result === 'error')
        setError('No pudimos entrar con Google. Intenta de nuevo o usa tu correo.');
      return;
    }
    try {
      await finishSignIn();
    } catch {
      router.replace('/ajustes');
    } finally {
      setBusy(false);
    }
  }

  if (alreadyIn) return <Redirect href={alreadyIn} />;

  return (
    <SafeAreaView style={styles.safe}>
      <GradientBackground />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <Logo />
            <Text style={styles.tagline} accessibilityRole="header">
              Servicios del hogar, cerquita de ti.
            </Text>
            <RotatingMessage />
          </View>
          {step === 'email' && mode === 'signup' && <ProsRadar />}

          {!isSupabaseConfigured && (
            <Text style={styles.warning}>
              Falta configurar Supabase: copia apps/mobile/.env.example a .env.local.
            </Text>
          )}

          {step === 'email' ? (
            <View style={styles.form}>
              <View style={styles.modeSwitch} accessibilityRole="tablist">
                {(
                  [
                    ['signup', 'Crear cuenta'],
                    ['login', 'Iniciar sesión'],
                  ] as const
                ).map(([value, label]) => (
                  <Pressable
                    key={value}
                    accessibilityRole="tab"
                    accessibilityState={{ selected: mode === value }}
                    onPress={() => {
                      setMode(value);
                      setError(null);
                    }}
                    style={[styles.modeTab, mode === value && styles.modeTabOn]}
                  >
                    <Text style={[styles.modeText, mode === value && styles.modeTextOn]}>
                      {label}
                    </Text>
                  </Pressable>
                ))}
              </View>
              {mode === 'signup' ? (
                <RoleSwitch value={role} onChange={setRole} />
              ) : (
                <Text style={styles.hint}>
                  Entra con el correo o la cuenta de Google con que te registraste.
                </Text>
              )}
              {google && (
                <>
                  <Pressable
                    accessibilityRole="button"
                    onPress={continueWithGoogle}
                    disabled={busy}
                    style={({ pressed }) => [styles.google, pressed && styles.pressed]}
                    testID="google"
                  >
                    <GoogleMark />
                    <Text style={styles.googleText}>Continuar con Google</Text>
                  </Pressable>
                  <View style={styles.divider} accessibilityElementsHidden>
                    <View style={styles.line} />
                    <Text style={styles.dividerText}>o con tu correo</Text>
                    <View style={styles.line} />
                  </View>
                </>
              )}
              <View style={styles.field}>
                <Text style={styles.label} nativeID="email-label">
                  Correo electrónico
                </Text>
                <TextInput
                  accessibilityLabelledBy="email-label"
                  accessibilityLabel="Correo electrónico"
                  style={[styles.input, emailOk && styles.inputOk]}
                  value={rawEmail}
                  onChangeText={(text) => {
                    setRawEmail(text);
                    setError(null);
                  }}
                  placeholder="tucorreo@gmail.com"
                  placeholderTextColor={colors.textSecondary}
                  keyboardType="email-address"
                  textContentType="emailAddress"
                  autoComplete="email"
                  autoCapitalize="none"
                  autoCorrect={false}
                  maxLength={254}
                  returnKeyType="done"
                  onSubmitEditing={sendCode}
                  testID="email"
                />
                <Text
                  style={[styles.hint, emailOk && styles.hintOk]}
                  accessibilityLiveRegion="polite"
                >
                  {emailOk
                    ? '✓ Te enviaremos un código de 6 dígitos a este correo.'
                    : 'Usa el correo que revisas en tu celular.'}
                </Text>
              </View>
            </View>
          ) : (
            <View style={styles.form}>
              <View style={styles.field}>
                <Text style={styles.label} nativeID="code-label">
                  Código que enviamos a {maskEmail(email)}
                </Text>
                {done ? (
                  <SuccessCheck />
                ) : (
                  <OtpBoxes
                    value={code}
                    onChange={(v) => {
                      setCode(v);
                      setError(null);
                    }}
                    onSubmit={verify}
                    labelledBy="code-label"
                    inputRef={codeInput}
                  />
                )}
                <Text style={styles.hint}>
                  ¿No te llegó? Revisa Spam o Promociones antes de pedir otro.
                </Text>
              </View>
              <View style={styles.inlineActions}>
                <Button
                  variant="ghost"
                  label={resendIn > 0 ? `Reenviar en ${resendIn} s` : 'Reenviar código'}
                  disabled={resendIn > 0 || busy}
                  onPress={sendCode}
                />
                <Button
                  variant="ghost"
                  label="Cambiar correo"
                  disabled={busy}
                  onPress={() => {
                    setStep('email');
                    setError(null);
                  }}
                />
              </View>
            </View>
          )}

          {error && (
            <Text style={styles.error} accessibilityRole="alert">
              {error}
            </Text>
          )}

          <View style={styles.footer}>
            {step === 'email' ? (
              <Button
                label={
                  mode === 'signup' ? 'Crear cuenta con mi correo' : 'Recibir código por correo'
                }
                loading={busy}
                disabled={!emailOk}
                onPress={sendCode}
              />
            ) : (
              <Button
                label="Ingresar"
                loading={busy}
                disabled={code.length < OTP_LENGTH || wrongCodes >= MAX_WRONG_CODES}
                onPress={verify}
              />
            )}
            <Text style={styles.legal}>
              Al continuar aceptas los{' '}
              <Text
                style={styles.link}
                onPress={() => WebBrowser.openBrowserAsync(legalUrls.terms)}
              >
                Términos
              </Text>{' '}
              y la{' '}
              <Text
                style={styles.link}
                onPress={() => WebBrowser.openBrowserAsync(legalUrls.privacy)}
              >
                Política de privacidad
              </Text>
              .
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  hint: { fontFamily: fonts.body, fontSize: 14, color: colors.textSecondary },
  hintOk: { fontFamily: fonts.bodySemibold, color: colors.primary },
  inputOk: { borderColor: colors.primary, borderWidth: 1.5 },
  flex: { flex: 1 },
  content: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: spacing.lg,
    gap: 20,
  },
  header: { gap: 10 },
  tagline: { fontFamily: fonts.display, fontSize: 26, lineHeight: 32, color: colors.text },
  modeSwitch: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: radii.pill,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
  },
  modeTab: {
    flex: 1,
    minHeight: 48,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeTabOn: { backgroundColor: colors.primary },
  modeText: { fontFamily: fonts.bodySemibold, fontSize: 16, color: colors.text },
  modeTextOn: { color: colors.onPrimary },
  warning: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.text,
    backgroundColor: colors.amberSoft,
    borderRadius: radii.md,
    padding: 12,
  },
  form: { gap: 14 },
  field: { gap: 6 },
  label: { fontFamily: fonts.bodySemibold, fontSize: 14, color: colors.text },
  google: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    borderRadius: radii.md,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
    backgroundColor: colors.surface,
  },
  googleText: { fontFamily: fonts.bodySemibold, fontSize: 16, color: colors.text },
  pressed: { opacity: 0.85 },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  line: { flex: 1, height: 1, backgroundColor: colors.border },
  dividerText: { fontFamily: fonts.body, fontSize: 14, color: colors.textSecondary },
  input: {
    minWidth: 0,
    height: 52,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    backgroundColor: colors.surface,
    color: colors.text,
    fontFamily: fonts.body,
    fontSize: 16,
  },
  codeInput: {
    flex: 0,
    fontFamily: fonts.display,
    fontSize: 24,
    letterSpacing: 8,
    textAlign: 'center',
  },
  inlineActions: { flexDirection: 'row', justifyContent: 'space-between' },
  error: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: colors.danger,
    backgroundColor: colors.dangerSoft,
    borderRadius: radii.md,
    padding: 12,
  },
  footer: { marginTop: 'auto', gap: 12 },
  legal: {
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 18,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  link: { fontFamily: fonts.bodySemibold, color: colors.primary },
});
