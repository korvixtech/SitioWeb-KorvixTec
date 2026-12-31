import type { Localized, PlanId } from './types';

/**
 * Lo que sabe el asistente además de servicios, soluciones, planes y preguntas frecuentes.
 * Lo usan las reglas del navegador y la versión con IA. Escribe aquí solo lo que la empresa cumple.
 * `match`: expresiones sin tildes y en minúsculas; deben cumplirse todas.
 */
export interface Topic { id: string; match: RegExp[]; answer: Localized; plan?: PlanId; link?: { href: string; label: Localized } }

const contact = { href: '/contacto', label: { es: 'Ir a contacto', en: 'Go to contact' } };
const assessment = { href: '/contacto?tipo=diagnostico', label: { es: 'Agendar diagnóstico', en: 'Book an assessment' } };

/** Comparaciones con lo bueno y lo malo de cada opción. */
export const comparisons: Topic[] = [
  {
    id: 'medida-vs-listo',
    match: [/\b(a medida|propio|personalizad[oa]|custom|bespoke)\b/, /\b(listo|generico|alquilad[oa]|suscripcion|licencias?|odoo|sap|enlatado|off[- ]the[- ]shelf|ready[- ]made|generic|subscription)\b/],
    answer: {
      es: 'Sistema a medida\nA favor: sigue tus procesos, no paga licencia por usuario y crece contigo.\nEn contra: cuesta más al inicio y toma más tiempo.\n\nSistema listo\nA favor: empiezas rápido y con menos inversión.\nEn contra: pagas cada mes y te adaptas tú a él.\n\nSi tu proceso es común, uno listo puede bastar. Si es lo que te diferencia, conviene a medida.',
      en: 'Custom system\nPros: follows your processes, no per-user license, and it grows with you.\nCons: costs more upfront and takes longer.\n\nReady-made system\nPros: quick start and lower investment.\nCons: you pay monthly and adapt to it.\n\nIf your process is common, ready-made may be enough. If it sets you apart, go custom.',
    },
    link: assessment,
  },
  {
    id: 'app-vs-web',
    match: [/\b(app|apps|aplicacion(es)?|mobile app)\b/, /\b(web|pagina|sitio|website)\b/],
    answer: {
      es: 'App móvil\nA favor: envía notificaciones, usa cámara y GPS, y puede funcionar sin internet.\nEn contra: cuesta más, se publica en tiendas y tu cliente debe instalarla.\n\nWeb\nA favor: se abre al instante con un enlace, aparece en Google y cuesta menos.\nEn contra: aprovecha menos las funciones del celular.\n\nPara darte a conocer, empieza por la web. La app conviene si tus clientes la usarán seguido.',
      en: 'Mobile app\nPros: push notifications, camera and GPS, and it can work offline.\nCons: costs more, goes through app stores, and customers must install it.\n\nWebsite\nPros: opens instantly from a link, shows up on Google and costs less.\nCons: uses fewer phone features.\n\nTo get known, start with the website. An app makes sense if customers will use it often.',
    },
  },
  {
    id: 'landing-vs-web',
    match: [/\blanding\b/, /\b(web|pagina web|sitio|website|corporativa)\b/],
    answer: {
      es: 'Landing page (desde S/ 400)\nA favor: una sola página, directa, ideal para una campaña o un solo servicio.\nEn contra: poco espacio para contar más y menos opciones de aparecer en Google.\n\nPágina web (desde S/ 900)\nA favor: 4 páginas para presentar tu empresa y posicionarte mejor.\nEn contra: cuesta más y necesita más contenido.\n\nSi vendes una sola cosa, landing. Si quieres mostrar toda tu empresa, página web.',
      en: 'Landing page (from S/ 400)\nPros: a single, direct page, ideal for a campaign or one service.\nCons: little room to say more and fewer chances to rank on Google.\n\nWebsite (from S/ 900)\nPros: 4 pages to present your company and rank better.\nCons: costs more and needs more content.\n\nIf you sell one thing, choose the landing. To show your whole company, choose the website.',
    },
  },
  {
    id: 'whatsapp-vs-pasarela',
    match: [/\bwhatsapp\b/, /\b(pasarela|tarjeta de credito|pagos? en linea|payment gateway|card)\b/],
    answer: {
      es: 'Pedidos por WhatsApp\nA favor: viene incluido en la tienda, sin comisiones, y hablas con el cliente.\nEn contra: alguien debe responder y confirmar cada pago.\n\nPasarela de pagos\nA favor: cobras a toda hora con tarjeta, Yape o Plin.\nEn contra: se agrega desde S/ 300 y el proveedor de pagos cobra una comisión por venta.\n\nCon pocos pedidos, WhatsApp basta. Si ya no alcanzas a responder, conviene la pasarela.',
      en: 'WhatsApp orders\nPros: included in the store, no fees, and you talk to the customer.\nCons: someone must reply and confirm each payment.\n\nPayment gateway\nPros: charge at any hour by card, Yape or Plin.\nCons: it adds from S/ 300 and the payment provider charges a fee per sale.\n\nWith few orders WhatsApp is enough. If you can’t keep up, add the gateway.',
    },
    plan: 'tienda',
  },
  {
    id: 'redes-vs-web',
    match: [/\b(facebook|instagram|tiktok|redes( sociales)?|marketplace|social media)\b/, /\b(web|pagina|tienda|website|store)\b/],
    answer: {
      es: 'Solo redes sociales\nA favor: es gratis y la gente ya está ahí.\nEn contra: dependes de sus reglas, tu contenido se pierde rápido y no apareces bien en Google.\n\nWeb propia\nA favor: es tuya, da confianza, aparece en Google y ordena tu información.\nEn contra: tiene un costo y hay que llevar visitas.\n\nLo que mejor funciona es usar las dos: las redes atraen y la web cierra el contacto.',
      en: 'Social media only\nPros: free, and people are already there.\nCons: you depend on their rules, content fades fast, and you rank poorly on Google.\n\nYour own website\nPros: it is yours, builds trust, shows up on Google and organizes your information.\nCons: it has a cost and you need to bring visitors.\n\nUsing both works best: social attracts, the website turns visits into contacts.',
    },
  },
  {
    id: 'constructor-vs-medida',
    match: [/\b(wordpress|wix|shopify|canva|squarespace|plantillas?|templates?)\b/],
    answer: {
      es: 'WordPress, Wix o plantillas\nA favor: puedes empezar tú mismo y a bajo costo.\nEn contra: pagas suscripciones o extensiones, se parecen a otras webs y pueden volverse lentas.\n\nWeb desarrollada por nosotros\nA favor: diseño con tu marca, carga rápida, panel sencillo y soporte.\nEn contra: la inversión inicial es mayor que hacerlo tú mismo.\n\nPara probar una idea, un constructor sirve. Para la cara de tu empresa, conviene una web propia.',
      en: 'WordPress, Wix or templates\nPros: you can start by yourself at low cost.\nCons: you pay subscriptions or add-ons, they look like other sites and can get slow.\n\nA website built by us\nPros: designed for your brand, fast, with a simple panel and support.\nCons: higher initial investment than doing it yourself.\n\nTo test an idea, a builder works. For your company’s public face, your own site is better.',
    },
  },
  {
    id: 'nube-vs-local',
    match: [/\b(nube|cloud)\b/, /\b(local|servidor(es)? propios?|mi oficina|fisico|on[- ]premises?|own servers?)\b/],
    answer: {
      es: 'En la nube\nA favor: entras desde cualquier lugar, crece según el uso y tiene copias de respaldo.\nEn contra: hay un pago periódico y necesitas internet.\n\nServidor propio\nA favor: control total y funciona dentro de tu red.\nEn contra: compras equipos y debes mantenerlos, protegerlos y respaldarlos.\n\nPara la mayoría de pymes conviene la nube.',
      en: 'Cloud\nPros: access from anywhere, scales with use and has backups.\nCons: recurring payment and you need internet.\n\nOwn server\nPros: full control and works inside your network.\nCons: you buy equipment and must maintain, protect and back it up.\n\nFor most small companies the cloud is the better choice.',
    },
  },
  {
    id: 'excel-vs-sistema',
    match: [/\bexcel\b/, /\b(sistema|crm|erp|software|system|mejor|better|sirve|enough)\b/],
    answer: {
      es: 'Excel\nA favor: ya lo conoces y no cuesta nada empezar.\nEn contra: varias personas se pisan los datos, hay errores al digitar y no avisa nada.\n\nUn sistema\nA favor: un solo registro, permisos por usuario, reportes y alertas automáticas.\nEn contra: requiere inversión y unos días de adaptación.\n\nSi más de dos personas usan el mismo archivo, ya conviene un sistema.',
      en: 'Excel\nPros: you already know it and it costs nothing to start.\nCons: people overwrite each other, typing errors happen and it never alerts you.\n\nA system\nPros: one record, user permissions, reports and automatic alerts.\nCons: it needs an investment and a few days to adapt.\n\nIf more than two people share the same file, a system is worth it.',
    },
    plan: 'sistema',
  },
  {
    id: 'ia',
    match: [/\b(ia|inteligencia artificial|ai|chatbots?|bots?|artificial intelligence)\b/, /\b(conviene|ventajas?|desventajas?|pros|contras?|cons|sirve|vale la pena|worth|riesgos?|mejor|better)\b/],
    answer: {
      es: 'Usar IA en tu negocio\nA favor: responde a toda hora, ahorra digitación y ayuda a encontrar datos en tus documentos.\nEn contra: tiene un costo por uso, puede equivocarse y necesita información ordenada y supervisión.\n\nConviene en tareas repetitivas con muchas consultas parecidas. Para decisiones delicadas, una persona debe revisar.',
      en: 'Using AI in your business\nPros: replies at any hour, saves typing and helps find data in your documents.\nCons: it has a usage cost, can make mistakes and needs tidy information and supervision.\n\nIt pays off in repetitive tasks with many similar questions. For sensitive decisions, a person should review.',
    },
    link: { href: '/servicios/ia-automatizacion', label: { es: 'Ver IA y automatización', en: 'See AI and automation' } },
  },
  {
    id: 'tarjeta-vs-impresa',
    match: [/\btarjetas?|cards?\b/, /\b(impresas?|papel|fisicas?|printed|paper)\b/],
    answer: {
      es: 'Tarjeta virtual\nA favor: se comparte con un enlace o QR, se actualiza cuando quieras y abre tu WhatsApp.\nEn contra: la otra persona necesita un celular con internet.\n\nTarjeta impresa\nA favor: funciona sin celular y deja algo físico.\nEn contra: se acaba, se pierde y un cambio obliga a reimprimir.\n\nPuedes combinar ambas: imprime tu QR en la tarjeta de papel.',
      en: 'Virtual card\nPros: shared by link or QR, updated any time, opens your WhatsApp.\nCons: the other person needs a phone with internet.\n\nPrinted card\nPros: works without a phone and leaves something physical.\nCons: they run out, get lost, and any change means reprinting.\n\nYou can combine both: print your QR on the paper card.',
    },
    plan: 'tarjeta',
  },
];

