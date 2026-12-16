# Google Play: todo listo para pegar (F8)

**Punto de parada:** publicar (incluso en prueba cerrada) lo haces tú desde Play Console. Este documento deja cada texto y respuesta listos. Requiere la cuenta de desarrollador (USD 25, pago único, la crea el dueño).

## 0. Datos de la app
| Campo | Valor |
| --- | --- |
| Paquete | `pe.cerquita.app` |
| Nombre | Cerquita |
| Categoría | Casa y hogar (House & Home) |
| Precio | Gratis, sin anuncios, sin compras dentro de la app |
| Sitio web | https://cerquita-nine.vercel.app/inicio |
| Política de privacidad | https://cerquita-nine.vercel.app/privacidad |
| Términos | https://cerquita-nine.vercel.app/terminos |
| Eliminar la cuenta (web) | https://cerquita-nine.vercel.app/eliminar-cuenta |
| Correo de contacto | el del negocio (lo pones tú; Play lo muestra en la ficha) |
| AAB | EAS perfil `production` (firma en EAS; Play App Signing la reemplaza al subir) |

## 1. Ficha de la tienda (es-419 / es-PE)
**Nombre (máx. 30):** `Cerquita: servicios del hogar`

**Descripción breve (máx. 80):** `Gasfiteros, electricistas y más, verificados. Tú pones el precio y comparas.`

**Descripción completa (máx. 4000):**
```
Cerquita te conecta con profesionales del hogar verificados en Huancayo. Tú pones el precio, comparas ofertas y pagas directo al terminar.

¿NECESITAS UN SERVICIO?
• Elige el oficio y el trabajo: gasfitería, electricidad, técnico del hogar, carpintería, pintura, albañilería, limpieza, cuidado de personas y chofer.
• Describe el problema con una foto y pon tu precio dentro del tarifario de la ciudad.
• Recibe cotizaciones con desglose: visita, mano de obra, materiales y movilidad.
• Compara calificación, nivel y hora de llegada, y acepta con un botón.
• Sigue la llegada en el mapa y recibe un código de seguridad.
• Confirma con fotos de antes y después y paga directo al profesional: efectivo, Yape o Plin.

CONFIANZA EN CADA VISITA
• Profesionales verificados por oficio: DNI y selfie, antecedentes y pruebas de su trabajo, revisados por una persona.
• Los trabajos de riesgo (gas, tableros, termas) se aprueban uno por uno.
• Tu número queda privado: todo se conversa por el chat de la app.
• La dirección exacta solo la ve el profesional que aceptaste.
• Botón SOS durante el servicio y primer trabajo supervisado.

¿ERES PROFESIONAL?
• Recibe pedidos cerca de ti y cobra directo al cliente.
• Comisión de 10 % solo sobre la mano de obra. Los materiales no pagan.
• Sube de nivel con buenas calificaciones y capacitaciones gratuitas.
• Registro guiado en 6 pasos desde tu celular.

Cerquita es una plataforma intermediaria: conecta clientes con profesionales independientes. Piloto en Huancayo.
```

**Gráficos** (generados en `docs/capturas/play/`, revísalos antes de subir; rehechos el 16-12 con la marca nueva y el ingreso por correo):
- Ícono 512×512: `icono-512.png` (mismo dibujo que el ícono de la app). Ícono y gráfico destacado: `node scripts/brand-assets.mjs`.
- Gráfico destacado 1024×500: `destacado-1024x500.png`.
- Capturas de teléfono 1080×1920 (8, sin transparencia): `captura-1.png` ingreso · `2` nuevo pedido con catálogo · `3` ofertas · `4` profesional en camino con código · `5` chat · `6` inicio del profesional · `7` cotizar · `8` perfil del profesional. Salen del e2e con datos de ejemplo (`CAPTURE_DIR=docs/capturas/play pnpm e2e`, base recién reseteada); cuando tengamos el teléfono las reemplazamos por capturas del APK real.

