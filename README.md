# Webinar diciembre · ICON Music Business School

Landing de registro del webinar gratuito **"De dónde sale el dinero en la música"** (lunes 28 de diciembre de 2026, 19:00h hora de España).

Una sola página estática: `index.html` (HTML, CSS y JS en el mismo archivo) y las imágenes en `img/`. No hay build ni dependencias. Para verla en local basta con abrir `index.html` o servir la carpeta (`npx serve .`).

## Flujo

1. **Landing**: formulario en 3 pasos (nombre → WhatsApp + email + casilla de privacidad obligatoria → a qué te dedicas).
2. **Confirmación animada** (check + confeti) y paso a `#gracias`: "¡Te falta un paso!", con el botón para entrar al grupo de WhatsApp. Suena una voz ("Espera un momento… ¡ya casi estás!").
3. Al pulsar **Entrar al grupo** suena un efecto de fiesta, se abre el grupo en otra pestaña y la página pasa a `#listo`: "¡Ya estás dentro!", con el botón de añadir al calendario, el Kit ICON 2027 y el anuncio sorpresa para los asistentes.

Las vistas se cambian con el hash de la URL (`#gracias`, `#listo`).

## Pendiente antes de publicar

Todo se configura en el bloque `CONFIG`, al principio del `<script>` del final de `index.html`:

- [ ] `whatsappGroup`: el enlace real del grupo (`https://chat.whatsapp.com/XXXX`). Ahora mismo es provisional.
- [ ] `hubspotPortalId` y `hubspotFormId`: el formulario de HubSpot que recibe los leads (Forms API v3). Campos que se envían: `firstname`, `phone`, `email`, `dedicacion_actual`, los UTM/fbclid/gclid y el consentimiento de privacidad. La propiedad `dedicacion_actual` tiene que existir en HubSpot.
- [ ] `aforo` e `inscritos`: los 347/500 actuales son **de ejemplo**. Hay que poner los números reales o, mejor, leer los inscritos reales de HubSpot para que la barra se actualice sola.
- [ ] `audioEspera` y `audioFiesta`: rutas a los audios grabados (por ejemplo `audio/espera.mp3`). Si se dejan vacíos, se usan la voz del navegador y un sonido generado.
- [ ] `dev:false`: quita el botón naranja de desarrollo que permite moverse entre vistas.
- [ ] Píxeles de Meta y TikTok: el código ya llama a `fbq` y `ttq` si existen. Falta pegar los snippets base en el `<head>`.

## Contenido pendiente

- [ ] Logos oficiales de TikTok y Google en la tarjeta "Ex TikTok · Ex Google" de la foto del hero (hay un comentario en el HTML marcando el hueco).
- [ ] Foto de Luis en un evento de ICON: ahora es un recuadro de marcador en la galería de la bio.
- [ ] Duración real del webinar: el evento de Google Calendar está puesto de 19:00 a 20:00.
- [ ] Kit ICON 2027 (Mapa del dinero de la música y checklist «¿Estás cobrando todo lo que generas?»): se promete en `#listo` y hay que tenerlo listo para el directo.


## Páginas del recorrido posterior al registro

Además de la landing, el repo incluye las páginas que la persona ve entre el registro y el directo. Son estáticas y comparten `flujo.css`, `capsula.css` y `flujo.js`.

| Página | Qué es |
| --- | --- |
| `portal.html?nombre=Luis` | Portal personal: pase «AAD» con su nombre y cuenta atrás, elegir y reservar uno de los 6 asistentes de IA, vídeo explicativo y programa (cápsula 1, cápsula 2 y directo) |
| `capsula1.html` | Cápsula 1. Al terminar, botón de WhatsApp para pedir el documento encriptado |
| `capsula2.html` | Cápsula 2. Al terminar, botón de WhatsApp para entrar en la lista prioritaria |
| `archivo.html` | Documento encriptado (jukebox). Se abre con la contraseña del directo |
| `flujo.html` | Guía interna: vista previa de las cuatro páginas y los 11 mensajes de WhatsApp con sus botones |

- El nombre llega por la URL (`?nombre=`) y se guarda en el navegador, así que los enlaces de WhatsApp al portal deben llevarlo.
- Añadir `&preview` a cualquier URL abre todo sin esperar a las fechas. Sirve para revisar.
- Cada cápsula se abre sola en su fecha. El pase y la cabecera cambian solos a «en directo» y a «terminado».

### Pendiente en `flujo.js` (bloque `CONFIG`)

- [ ] `salaDirecto`: enlace de la sala del directo.
- [ ] `videoPortal`, `videoCapsula1`, `videoCapsula2`: URL de embed de cada vídeo. Vacío = hueco «Vídeo pendiente».
- [ ] `kitUrl` y `asistenteUrl`: descarga del kit y entrega del asistente.
- [ ] `whatsappICON`: número que recibe «quiero el documento» y «quiero mi plaza».
- [ ] `password`: ahora se compara en el navegador y cualquiera puede leerla en el código. Antes de publicar, validarla en servidor y servir el kit solo si es correcta.
- [ ] Fechas de apertura de las cápsulas (`capsula1ISO`, `capsula2ISO`) si cambian.

### Pendiente de conexión con la landing

- [ ] En `#listo`, o en el WhatsApp de bienvenida, enlazar a `portal.html?nombre={{nombre}}`.
- [ ] Automatizaciones de WhatsApp en HubSpot: los textos y botones están en `flujo.html`. Las plantillas con botones necesitan aprobación de Meta.

## Documentos del proyecto

- Mapa del proyecto con los pendientes (Whiteboard): https://claude.ai/artifact/DaTjjX2Y2rcCe6UhBWBh3s
- Borradores por revisar (guiones, emails, asistentes, kit, directo, oferta): https://claude.ai/artifact/NKk9gV67Tu1v8T4ivrqzx5

Estos dos enlaces son privados de Luis hasta que los comparta.