export const topics: Topic[] = [
  {
    id: 'seguridad',
    match: [/\b((es|son|esta|estan|estara|estaran|mas|muy|datos|informacion|pagos?) segur[oa]s?|seguridad|hack\w*|respaldos?|backups?|protegid[oa]s?|proteccion|security|secure|safe)\b/],
    answer: {
      es: 'Cuidamos tus datos con accesos por usuario, conexión cifrada (SSL) y copias de respaldo. Con el mantenimiento mensual también aplicamos actualizaciones y revisamos que todo siga funcionando.',
      en: 'We protect your data with user access control, encrypted connections (SSL) and backups. Monthly maintenance also covers updates and regular checks.',
    },
  },
  {
    id: 'seguros',
    match: [/\b(seguros?|polizas?|siniestros?|aseguradoras?|corredor(es)? de seguros|brokers?|insurance|insurers?|claims?)\b/],
    answer: {
      es: 'Sí, hacemos sistemas para seguros: cotización y emisión de pólizas, seguimiento de siniestros, avisos de renovación y cobranza, y comisiones de corredores. Empezamos por el proceso que más tiempo te quita.',
      en: 'Yes, we build insurance systems: policy quoting and issuing, claims tracking, renewal and payment reminders, and broker commissions. We start with the process that takes most of your time.',
    },
    plan: 'sistema',
  },
  {
    id: 'garantia',
    match: [/\b(garantias?|warranty|guarantee|si falla|errores|bugs?)\b/],
    answer: {
      es: 'Tienes 3 meses de garantía desde la entrega. En ese tiempo corregimos sin costo los errores de lo que desarrollamos. Los cambios o funciones nuevas se cotizan aparte.',
      en: 'You get a 3-month warranty from delivery. During that time we fix errors in what we built at no cost. Changes or new features are quoted separately.',
    },
  },
  {
    id: 'pago',
    match: [/\b(formas? de pago|como (se )?pag(o|a|an)|adelanto|cuotas|partes|financia\w*|payment terms|installments?|deposit|how do i pay)\b/],
    answer: {
      es: 'Pagas por avances: el monto se reparte entre las etapas del proyecto y cada pago va unido a una entrega. Las fechas y montos quedan por escrito en tu propuesta, y el precio no cambia sin tu aprobación.',
      en: 'You pay by milestones: the amount is split across the project stages and each payment is tied to a delivery. Dates and amounts are set in your written proposal, and the price does not change without your approval.',
    },
    link: contact,
  },
  {
    id: 'codigo',
    match: [/\b(codigo( fuente)?|propiedad|duen[oa]|me pertenece|sera mi[oa]|source code|own(er(ship)?)?)\b/],
    answer: {
      es: 'El software a medida se entrega con código documentado y transferible. La propiedad pasa a ti según lo que firmemos en el contrato.',
      en: 'Custom software is delivered with documented, transferable code. Ownership passes to you as agreed in the contract.',
    },
  },
  {
    id: 'confidencialidad',
    match: [/\b(confidencial\w*|nda|secreto|robar(an)? (mi|la) idea|confidential\w*)\b/],
    answer: {
      es: 'Tu información se usa solo para preparar y desarrollar tu proyecto. Si necesitas un acuerdo de confidencialidad, dilo en tu solicitud y lo revisamos antes de empezar.',
      en: 'Your information is used only to prepare and build your project. If you need a confidentiality agreement, mention it in your request and we will review it before starting.',
    },
    link: contact,
  },
  {
    id: 'ubicacion',
    match: [/\b(donde (estan|quedan|se ubican|atienden)|ubicacion|direccion|oficinas?|trujillo|lima|provincias?|otro pais|extranjero|where are you|location|address|remote(ly)?|remoto)\b/],
    answer: {
      es: 'Estamos en Trujillo, Perú. Atendemos en persona si estás en la ciudad y trabajamos en remoto con empresas de todo el Perú y de otros países, por videollamada.',
      en: 'We are based in Trujillo, Peru. We meet in person if you are in the city and work remotely, by video call, with companies across Peru and in other countries.',
    },
    link: contact,
  },
  {
    id: 'horario',
    match: [/\b(horarios?|a que hora|atienden (los )?(sabados?|domingos?)|office hours|opening hours|weekends?)\b/],
    answer: {
      es: 'Atendemos de lunes a viernes, de 9:00 a 18:00 (hora de Perú). Fuera de ese horario deja tu mensaje por WhatsApp o en el formulario y te respondemos el siguiente día hábil.',
      en: 'We work Monday to Friday, 9:00 to 18:00 (Peru time). Outside those hours, leave a message on WhatsApp or the form and we reply the next business day.',
    },
    link: contact,
  },
  {
    id: 'proceso',
    match: [/\b(como trabajan|proceso|pasos|etapas|metodologia|como empez(ar|amos)|how do you work|process|steps|how (do we|to) start)\b/],
    answer: {
      es: 'Trabajamos en cinco pasos:\n1. Descubrir: entendemos tus procesos.\n2. Definir: recibes alcance, plazos y precio por escrito.\n3. Diseñar: validas un prototipo antes de programar.\n4. Construir: ves entregas que funcionan cada dos semanas.\n5. Acompañar: lanzamiento, capacitación y soporte.',
      en: 'We work in five steps:\n1. Discover: we understand your processes.\n2. Define: you get scope, timeline and price in writing.\n3. Design: you approve a prototype before coding.\n4. Build: working deliveries every two weeks.\n5. Support: launch, training and help desk.',
    },
    link: assessment,
  },
  {
    id: 'experiencia',
    match: [/\b(casos( de exito)?|portafolio|experiencia|clientes (tienen|han)|trabajos (anteriores|realizados)|referencias|portfolio|case studies|past work|experience)\b/],
    answer: {
      es: 'Estamos preparando nuestros casos para publicarlos. Mientras tanto, en una reunión de 30 minutos sin costo podemos mostrarte cómo resolveríamos tu proyecto.',
      en: 'We are preparing our case studies for publication. Meanwhile, in a free 30-minute meeting we can show you how we would solve your project.',
    },
    link: assessment,
  },
  {
    id: 'empresa',
    match: [/\b(quienes son|que es korvix\w*|que hacen|a que se dedican|sobre (ustedes|la empresa)|que (servicios|soluciones) (ofrecen|tienen|dan)|servicios ofrecen|who are you|what do you (do|offer)|what services|about you)\b/],
    answer: {
      es: 'Somos KorvixTec, una consultora de software de Trujillo, Perú. Hacemos páginas web, tiendas virtuales, sistemas a medida (CRM, ERP, inventario, reservas, seguros), apps móviles, tarjetas virtuales, automatización con IA, y soporte y nube.',
      en: 'We are KorvixTec, a software consultancy in Trujillo, Peru. We build websites, online stores, custom systems (CRM, ERP, inventory, bookings, insurance), mobile apps, virtual cards and AI automation, and we run support and cloud.',
    },
    link: { href: '/servicios', label: { es: 'Ver servicios', en: 'See services' } },
  },
  {
    id: 'diagnostico',
    match: [/\b(diagnostico|asesoria gratis|consulta gratis|reunion|videollamada|assessment|free consultation|meeting)\b/],
    answer: {
      es: 'El diagnóstico inicial dura 30 minutos y no tiene costo. Revisamos cómo trabajas hoy y te decimos qué conviene mejorar primero.',
      en: 'The initial assessment takes 30 minutes and is free. We look at how you work today and tell you what to improve first.',
    },
    link: assessment,
  },
  {
    id: 'rediseno',
    match: [/\b(ya tengo (una )?(web|pagina)|redisen\w*|renovar (mi|la) (web|pagina)|web (antigua|vieja)|pagina (antigua|vieja)|mi (web|pagina) (actual|carga|es|esta|no|se)|redesign|old (site|website))\b/],
    answer: {
      es: 'Sí, renovamos webs que ya existen. Revisamos la actual, conservamos lo que funciona y cuidamos tus enlaces para no perder posiciones en Google. El precio depende de lo que haya que rehacer.',
      en: 'Yes, we renew existing websites. We review the current one, keep what works and preserve your links so you do not lose Google rankings. The price depends on what needs rebuilding.',
    },
    link: contact,
  },
  {
    id: 'avances',
    match: [/\b(avances?|ver como va|cambios|modificaciones|correcciones|revisiones|progress|changes|revisions)\b/],
    answer: {
      es: 'Ves el avance en demos semanales y pruebas entregas que funcionan cada dos semanas, siempre con la misma persona de contacto. Si un cambio amplía el alcance, te decimos el costo antes y tú decides.',
      en: 'You see progress in weekly demos and try working deliveries every two weeks, always with the same contact person. If a change expands the scope, we tell you the cost first and you decide.',
    },
  },
  {
    id: 'mensajes',
    match: [/\b(respond\w*|contest\w*|reply|replies|answer)\b/, /\b(mensajes?|clientes|whatsapp|solos?|automatic\w*|messages|customers)\b/],
    answer: {
      es: 'Podemos automatizar las respuestas de WhatsApp para las consultas que se repiten, como precios, horarios o estado de un pedido, y pasar el resto a una persona. Se agrega a un CRM, una tienda o un sistema desde S/ 350.',
      en: 'We can automate WhatsApp replies for repeated questions such as prices, hours or order status, and hand the rest to a person. It is added to a CRM, store or system from S/ 350.',
    },
    link: { href: '/servicios/ia-automatizacion', label: { es: 'Ver automatización', en: 'See automation' } },
  },
  {
    id: 'sunat',
    match: [/\b(sunat|factura(cion)? electronica|boletas?|e-?invoicing)\b/],
    answer: {
      es: 'Sí. Conectamos tiendas, CRM y sistemas con SUNAT para emitir boletas y facturas electrónicas. La función se agrega desde S/ 400.',
      en: 'Yes. We connect stores, CRM and systems to SUNAT, Peru’s tax authority, to issue electronic receipts and invoices. It is added from S/ 400.',
    },
    link: { href: '/cotizador', label: { es: 'Abrir el cotizador', en: 'Open the quote builder' } },
  },
  {
    id: 'migracion',
    match: [/\b(migrar|migracion|pasar mis datos|importar|mis datos (actuales|de excel)|migrate|migration|import my data)\b/],
    answer: {
      es: 'Sí, podemos pasar tus datos desde Excel u otro sistema. En la propuesta definimos qué información se lleva, la limpiamos contigo y la revisamos antes de empezar a usar el sistema nuevo.',
      en: 'Yes, we can bring your data from Excel or another system. The proposal defines what moves; we clean it with you and check it before the new system goes live.',
    },
    link: contact,
  },
  {
    id: 'capacitacion',
    match: [/\b(capacita\w*|ensenan|manual|dificil de usar|facil de usar|training|teach|easy to use)\b/],
    answer: {
      es: 'Capacitamos a tu equipo al lanzar los sistemas, y las webs incluyen un panel que se usa sin conocimientos técnicos.',
      en: 'We train your team when a system launches, and websites include a panel you can use with no technical knowledge.',
    },
  },
];

