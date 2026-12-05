import { Redirect, Stack } from 'expo-router';

import { useAuth } from '@/auth/auth-provider';

/** Área de administración: solo el personal (app_metadata.staff_role, lo fija el servidor). */
export default function AdminLayout() {
  const { session, account, loading } = useAuth();
  if (loading) return null;
  if (!session) return <Redirect href="/ingreso" />;
  if (!account) return null;
  if (!account.staffRole) return <Redirect href="/" />;
  return <Stack screenOptions={{ headerShown: false }} />;
}
