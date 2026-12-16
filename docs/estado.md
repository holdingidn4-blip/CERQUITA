# Cerquita · Estado

Actualizado: 2026-12-16. Se **reescribe** en cada fase (máx. 100 líneas, sin historial; el historial está en git y `docs/progreso.md`).

## Plan de lanzamiento (F1–F8) y correcciones de la prueba en teléfono
- **Fase actual:** mejoras continuas para publicar en Google Play (pedido del 15/12), en la rama `claude/launch-readiness-1797379023`. **Sin merge a `main`, sin despliegue y sin publicar** hasta que el dueño lo apruebe. Paradas: pagos, cuentas del dueño, publicar, operaciones destructivas en producción. El APK `bf68eadc` (05/12) sigue sin probarse en un teléfono.
- **Tanda 1 (en la rama):** página pública `/eliminar-cuenta` (Play exige borrar la cuenta sin instalar la app; código al correo, misma `delete_my_account`, no revela si un correo tiene cuenta; opcional `NEXT_PUBLIC_SUPPORT_EMAIL`) y pantalla "Algo salió mal" con Reintentar/Reiniciar en vez de cerrar la app.
- **Tanda 2 (en la rama):** gráficos de Play rehechos (ícono 512, destacado 1024×500 con `scripts/brand-assets.mjs`, 8 capturas 1080×1920 que salen del e2e con `CAPTURE_DIR`); `SYSTEM_ALERT_WINDOW` bloqueado (permisos en `docs/google-play.md` §4, `targetSdk` 36); accesibilidad: TalkBack anuncia lo marcado (`aria-checked` en 21 controles), toques de 48 px (`BackLink`), auditoría axe en 22 pantallas en claro y oscuro.
- **Tanda 3 (en la rama):**
  - Android de borde a borde (obligatorio con `targetSdk` 36): la ventana ya no se achica con el teclado ni deja sitio a la barra del sistema. Un `KeyboardAvoidingView` en la raíz (solo Android) deja los campos sobre el teclado en todas las pantallas; las pestañas suman el margen inferior del sistema (antes un alto fijo lo anulaba y con 3 botones quedaban tapadas) y se esconden con el teclado; ficha de persona y cuestionario respetan el margen. Pasos nuevos en `docs/prueba-telefonos.md` (6b, 6c, 9).
  - Respaldo automático de Android apagado (`allowBackup: false`: la sesión no se copia a la nube). Dependencias al día dentro del SDK 58 según `expo-doctor` (expo 58.1, RN 0.88.2, 23 paquetes) y sin el `expo-constants` duplicado.
- **Siguiente paso exacto:** el dueño revisa y aprueba el merge del PR https://github.com/holdingidn4-blip/CERQUITA/pull/1 (publica el panel en Vercel); luego AAB nuevo, prueba en teléfono (`docs/prueba-telefonos.md`) y video del permiso de ubicación.

