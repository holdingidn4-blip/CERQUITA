import { Redirect } from 'expo-router';

/** La pestaña "Cuenta" abre Ajustes (si alguien llega por enlace directo, lo lleva ahí). */
export default function Cuenta() {
  return <Redirect href="/ajustes" />;
}
