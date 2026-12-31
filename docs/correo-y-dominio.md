# Correo de los formularios

## Cómo viaja una solicitud

1. La persona envía el formulario. Netlify Forms lo recibe, filtra el spam y guarda una copia.
2. Netlify avisa por correo con su formato (Forms > Submission notifications).
3. Si Gmail o Cloudflare están configurados, `netlify/functions/solicitud.mts` te envía además el aviso con la plantilla de KorvixTec (`src/server/contact/template.ts`). Sus botones abren una respuesta ya escrita por correo o WhatsApp (`src/server/contact/replies.ts`).
4. Con Gmail, el cliente recibe también una confirmación (`src/server/contact/confirmation.ts`).

Si el envío falla, la solicitud sigue guardada en Netlify.

## Activar Gmail (sin dominio)

1. En la cuenta de Google que enviará los correos, activa la verificación en dos pasos.
2. Entra a https://myaccount.google.com/apppasswords y crea una contraseña de aplicación llamada "Web KorvixTec".
3. En Netlify > Project configuration > Environment variables, agrega:
   - `GMAIL_USER`, el correo completo
   - `GMAIL_APP_PASSWORD`, los 16 caracteres (márcala como secreta)
   - `CONTACT_TO`, solo si quieres recibir los avisos en otra bandeja
4. Vuelve a publicar y envía una solicitud de prueba. Cuando llegue la plantilla, desactiva el aviso de Netlify para no recibir dos correos.

No escribas esa contraseña en el código ni en un chat. Si se filtra, bórrala en la misma página y crea otra. Una cuenta de Gmail gratuita tiene un tope diario de envíos (unos 500), suficiente para este formulario.

## Activar Cloudflare

Requiere un dominio propio, por ejemplo korvixtec.com.

1. Registra el dominio y agrégalo a tu cuenta de Cloudflare (plan gratis).
2. En Compute > Email Service > Email Routing, agrega y verifica la bandeja que recibirá los avisos. El plan gratis solo envía a direcciones verificadas, que es lo que necesita este formulario.
3. En Compute > Email Service > Email Sending, elige Onboard Domain. Cloudflare crea los registros SPF, DKIM y DMARC, que son los que evitan el spam. El DMARC que crea es `p=reject`: si otro servicio envía correos con ese dominio, autorízalo antes.
4. Crea un token de API con el permiso Email Sending: Edit.
5. En Netlify > Project configuration > Environment variables, agrega:
   - `CLOUDFLARE_ACCOUNT_ID`
   - `CLOUDFLARE_EMAIL_TOKEN` (márcalo como secreto)
   - `CONTACT_FROM`, por ejemplo `web@korvixtec.com`
   - `CONTACT_TO`, la bandeja verificada en el paso 2
6. Vuelve a publicar el sitio y envía una solicitud de prueba. Cuando llegue la plantilla, desactiva el aviso de Netlify para no recibir dos correos.

Con Email Routing también puedes recibir en tu Gmail lo que llegue a contacto@tudominio.

Si están los dos configurados, el aviso sale por Cloudflare y la confirmación al cliente por Gmail. Enviar la confirmación por Cloudflare necesita el plan Workers Paid, porque escribe a direcciones no verificadas.