## Implementado
- Monorepo pnpm: app Expo (`apps/mobile`), panel Next.js (`apps/admin`), lógica compartida (`packages/shared`), Supabase (36 migraciones).
- Ingreso en la app por código al correo o Google (Crear cuenta / Iniciar sesión), modo Cliente/Profesional, hook (correo válido o +51 9XXXXXXXX), roles de soporte; panel por SMS del personal.
- Registro del pro y verificación por oficio (9 oficios, 4 categorías, requisitos por categoría, cola y revisión en el panel).
- Pedidos: tarifario sin regateo, fotos, video (15 s, 48 h), visita de diagnóstico S/ 20, programación y recordatorio 60 min antes.
- Matching en el servidor (oficio aprobado, en línea, radio, sin pausa/bloqueo); lista negra de direcciones.
- Cotización con hora de llegada, código de 4 dígitos, ubicación en vivo, reevaluación con materiales y boleta, cierre y confirmación.
- Profesional que no llega: tolerancia 15 min, cambio de profesional, faltas (3 en 30 días pausan sus ofertas).
- Comisión 10 % solo sobre mano de obra; libro inmutable; pausa por deuda (S/ 30, 3 días); pago con constancia y aprobación.
- Chat interno con filtro; puntos, ranking, reclamos, reportar/bloquear, tickets, SOS, antifraude GPS (también en segundo plano), eliminar cuenta.
- Panel: verificación, constancias, SOS, sospechas, soporte, reportes, reclamos, lista negra, tarifario, parámetros, fichas, búsqueda, **Métricas** y **Sistema** (cron, cola y llamadas). Sitio público: `/inicio`, `/terminos`, `/privacidad` y `/eliminar-cuenta` (borrar la cuenta sin la app, exigido por Google Play).
- **Registro del profesional (F2):** asistente de 6 pasos con autoguardado y ayuda en cada paso, ejemplos de foto buena y mala, DNI con mayor de 18, especialidades, requisitos por riesgo, video de 1–3 min grabado en la app, antecedentes solo como resultado por oficio, pantalla final con estado por oficio; panel con cola por riesgo y antigüedad, alerta a las 24 h, resultado de antecedentes e historial con responsable.
- **Cotización y cierre (F3):** oferta con visita, mano de obra, materiales y movilidad (el servidor suma y valida el tarifario solo en mano de obra); términos fijos con "plataforma intermediaria"; un botón "Acepto" que guarda monto, desglose, fecha, hora y versión (`quote_acceptances`); cada cambio de precio = cotización nueva aceptada; fotos de antes y después obligatorias para "Terminado"; confirmación del cliente con la versión aceptada; comprobante PDF para WhatsApp; portafolio solo con permiso del cliente (revocable); cupón por falta que asume Cerquita con tope mensual; el pro apela la falta y soporte decide en el panel.
- **Reputación y capacitaciones (F4):** calificación visible desde 3; niveles Nuevo, Verificado, De confianza y Destacado (trabajos + puntos, cero quejas confirmadas) con prioridad en las ofertas; lista negra de personas con motivo, plazo, DNI y dispositivo (solo hash) y apelación decidida por una persona; primer trabajo supervisado y muestreo en oficios de riesgo con checklist; capacitaciones con código o QR de un solo uso, cuestionario sin respuestas visibles, certificado PDF y puntos inmutables; canje de premios "próximamente".
- **Diseño (F5):** paleta neutra con acentos vivos (verde en claro, menta neón en oscuro), modo claro y oscuro según el sistema en app, panel y landing; textos ≥ 14 px, botones ≥ 48 px, microanimación corta que respeta "reducir movimiento"; landing pública `/inicio` (mobile first) con llamadas para cliente y profesional, confianza y capacitaciones.
- **Correcciones (secciones 1–5):** video con permisos uno tras otro, botón a Ajustes y respaldo desde galería; ingreso nuevo (degradado, radar, interruptor Cliente/Profesional, celular con formato, OTP de 6 casillas); app del pro con barra inferior, tarjeta de nivel y pasos de verificación; catálogo de trabajos con riesgo por trabajo; landing nueva, términos y privacidad publicados, menú del panel por áreas.
- **Marca y áreas:** ícono y splash nuevos; Cliente (verde), Profesional (ámbar) y Administración (violeta) con barra inferior propia; vibración al tocar y esqueletos de carga; pantalla de error con Reintentar.
- **Área de administración en la app:** tablero, personas con ficha y CRM (notas, llamadas, seguimientos), bandeja de SOS, consultas y verificación; separada de las áreas de cliente y profesional.
- **Seguridad (F1):** panel sin `service_role`; `anon` no ejecuta funciones; 59 RPC con validación interna; teléfono entre partes retirado; políticas por acción e índices en todas las claves foráneas.

## Desplegado (producción del piloto)
- **Backend:** Supabase `cerquita` (`dknxuxrylnncbdzjqagh`, São Paulo, plan gratis). 36 migraciones aplicadas y verificadas (mismas huellas que en local), seed de Huancayo, 46 tablas, todas con RLS, 6 tareas cron.
- **Auth:** correo con el servicio de prueba de Supabase (solo envía al equipo) hasta que el dueño cargue SMTP; Google apagado; Phone con Twilio trial para el panel.
- **Notificaciones:** Edge Function `send-push` (secreto en Vault) y cron cada minuto; el código de FCM está listo y se activa con `google-services.json` + la llave FCM V1 en EAS (pasos en `docs/servicios-externos.md`).
- **APK:** EAS perfil `pilot`, build `bf68eadc` (versionCode 13, commit `1da7aa7`, llave privada de EAS; enlace en `docs/produccion.md`): correo/Google, área admin con CRM, marca y colores por área. Contenido del APK no verificado aquí (el host de artefactos está bloqueado): falta instalarlo en un teléfono. Quien tenga un APK de CI (llave de depuración) debe desinstalarlo antes.
- **Panel:** https://cerquita-nine.vercel.app (Vercel, rama `main`). Sin sesión → `/login`. Públicas: `/inicio`, `/terminos`, `/privacidad`.
- **AAB:** EAS `@holdingidn/cerquita`, perfil `production`, build `fca6e2af` (versionCode 10), llave en EAS.

