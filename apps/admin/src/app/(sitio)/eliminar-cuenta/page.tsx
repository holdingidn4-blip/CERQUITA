import type { Metadata } from 'next';

import styles from '../sitio.module.css';
import { LegalPage } from '../legal-page';

import { DeleteAccountForm } from './delete-account-form';

export const metadata: Metadata = {
  title: 'Eliminar tu cuenta · Cerquita',
  description:
    'Cómo eliminar tu cuenta de Cerquita desde la app o desde esta página, qué datos borramos y cuáles conservamos por ley.',
  robots: { index: true, follow: true },
};

/** Correo de contacto del negocio (opcional, Vercel): para quien no puede recibir el código. */
const supportEmail = process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim();

/**
 * Página pública para pedir la eliminación de la cuenta sin instalar la app
 * (Google Play → Seguridad de los datos → enlace para eliminar la cuenta).
 */
export default function EliminarCuenta() {
  return (
    <LegalPage
      title="Eliminar tu cuenta"
      version="Puedes eliminar tu cuenta de Cerquita cuando quieras, desde la app o desde esta página. Es gratis y no se puede deshacer."
    >
      <h2>Desde la app</h2>
      <ol className={styles.legalSteps}>
        <li>Abre Cerquita e ingresa a tu cuenta.</li>
        <li>
          Toca <strong>Cuenta</strong> en la barra de abajo. Si eres profesional:{' '}
          <strong>Perfil</strong> → <strong>Cuenta</strong>.
        </li>
        <li>
          Baja hasta <strong>Eliminar cuenta</strong> y confirma.
        </li>
      </ol>

      <h2 id="sin-la-app" className={styles.anchor}>
        Sin la app
      </h2>
      <p>
        Escribe el correo con el que entras a Cerquita. Te enviamos un código para comprobar que la
        cuenta es tuya y luego confirmas la eliminación.
      </p>
      <DeleteAccountForm />
      <p className={styles.formHelp}>
        ¿Entras con Google? Usa el mismo correo de Google: el código llega a esa bandeja.{' '}
        {supportEmail ? (
          <>
            Si no puedes recibir el código, escríbenos a{' '}
            <a href={`mailto:${supportEmail}?subject=Eliminar%20mi%20cuenta`}>{supportEmail}</a>{' '}
            desde el correo de tu cuenta y la eliminamos en un plazo máximo de 10 días hábiles.
          </>
        ) : (
          <>
            Si no puedes recibir el código, escríbenos desde la app en Ayuda y soporte y la
            eliminamos en un plazo máximo de 10 días hábiles.
          </>
        )}
      </p>

      <h2>Antes de eliminarla</h2>
      <ul>
        <li>
          Si tienes un servicio en curso (aceptado, en camino o en tu domicilio), termínalo o
          cancélalo primero.
        </li>
        <li>Si eres profesional y tienes comisiones pendientes, la deuda no se borra.</li>
      </ul>

      <h2>Qué borramos</h2>
      <ul>
        <li>Tu nombre, foto de perfil, correo, celular y el acceso con Google.</li>
        <li>
          DNI, selfie, antecedentes y demás documentos de verificación, y tus contactos de
          confianza.
        </li>
        <li>Tus mensajes del chat, los comentarios de tus calificaciones y tu última ubicación.</li>
        <li>Las direcciones y fotos de tus pedidos.</li>
        <li>Tus pedidos y ofertas que aún no tenían profesional se cancelan.</li>
      </ul>

      <h2>Qué conservamos y por cuánto tiempo</h2>
      <ul>
        <li>
          Sin tu nombre ni tus datos de contacto: el historial de pedidos y las calificaciones (sin
          comentarios), para las estadísticas y la reputación de la otra parte.
        </li>
        <li>
          Si eras profesional: el libro de comisiones y las constancias de pago, durante el plazo
          que exigen las normas tributarias y contables.
        </li>
        <li>
          El registro de quién del equipo abrió tus documentos, como prueba de que se protegieron.
        </li>
      </ul>
      <p>
        Más detalle en la <a href="/privacidad">política de privacidad</a>.
      </p>
    </LegalPage>
  );
}
