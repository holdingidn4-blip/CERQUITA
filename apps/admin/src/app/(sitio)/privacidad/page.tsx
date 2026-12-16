import type { Metadata } from 'next';

import styles from '../sitio.module.css';
import { LegalPage } from '../legal-page';

export const metadata: Metadata = {
  title: 'Política de privacidad · Cerquita',
  description:
    'Qué datos personales trata Cerquita, para qué, cuánto tiempo los guarda, con quién los comparte y cómo ejerces tus derechos (Ley 29733).',
  robots: { index: true, follow: true },
};

/** Política de privacidad del piloto (Ley 29733 y su reglamento). Requiere revisión de un abogado. */
export default function Privacidad() {
  return (
    <LegalPage
      title="Política de privacidad"
      version="Versión del piloto en Huancayo, vigente desde el 5 de diciembre de 2026. Está en revisión legal y puede cambiar antes del lanzamiento público; te avisaremos en la app."
    >
      <p>
        Esta política explica qué datos personales trata Cerquita cuando usas la app o este sitio,
        para qué, cuánto tiempo los guarda y cómo ejerces tus derechos según la Ley de Protección de
        Datos Personales (Ley 29733) y su reglamento.
      </p>

      <h2>1. Quién es responsable</h2>
      <p>
        El responsable del tratamiento es Cerquita, con domicilio en Huancayo, Perú. El número de
        RUC y el registro del banco de datos ante la Autoridad Nacional de Protección de Datos
        Personales se publicarán en la versión definitiva de esta política. Puedes escribirnos desde
        la app en Ajustes → Ayuda y soporte.
      </p>

      <h2>2. Qué datos tratamos</h2>
      <ul>
        <li>
          <strong>Todas las personas:</strong> correo electrónico (para ingresar con un código o con
          tu cuenta de Google; de Google solo recibimos tu correo y tu nombre), nombre, foto de
          perfil si la subes, calificaciones, reportes, mensajes del chat y tickets de soporte.
        </li>
        <li>
          <strong>Clientes:</strong> pedidos (oficio, descripción, fotos, video opcional, precio),
          dirección del servicio y su zona aproximada, y puntos.
        </li>
        <li>
          <strong>Profesionales:</strong> número y fecha de nacimiento del DNI, fotos del DNI y una
          selfie, el resultado de antecedentes (apto, con restricción o no apto), fotos y
          certificados de su trabajo, referencias, un video de verificación, oficios y trabajos,
          cotizaciones, comisiones y constancias de pago.
        </li>
        <li>
          <strong>Ubicación:</strong> ver el punto 4.
        </li>
        <li>
          <strong>Dispositivo:</strong> el token para enviarte notificaciones y una huella cifrada
          (hash) del identificador del teléfono, que se usa solo para hacer cumplir restricciones
          por fraude. Nunca guardamos el identificador en claro.
        </li>
        <li>
          <strong>Contactos de confianza:</strong> los que tú agregas para el botón SOS.
        </li>
      </ul>

      <h2>3. Para qué los usamos</h2>
      <ul>
        <li>Crear tu cuenta y dejarte ingresar.</li>
        <li>
          Verificar a los profesionales por oficio y decidir, con una persona, si se aprueban.
        </li>
        <li>
          Repartir los pedidos a profesionales cercanos, mostrar cotizaciones y coordinar el
          servicio.
        </li>
        <li>Calcular la comisión del profesional y registrar sus pagos.</li>
        <li>
          Proteger a clientes y profesionales: chat con filtro de datos de contacto, antifraude,
          supervisión del primer trabajo, reportes, reclamos y el botón SOS.
        </li>
        <li>Enviarte avisos del servicio (notificaciones) y responder tus consultas.</li>
        <li>Cumplir obligaciones legales y atender pedidos de autoridades competentes.</li>
      </ul>
      <p>No vendemos tus datos ni los usamos para publicidad de terceros.</p>

      <h2>4. Ubicación</h2>
      <ul>
        <li>
          <strong>Clientes:</strong> usamos tu ubicación al publicar un pedido para buscar
          profesionales cerca. El profesional solo ve una zona aproximada hasta que aceptas su
          oferta; la dirección exacta solo la ve quien aceptaste.
        </li>
        <li>
          <strong>Profesionales en línea:</strong> mientras estás en línea, incluso con la app en
          segundo plano, el servidor recibe tu última posición (cada 2 minutos o 100 metros) para
          repartir pedidos por cercanía y detectar acuerdos fuera de la app. Solo se guarda la
          última posición, sin historial. Al desconectarte se deja de enviar.
        </li>
        <li>
          <strong>Durante un servicio:</strong> desde que tocas “Ir al domicilio” hasta que el
          servicio termina o se cancela, tu cliente ve tu posición para seguir tu llegada. Ese
          recorrido se borra a los 30 días.
        </li>
        <li>
          <strong>Botón SOS:</strong> si lo activas, enviamos tu ubicación a soporte y a tus
          contactos de confianza mientras dure la alerta.
        </li>
      </ul>
      <p>
        Puedes retirar el permiso de ubicación en los ajustes de tu teléfono; sin él no podrás
        recibir pedidos como profesional.
      </p>

      <h2>5. Con quién los compartimos</h2>
      <ul>
        <li>
          <strong>La otra parte del servicio:</strong> el cliente ve el nombre corto, la foto, el
          nivel y la calificación del profesional; el profesional ve el nombre corto del cliente y
          la dirección solo después de que lo aceptan. El teléfono nunca se comparte.
        </li>
        <li>
          <strong>Equipo de Cerquita:</strong> revisores y soporte ven lo necesario para su tarea.
          Cada vez que alguien abre un DNI, una selfie o antecedentes, queda registrado.
        </li>
        <li>
          <strong>Autoridades y reclamos:</strong> ante un reclamo formal por un servicio contratado
          en la app, ponemos los datos de identidad verificados del profesional a disposición del
          cliente afectado y de las autoridades competentes.
        </li>
        <li>
          <strong>Proveedores que nos prestan servicios</strong> (solo para operar la app):
          almacenamiento y base de datos (Supabase), alojamiento del sitio (Vercel), envío de
          notificaciones (Expo y Google Firebase), envío de correos con el código de ingreso,
          ingreso con Google (si lo eliges) y mapas (Google Maps).
        </li>
      </ul>

      <h2>6. Transferencia internacional</h2>
      <p>
        Algunos de esos proveedores guardan o procesan datos fuera del Perú: la base de datos está
        en Brasil (São Paulo) y los servicios de Vercel, Expo, Twilio y Google pueden operar desde
        Estados Unidos. Solo les enviamos lo necesario para cada servicio.
      </p>

      <h2>7. Cuánto tiempo los guardamos</h2>
      <ul>
        <li>Videos del diagnóstico exprés: 48 horas.</li>
        <li>Recorrido del profesional durante un servicio: 30 días.</li>
        <li>
          Certificado de antecedentes: se borra al decidir la verificación; solo queda el resultado,
          que sirve 365 días.
        </li>
        <li>
          Si eliminas tu cuenta, la anonimizamos y borramos tus documentos. Conservamos el libro de
          comisiones del profesional porque la ley nos obliga.
        </li>
        <li>
          El resto, mientras tengas una cuenta activa y luego el tiempo que exijan las normas
          aplicables.
        </li>
      </ul>

      <h2>8. Cómo los protegemos</h2>
      <p>
        Los documentos de identidad se guardan en almacenamiento privado y solo se abren con enlaces
        temporales. La base de datos aplica reglas de acceso en cada tabla y cada acceso a
        documentos sensibles queda registrado. Las conversaciones pasan por la app y nunca exponen
        tu número.
      </p>

      <h2 id="tus-derechos" className={styles.anchor}>
        9. Tus derechos
      </h2>
      <p>
        Puedes pedir <strong>acceso</strong> a tus datos, su <strong>rectificación</strong>,{' '}
        <strong>cancelación</strong> u <strong>oposición</strong> a su tratamiento (derechos ARCO),
        y retirar tu consentimiento. Escríbenos desde la app en Ajustes → Ayuda y soporte; te
        respondemos en los plazos de ley. También puedes eliminar tu cuenta en Ajustes o, sin la
        app, en <a href="/eliminar-cuenta">cerquita-nine.vercel.app/eliminar-cuenta</a>. Si no estás
        conforme con la respuesta, puedes acudir a la Autoridad Nacional de Protección de Datos
        Personales del Ministerio de Justicia y Derechos Humanos.
      </p>

      <h2>10. Menores de edad</h2>
      <p>
        Para registrarte como profesional debes ser mayor de 18 años. La app no está dirigida a
        menores de edad.
      </p>

      <h2>11. Cambios</h2>
      <p>
        Si cambiamos esta política te avisaremos en la app antes de que rija. La fecha de vigencia
        está al inicio de esta página.
      </p>
    </LegalPage>
  );
}