## Pruebas (última corrida)
- Local (2026-12-16, tandas 1–3, base reseteada): e2e **220 pasos**, pgTAP **735** (23 suites; con datos del e2e encima fallan 21 por datos repetidos, no por código), unitarias 255, formato + lint + tipos en verde, bundle de Android compila con las dependencias nuevas; auditoría axe en 22 pantallas en claro y oscuro: 0 fallas que apliquen a Android. Barra de pestañas con margen de 48 px simulado: queda sobre la barra del sistema. **No verificado (solo en teléfono):** teclado sobre los campos, navegación de 3 botones, interruptor "En línea"; `expo-doctor` sin red a Expo no revisó el esquema del config.
- Local (2026-12-05, base reseteada, "Confirm email" activo como en producción): pgTAP 735 (23 suites, incluye `crm` 25), e2e 217 pasos (ingreso por correo, Mis pedidos y Cuenta del cliente, área de administración: tablero, responder consulta, buscar persona, seguimiento y hecho, pro redirigido), unitarias 255; capturas de las 3 áreas en claro y oscuro revisadas; formato + lint + tipos en verde. Anterior (11-29): revisión de 78 pantallas claro/oscuro con 0 observaciones, Lighthouse móvil `/inicio` 97/100/100/100, `/terminos` 99/100/100/100, `/privacidad` 97/100/100/100, formato + lint + tipos. Todo en verde.
- Producción: `20261205081949` (CRM) verificada (6 funciones solo `authenticated`, RLS en `crm_notes`); `20261205074947` verificada (correo aceptado, celular extranjero rechazado, borrar cuenta quita la identidad de Google); catálogo `20261125010403` verificado (huellas iguales, `anon` 0 funciones, 0 tablas sin RLS); F1 revertido: borrar cuenta → documentos 0 y perfil anonimizado.
- **No probado todavía:** ingreso real con números de prueba, cámara, GPS en segundo plano, push y flujo completo en teléfonos físicos.

## Avance técnico del piloto (A)
Regla: "verificado" solo si se recorrió en celular o en el panel. Código, pgTAP y llamadas a producción cuentan como "sin verificar". El e2e corre la app exportada para web: no cuenta como celular. Pesos: alto 3, medio 2, bajo 1 (total 77).

| Funcionalidad | Peso | Estado | Fuente |
| --- | --- | --- | --- |
| Panel: acceso solo soporte y revisión de verificación | alto | Verificado | e2e Fases 3–4 (CI) |
| Panel: DNI con URL firmada y vista registrada | alto | Verificado | e2e (CI) |
| Panel: reclamos, reportes, lista negra, tarifario, parámetros | medio | Verificado | e2e Fase 9 (CI) |
| Panel: soporte, sospechas, fichas, búsqueda y detalle de pedido | medio | Verificado | e2e Fases 8–9 |
| Panel: métricas del piloto | medio | Verificado | e2e Fase 9 |
| Panel: estado del sistema | bajo | Verificado | e2e Fase 9 |
| Panel: cola por riesgo, antecedentes e historial de verificación | medio | Verificado | e2e Fase 4 |
| Panel: apelaciones de llegadas incumplidas | bajo | Verificado | e2e Fase 7 |
| Panel: supervisión, capacitaciones con QR y lista negra de personas | medio | Verificado | e2e Fase 10 (186 pasos) |
| Panel: catálogo de trabajos y trabajos de riesgo aprobados aparte | medio | Verificado | e2e sección 4 |
| Panel en producción con ingreso real | alto | Sin verificar | Solo `/login`; falta primer admin |
| App: ingreso por correo/Google y modo Cliente/Profesional | alto | Sin verificar | e2e en export web; correo real y Google sin probar (falta SMTP y cliente OAuth) |
| App: registro del profesional en 6 pasos (DNI +18, especialidades, video) | alto | Sin verificar | e2e en export web; cámara y video reales no probados |
| App: publicar pedido | alto | Sin verificar | e2e en export web |
| App: catálogo con buscador, otro trabajo y trabajo en el pedido | alto | Sin verificar | e2e en export web |
| App: cotizar y aceptar oferta | alto | Sin verificar | e2e en export web |
| App: desglose, "Acepto" versionado, fotos antes/después, comprobante PDF, cupón y apelación | alto | Sin verificar | e2e en export web; cámara y PDF reales no probados |
| App: nivel, capacitaciones (código/QR, cuestionario, certificado) y restricción con apelación | alto | Sin verificar | e2e en export web; QR con cámara, Android ID y PDF reales no probados |
| App: servicio en curso (código, ubicación en vivo, reevaluación) | alto | Sin verificar | e2e en export web; GPS real no probado |
| App: cierre, calificación y constancia | alto | Sin verificar | e2e en export web |
| App: pausa por deuda y pago de comisión | alto | Sin verificar | e2e en export web |
| App: chat interno con filtro | medio | Sin verificar | e2e en export web |
| App: área de administración con CRM (tablero, personas, seguimiento, bandeja) | medio | Sin verificar | e2e en export web |
| App: SOS, reportar/bloquear, eliminar cuenta | medio | Sin verificar | e2e; borrado de cuenta probado en producción |
| App: el profesional no llega | alto | Sin verificar | e2e y pgTAP `no_show` |
| App: notificaciones push | alto | Pendiente | Sin FCM |
| App: antifraude GPS en segundo plano | alto | Sin verificar | Requiere teléfono |
| Backend: matching y libro de comisiones | alto | Sin verificar | pgTAP en CI |
| Backend: permisos, políticas e índices (advisors) | medio | Sin verificar | pgTAP `hardening` y consultas en producción |
| Backend: cola y envío push (`send-push`) | medio | Sin verificar | 200/401 en producción |
| Backend: recordatorios de pedidos programados | bajo | Sin verificar | pgTAP `schedule` |
| Backend: limpieza de Storage | bajo | Sin verificar | En modo prueba (solo cuenta) |