/** Conceptos que suelen preguntar los clientes. */
export const glossary: Topic[] = [
  { id: 'seo', match: [/\b(seo|aparecer en google|posicionamiento|posicionar\w*|rank on google)\b/], answer: { es: 'SEO es preparar tu web para que Google la entienda y la muestre. Nuestras webs incluyen SEO técnico: carga rápida, títulos claros y versión móvil. Nadie puede garantizar el primer lugar; también cuentan tu contenido y tu competencia.', en: 'SEO means preparing your website so Google understands and shows it. Our sites include technical SEO: fast loading, clear titles and a mobile version. Nobody can guarantee first place; content and competition matter too.' } },
  { id: 'crm', match: [/\bcrm\b/, /\b(que es|para que sirve|significa|what is|what does)\b/], answer: { es: 'Un CRM guarda a tus clientes y el avance de cada venta en un solo lugar, para que nadie olvide un seguimiento. Conviene si vendes a varios clientes a la vez.', en: 'A CRM keeps your customers and the progress of each sale in one place, so no follow-up is forgotten. It helps if you sell to several customers at once.' }, plan: 'crm' },
  { id: 'erp', match: [/\berp\b/, /\b(que es|para que sirve|significa|what is|what does)\b/], answer: { es: 'Un ERP une en un solo sistema las áreas de tu empresa: ventas, compras, inventario, finanzas y personal. Evita registrar lo mismo varias veces.', en: 'An ERP brings your company’s areas into one system: sales, purchasing, inventory, finance and staff. It avoids recording the same thing several times.' }, plan: 'sistema' },
  { id: 'api', match: [/\b(api|apis|integracion(es)?|conectar|integrations?)\b/], answer: { es: 'Una API permite que dos sistemas se pasen datos sin que nadie los digite. La usamos para conectar pagos, SUNAT, ERP, CRM o tiendas en línea.', en: 'An API lets two systems share data without anyone typing it. We use them to connect payments, tax systems, ERP, CRM or online stores.' }, link: { href: '/soluciones#integraciones-apis', label: { es: 'Ver integraciones', en: 'See integrations' } } },
  { id: 'hosting', match: [/\b(hosting|dominio|ssl|domain)\b/, /\b(que es|para que sirve|significa|what is|what does)\b/], answer: { es: 'El dominio es la dirección de tu web (tuempresa.pe). El hosting es el espacio donde vive. El SSL es el candado que protege los datos. En la landing, la web y la tienda van incluidos el primer año.', en: 'The domain is your website’s address (yourcompany.com). Hosting is the space where it lives. SSL is the padlock that protects data. The landing, website and store include them for the first year.' } },
];