## 2. Contenido de la app (Play Console → Política → Contenido de la app)
- **Anuncios:** No contiene anuncios.
- **Acceso a la app:** "Todas o algunas funciones están restringidas" → instrucciones (en inglés): *Tap "Crear cuenta", choose "Necesito un servicio" (customer) or "Ofrezco mis servicios" (professional), type any email you can read and enter the 6-digit code we send (or use "Continuar con Google"). Professional features unlock after our team approves the profile; we pre-approved the reviewer account below.* Crea tú una cuenta de revisor con un correo del negocio, apruébala como profesional en el panel y pon ese correo en Play Console. **No escribas correos ni códigos en este repositorio.**
  - **Riesgo (decisión del dueño):** el ingreso es solo con código al correo, y el revisor de Google no puede leer la bandeja del correo del negocio. La parte de cliente la puede probar con su propio correo; la de profesional, no. Opciones: (a) un correo de revisión al que el revisor pueda entrar (por ejemplo, una cuenta de Gmail solo para esto, con la contraseña en Play Console); (b) un acceso de revisión con contraseña en la app (requiere cambio de código y tu aprobación). Recomiendo (a): no cambia la app.
- **Público objetivo:** solo **18 años o más**. No está dirigida a niños.
- **Clasificación de contenido (IARC):** categoría *Utilidades, productividad, comunicación u otros*. Violencia, sexo, lenguaje, drogas y apuestas: **No**. ¿Los usuarios pueden interactuar o intercambiar contenido? **Sí** (chat entre cliente y profesional, filtrado). ¿Comparte la ubicación del usuario con otros usuarios? **Sí** (la del profesional con su cliente durante el servicio). ¿Compras digitales? **No**.
- **App de noticias / salud / préstamos / gobierno:** No.
- **Funciones financieras:** No (los pagos son directos entre personas, fuera de la app).

## 3. Seguridad de los datos (Data safety)
- ¿Recopila o comparte datos? **Sí.** ¿Cifrados en tránsito? **Sí** (HTTPS). ¿El usuario puede pedir que se borren? **Sí**: Ajustes → Eliminar cuenta (se conserva el libro de comisiones por obligación legal).
- **Enlace para eliminar la cuenta** (obligatorio si la app permite crear cuentas): `https://cerquita-nine.vercel.app/eliminar-cuenta`. Sin instalar la app: código al correo y confirmación; dice qué se borra y qué se conserva. Pon el correo del negocio en Vercel (`NEXT_PUBLIC_SUPPORT_EMAIL`) para quien no pueda recibir el código.
- **Compartidos con terceros:** No (solo proveedores que procesan por nosotros y lo que el usuario decide mostrar a la otra parte del servicio).

| Tipo de dato (Play) | Recopilado | Obligatorio | Para qué |
| --- | --- | --- | --- |
| Ubicación aproximada y precisa | Sí (también en segundo plano, solo profesionales) | Profesionales: sí · Clientes: sí al pedir | Funcionalidad, prevención de fraude y seguridad |
| Nombre | Sí | Sí | Funcionalidad, gestión de la cuenta |
| Dirección de correo | Sí | Sí | Gestión de la cuenta (ingreso con código o Google), comunicaciones del servicio |
| Número de teléfono | Sí | Opcional (contactos de confianza para SOS) | Seguridad |
| Dirección | Sí | Clientes: sí | Funcionalidad |
| Otra información personal (DNI, fecha de nacimiento) | Sí | Profesionales: sí | Prevención de fraude, seguridad, cumplimiento |
| Fotos | Sí | Profesionales: sí · Clientes: opcional | Funcionalidad, prevención de fraude |
| Videos (con audio) | Sí | Profesionales: sí (video de verificación) · Clientes: opcional | Funcionalidad, prevención de fraude |
| Otros mensajes en la app (chat) | Sí | Opcional | Funcionalidad, seguridad (filtro de contacto) |
| Otro contenido generado (descripciones, calificaciones) | Sí | Opcional | Funcionalidad |
| Otra info financiera (constancias de pago de comisión) | Sí | Profesionales con deuda | Funcionalidad, cumplimiento |
| ID del dispositivo (hash) | Sí | Sí | Prevención de fraude, seguridad |
| Registros de fallas y diagnóstico | Sí, cuando se active Sentry | No | Análisis de la app |