Cálculo: verificado 20/77 = **26,0 %** · implementado sin verificar 54/77 = **70,1 %** · pendiente 3/77 = **3,9 %** (push, espera Firebase).

## Bloqueos para lanzar (B, sin porcentaje)
- **Seguridad (dueño):** borrar en Vercel las 13 variables que no se usan (lista en `docs/seguridad.md`); primer admin con un número sin código fijo; decidir si se activa el borrado de archivos huérfanos.
- **Cuentas (dueño):** Google Play Console (USD 25): desbloquea subir el AAB y la prueba cerrada (12 personas × 14 días si es cuenta personal). Apple Developer (USD 99/año), solo si hay iOS.
- **Servicios externos (dueño, pasos y precios en `docs/servicios-externos.md`):** Firebase (gratis) y llave FCM V1 en EAS; SMTP propio para los códigos por correo (Gmail gratis o Resend con dominio; plantillas con `{{ .Token }}` y `cerquita://auth/callback`, §6; sin SMTP Supabase solo envía al equipo) y Google OAuth (gratis); Twilio pagado ya no hace falta para la app; Google Maps (uso gratis en Android, pide cuenta de facturación); datos de Yape/Plin y titular en Parámetros.
- **Legal (dueño + abogado):** revisar términos y privacidad ya publicados (versión del piloto); RUC y registro ANPDP (Ley 29733); Libro de Reclamaciones; definir o retirar "Seguro Cerquita" y "Garantía 30 días" (no se mencionan en las páginas publicadas).
- **Cupón por falta (dueño):** confirmar monto (S/ 10) y tope mensual (S/ 500) en Panel → Parámetros; lo paga Cerquita como crédito al profesional.
- **Tarifario (dueño + profesionales):** validar tarifas, visita, catálogo y precios de referencia de Huancayo.
- **Prueba en 2 teléfonos físicos** (`docs/prueba-telefonos.md`): es lo que pasa A a "verificado".
- **Decisión 2026-11-18, saldo prepago (opción B):** pendiente de confirmación legal y de tiendas; mientras tanto rige la regla 3 (modelo A: deuda, pausa y constancia).

## Errores conocidos
- Advisors: 83 avisos de RPC `security definer` intencionales (cada una valida quién llama; justificados en `docs/seguridad.md`); `notification_outbox` sin políticas a propósito (solo la usa el servidor).
- Entorno: el SQL de producción se aplica con el conector (`apply_migration`); Docker muere al reiniciar el contenedor; el proxy bloquea la API de secretos de GitHub. En un contenedor nuevo las imágenes de Supabase bajan de ghcr.io (host `pkg-containers.githubusercontent.com` permitido el 16-12); Docker Hub a veces limita la de Inbucket (429): reintentar más tarde.
