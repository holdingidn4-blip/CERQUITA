import type { Metadata } from 'next';

import { LegalPage } from '../legal-page';

export const metadata: Metadata = {
  title: 'Términos y condiciones · Cerquita',
  description:
    'Condiciones de uso de Cerquita, la plataforma que conecta clientes con profesionales del hogar verificados en Huancayo.',
  robots: { index: true, follow: true },
};

/** Términos del piloto. Base: docs/legal/terminos-borrador.md. Requiere revisión de un abogado. */
export default function Terminos() {
  return (
    <LegalPage
      title="Términos y condiciones"
      version="Versión del piloto en Huancayo, vigente desde el 29 de noviembre de 2026. Está en revisión legal y puede cambiar antes del lanzamiento público; te avisaremos en la app."
    >
      <h2>1. Qué es Cerquita</h2>
      <p>
        Cerquita es una <strong>plataforma de intermediación tecnológica</strong>. Pone en contacto
        a personas que necesitan un servicio del hogar (clientes) con profesionales independientes
        verificados (profesionales). Cerquita <strong>no presta</strong> los servicios, no es
        empleador de los profesionales ni actúa como contratista.
      </p>

      <h2>2. Tu cuenta</h2>
      <p>
        Ingresas con tu número de celular de Perú y un código por SMS. Debes ser mayor de edad para
        registrarte como profesional. Eres responsable de lo que se haga desde tu cuenta; si pierdes
        tu celular, avísanos desde la app para bloquearla. Puedes eliminar tu cuenta en Ajustes
        cuando no tengas un servicio en curso.
      </p>

      <h2>3. Responsabilidad de los profesionales</h2>
      <p>
        Cada profesional es el <strong>único responsable civil</strong> por la calidad, la seguridad
        y el resultado de su trabajo, por los materiales que use y por los daños que cause al
        cliente o a terceros durante el servicio. El profesional declara contar con la capacidad y
        los permisos necesarios para su oficio (por ejemplo, licencia de conducir vigente para
        choferes).
      </p>

      <h2>4. Verificación</h2>
      <p>
        Cerquita verifica cada oficio por separado antes de habilitarlo: identidad (DNI y selfie),
        resultado de antecedentes y pruebas del trabajo, revisados por una persona. Los trabajos de
        riesgo (por ejemplo, instalación de gas o tableros eléctricos) se aprueban uno por uno. La
        verificación reduce riesgos, pero no garantiza el resultado de cada trabajo.
      </p>
      <p>
        Si el servicio <strong>se contrata, se coordina y se confirma dentro de la app</strong>,
        ante un reclamo formal Cerquita pondrá a disposición del cliente afectado y de las
        autoridades competentes los datos de identidad verificados del profesional, con registro de
        cada acceso.
      </p>

      <h2>5. Pedidos, precios y cotizaciones</h2>
      <p>
        El cliente publica su pedido con el precio que ofrece, dentro del tarifario de la ciudad.
        Los profesionales cotizan con un desglose (visita, mano de obra, materiales y movilidad). Al
        aceptar una cotización, se guardan el monto, el desglose, la fecha y la versión aceptada. Si
        en el domicilio el trabajo resulta distinto, el profesional propone un precio nuevo que el
        cliente puede aceptar o rechazar.
      </p>

      <h2>6. Pagos y comisión</h2>
      <p>
        El cliente paga al profesional directamente (efectivo, Yape o Plin). Cerquita no recibe ese
        pago ni pide adelantos. Cerquita cobra al profesional una{' '}
        <strong>comisión solo sobre la mano de obra</strong>; los materiales no pagan comisión y se
        sustentan con boleta. Si el profesional acumula una deuda de comisión mayor al límite
        vigente, sus nuevas ofertas se pausan hasta que pague.
      </p>

      <h2>7. Cancelaciones y llegadas</h2>
      <p>
        Si el cliente cancela después de que el profesional llegó, debe pagarle la tarifa de visita
        o de diagnóstico; la visita de diagnóstico se descuenta de la mano de obra si el trabajo se
        realiza. Si el profesional no llega a la hora acordada, pasada la tolerancia el cliente
        puede elegir a otro sin costo y recibe un cupón que asume Cerquita, según las condiciones
        que muestra la app.
      </p>

      <h2>8. Comunicación y acuerdos fuera de la app</h2>
      <p>
        Toda la comunicación entre cliente y profesional se hace por el chat de Cerquita. No se
        comparten teléfonos ni correos y los mensajes con datos de contacto se bloquean. Si el pago
        o el acuerdo se hace fuera de la app, Cerquita no podrá intervenir en un reclamo.
      </p>

      <h2>9. Calificaciones, reportes y restricciones</h2>
      <p>
        Cliente y profesional se califican después de un servicio confirmado. Puedes reportar o
        bloquear a otra persona con la que tuviste un pedido. Para proteger a todos, Cerquita puede
        suspender cuentas por fraude, por acuerdos fuera de la app o por faltas graves; la persona
        ve el motivo y el plazo en la app y puede apelar una vez.
      </p>

      <h2>10. Seguridad y antifraude</h2>
      <p>
        Cerquita: (a) muestra a los profesionales un aviso de precaución en direcciones con
        antecedentes; (b) bloquea en el chat los datos de contacto; (c) usa la última ubicación del
        profesional mientras está en línea, sin historial, para detectar acuerdos fuera de la app
        tras una cancelación. Dos sospechas en 7 días suspenden la cuenta hasta su revisión. Durante
        un servicio puedes usar el botón SOS, que avisa a soporte y a tus contactos de confianza.
      </p>

      <h2>11. Puntos Cerquita</h2>
      <p>
        Los clientes ganan puntos por trabajos confirmados en la app y pueden usarlos como descuento
        de hasta el 20 % de la mano de obra. Los profesionales suman puntos por trabajos y
        capacitaciones, que suben su nivel. Los puntos no se compran, no son dinero y no se
        transfieren. El canje de premios estará disponible próximamente.
      </p>

      <h2>12. Videos y fotos</h2>
      <p>
        Los videos del diagnóstico exprés se guardan como máximo <strong>48 horas</strong> y luego
        se borran. Las fotos de un trabajo solo se muestran en el portafolio del profesional si el
        cliente lo permite, y ese permiso se puede retirar.
      </p>

      <h2>13. Cambios y ley aplicable</h2>
      <p>
        Podemos actualizar estos términos; te avisaremos en la app antes de que rijan los cambios.
        Se aplican las leyes de la República del Perú, incluido el Código de Protección y Defensa
        del Consumidor (Ley 29571). Para dudas o reclamos, escríbenos desde la app en Ajustes →
        Ayuda y soporte.
      </p>
    </LegalPage>
  );
}