## 4. Permisos sensibles (declaraciones)
**Ubicación en segundo plano (`ACCESS_BACKGROUND_LOCATION`).** Play Console → Contenido de la app → *Permisos de ubicación*. Texto sugerido (en inglés, como lo revisa Google):
```
Cerquita is a home-services marketplace. Service professionals who are "online" share their last location with our server, even when the app is closed, so that nearby customer requests can be dispatched to them by distance and so we can detect off-platform fraud after a cancellation (only the last position is kept, no history). During an accepted job, from "Go to the address" until "Finished", the customer sees the professional's location to follow the arrival. Before requesting the permission, the app shows a prominent in-app disclosure explaining this, and the professional can decline. Customers do not use background location.
```
**Video (obligatorio, enlace de YouTube no listado, 30–60 s):** grabar en el teléfono: Inicio del pro → tocar *En línea* → aparece la pantalla "Cerquita usa tu ubicación" → *Continuar* → permiso del sistema "Permitir todo el tiempo" → el pro aparece en línea y recibe un pedido. Lo grabamos cuando tengamos el teléfono conectado (sección 6).

**Servicio en primer plano (`FOREGROUND_SERVICE_LOCATION`, Android 14+).** Contenido de la app → *Permisos de servicio en primer plano* → tipo **Ubicación** → mismo texto y mismo video. La notificación visible dice "Estás en línea en Cerquita" o "Cerquita está compartiendo tu ubicación".

**Cámara y micrófono:** no requieren declaración (el permiso se explica en la app antes de pedirlo).

**Fotos y videos:** no aplica: la app usa el selector de fotos del sistema y los permisos de almacenamiento solo existen hasta Android 12.

**Mostrar sobre otras apps (`SYSTEM_ALERT_WINDOW`):** la plantilla de Expo lo agrega y la app no lo usa; está bloqueado en `app.json` (`blockedPermissions`). Permisos finales del AAB (revisado con `expo prebuild` el 16-12, `targetSdk` 36): ubicación aproximada, precisa y en segundo plano, servicio en primer plano de ubicación, cámara, micrófono, notificaciones, internet, vibración, arranque del teléfono (recordatorios) y almacenamiento solo hasta Android 12. El respaldo automático de Android está apagado (`allowBackup: false`): la sesión no se copia a la nube ni se restaura en otro teléfono.

## 5. Prueba cerrada (obligatoria con cuenta personal nueva)
1. Play Console → Pruebas → **Prueba cerrada** → crear pista → subir el AAB (o `eas submit --profile production`, ver `docs/produccion.md`).
2. Lista de testers: un grupo de Google con **al menos 12 correos** (Gmail) de personas que usarán la app.
3. Enviar a revisión. Cuando se apruebe, comparte el enlace de inscripción con los 12.
4. Deben quedar **14 días seguidos** inscritos. Recién entonces Play habilita pedir acceso a **Producción**.
5. **Punto de parada:** ninguna publicación (cerrada o producción) sin tu confirmación.

## 6. Pendiente antes de subir
- [ ] Cuenta de Play Console (dueño, USD 25).
- [ ] SMTP propio y plantillas con el código (dueño, `docs/servicios-externos.md` §6).
- [ ] Cuenta de revisor con correo del negocio, aprobada como profesional (dueño).
- [ ] Video del permiso de ubicación (cuando el teléfono esté conectado).
- [ ] AAB nuevo con las últimas correcciones (lo compilo yo con EAS).
- [x] Página para eliminar la cuenta sin la app (`/eliminar-cuenta`); falta publicarla (merge a `main`) y cargar `NEXT_PUBLIC_SUPPORT_EMAIL` en Vercel (dueño).
- [ ] Revisión legal de términos y privacidad (abogado).
