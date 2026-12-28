import type { Service, ServiceFamily } from './types';

/** Familias: agrupan los servicios en el inicio, el menú y la página de servicios. */
export const families: ServiceFamily[] = [
  { id: 'web', image: 'dev-mujer', name: { es: 'Páginas web y tiendas', en: 'Websites and stores' }, short: { es: 'Landing pages, webs corporativas y tiendas que reciben pedidos por WhatsApp.', en: 'Landing pages, corporate sites and stores that take orders on WhatsApp.' } },
  { id: 'sistemas', image: 's-soft-dev', name: { es: 'Sistemas a medida', en: 'Custom systems' }, short: { es: 'Ventas, inventario, reservas y apps hechas según cómo trabaja tu empresa.', en: 'Sales, inventory, bookings and apps built around how your company works.' } },
  { id: 'tarjetas', image: 'c-fintech', name: { es: 'Tarjetas virtuales', en: 'Virtual cards' }, short: { es: 'Tu contacto en un enlace y un QR, con botón directo a WhatsApp.', en: 'Your contact as a link and a QR, with a direct WhatsApp button.' } },
  { id: 'ia', image: 'p-analista', name: { es: 'IA y automatización', en: 'AI and automation' }, short: { es: 'Asistentes que responden clientes y flujos que eliminan la digitación.', en: 'Assistants that answer customers and workflows that end manual typing.' } },
  { id: 'soporte', image: 's-help-prod', name: { es: 'Soporte y nube', en: 'Support and cloud' }, short: { es: 'Mesa de ayuda, respaldos y servidores para que tu operación no pare.', en: 'Help desk, backups and servers that keep your operation running.' } },
];

export const services: Service[] = [
  {
    slug: "software-a-medida",
    family: "sistemas",
    image: "s-soft-dev",
    name: { es: "Software a medida", en: "Custom software" },
    short: { es: "Sistemas diseñados alrededor de tu operación, no al revés.", en: "Systems designed around your operation, not the other way round." },
    value: { es: "Software que se adapta a tu operación, no al revés.", en: "Software that adapts to your operation, not the other way round." },
    description: { es: "Cuando las hojas de cálculo y los sistemas genéricos ya no alcanzan, construimos una plataforma propia que refleja exactamente cómo trabaja tu empresa: tus reglas, tus flujos y tus indicadores.", en: "When spreadsheets and generic systems are no longer enough, we build your own platform that reflects exactly how your company works: your rules, your flows and your metrics." },
    benefits: [
      { es: "Procesos automatizados de punta a punta", en: "End-to-end automated processes" },
      { es: "Información en tiempo real para decidir", en: "Real-time information for decisions" },
      { es: "Escala con tu crecimiento sin licencias por usuario", en: "Scales with your growth, no per-user licenses" },
      { es: "Código propio, documentado y transferible", en: "Your own code, documented and transferable" }
    ],
    problems: [
      { es: "Datos dispersos en Excel, correos y WhatsApp", en: "Data scattered across Excel, email and WhatsApp" },
      { es: "Tareas repetitivas que consumen horas al día", en: "Repetitive tasks eating hours every day" },
      { es: "Sistemas que no se comunican entre sí", en: "Systems that don't talk to each other" }
    ],
    steps: [
      { es: "Descubrimiento", en: "Discovery" },
      { es: "Arquitectura", en: "Architecture" },
      { es: "Sprints", en: "Sprints" },
      { es: "Evolución", en: "Evolution" }
    ],
    faq: [
      {
        q: { es: "¿Puedo empezar con una versión pequeña?", en: "Can I start with a small version?" },
        a: { es: "Sí. Recomendamos un MVP con las funciones clave y crecer por fases según los resultados.", en: "Yes. We recommend an MVP with the key features and growing in phases based on results." }
      }
    ]
  },
  {
    slug: "desarrollo-web",
    family: "web",
    image: "dev-mujer",
    name: { es: "Desarrollo web", en: "Web development" },
    short: { es: "Sitios y plataformas rápidas, accesibles y listas para crecer.", en: "Fast, accessible websites and platforms ready to grow." },
    value: { es: "Sitios rápidos y claros que convierten visitas en clientes.", en: "Fast, clear sites that turn visits into customers." },
    description: { es: "Diseñamos y desarrollamos sitios corporativos, landing pages y portales pensados para tu cliente: cargan rápido, se ven bien en cualquier pantalla y son fáciles de actualizar por tu equipo.", en: "We design and build corporate sites, landing pages and portals made for your customer: they load fast, look great on any screen and are easy for your team to update." },
    benefits: [
      { es: "Diseño responsive en móvil, tablet y escritorio", en: "Responsive design on mobile, tablet and desktop" },
      { es: "SEO técnico para aparecer en Google", en: "Technical SEO to rank on Google" },
      { es: "Panel de administración sencillo", en: "Simple admin panel" },
      { es: "Formularios conectados a WhatsApp y correo", en: "Forms connected to WhatsApp and email" }
    ],
    problems: [
      { es: "Una web antigua que no se ve bien en el celular", en: "An old site that looks bad on mobile" },
      { es: "Visitas que no se convierten en contactos", en: "Visits that don't turn into leads" },
      { es: "Dependencia de terceros para cambiar un texto", en: "Depending on others to change a single line" }
    ],
    steps: [
      { es: "Estrategia y contenido", en: "Strategy and content" },
      { es: "Diseño de interfaz", en: "Interface design" },
      { es: "Desarrollo y SEO", en: "Development and SEO" },
      { es: "Lanzamiento y medición", en: "Launch and analytics" }
    ],
    faq: [
      {
        q: { es: "¿Incluye hosting y dominio?", en: "Are hosting and domain included?" },
        a: { es: "Sí. Nuestros planes web incluyen hosting, dominio y certificado SSL durante el primer año. También podemos trabajar con tu proveedor actual.", en: "Yes. Our web plans include hosting, domain and SSL certificate for the first year. We can also work with your current provider." }
      }
    ]
  },
  {
    slug: "apps-moviles",
    family: "sistemas",
    image: "s-app-prod",
    name: { es: "Aplicaciones móviles", en: "Mobile apps" },
    short: { es: "Apps iOS y Android que la gente quiere usar todos los días.", en: "iOS and Android apps people want to use every day." },
    value: { es: "Apps que tus clientes quieren abrir todos los días.", en: "Apps your customers want to open every day." },
    description: { es: "Creamos aplicaciones para iOS y Android con una sola base de código: reservas, pagos, fidelización, ventas en campo o seguimiento de pedidos, con una experiencia fluida y cuidada.", en: "We build iOS and Android apps from a single codebase: bookings, payments, loyalty, field sales or order tracking, with a smooth, polished experience." },
    benefits: [
      { es: "Presencia directa en el celular de tu cliente", en: "Direct presence on your customer's phone" },
      { es: "Notificaciones para aumentar la recompra", en: "Notifications that drive repeat purchases" },
      { es: "Funciona sin conexión y sincroniza", en: "Works offline and syncs" },
      { es: "Publicación en App Store y Google Play", en: "Release on App Store and Google Play" }
    ],
    problems: [
      { es: "Clientes que se pierden entre llamadas y mensajes", en: "Customers lost between calls and messages" },
      { es: "Equipos de campo sin información actualizada", en: "Field teams without up-to-date information" },
      { es: "Procesos de reserva o compra lentos", en: "Slow booking or purchase processes" }
    ],
    steps: [
      { es: "Prototipo navegable", en: "Clickable prototype" },
      { es: "Diseño de la app", en: "App design" },
      { es: "Desarrollo y pruebas", en: "Development and testing" },
      { es: "Publicación en tiendas", en: "Store release" }
    ],
    faq: [
      {
        q: { es: "¿Necesito una app o una web?", en: "Do I need an app or a website?" },
        a: { es: "Si tus clientes interactúan con frecuencia o necesitas notificaciones y funciones del celular, una app suma. Te ayudamos a decidir en el diagnóstico.", en: "If your customers interact often or you need notifications and phone features, an app adds value. We help you decide in the assessment." }
      }
    ]
  },
  {
    slug: "sistemas-empresariales",
    family: "sistemas",
    image: "s-sis-prod",
    name: { es: "Sistemas empresariales", en: "Enterprise systems" },
    short: { es: "ERP, CRM e intranets que ordenan y conectan tu empresa.", en: "ERP, CRM and intranets that organize and connect your company." },
    value: { es: "Toda tu empresa conectada en un mismo panel.", en: "Your whole company connected in one panel." },
    description: { es: "Implementamos ERP, CRM e intranets a la medida que unen ventas, inventario, finanzas y personas. Cada área trabaja con la misma información y la gerencia ve el negocio completo.", en: "We implement tailored ERP, CRM and intranets that bring together sales, inventory, finance and people. Every area works with the same data and management sees the whole business." },
    benefits: [
      { es: "Una sola fuente de verdad para todas las áreas", en: "One source of truth for every area" },
      { es: "Roles, permisos y trazabilidad de cambios", en: "Roles, permissions and change tracking" },
      { es: "Facturación electrónica SUNAT integrada", en: "Built-in SUNAT e-invoicing" },
      { es: "Reportes listos para la gerencia", en: "Management-ready reports" }
    ],
    problems: [
      { es: "Inventarios que no cuadran con las ventas", en: "Inventory that doesn't match sales" },
      { es: "Reportes que tardan días en armarse", en: "Reports that take days to build" },
      { es: "Información duplicada entre áreas", en: "Duplicated information across areas" }
    ],
    steps: [
      { es: "Mapeo de procesos", en: "Process mapping" },
      { es: "Diseño de módulos", en: "Module design" },
      { es: "Implementación por fases", en: "Phased rollout" },
      { es: "Capacitación y soporte", en: "Training and support" }
    ],
    faq: [
      {
        q: { es: "¿Pueden migrar mis datos actuales?", en: "Can you migrate my current data?" },
        a: { es: "Sí. Importamos tu información desde Excel u otros sistemas y validamos la migración contigo.", en: "Yes. We import your data from Excel or other systems and validate the migration with you." }
      }
    ]
  },
  {
    slug: "ecommerce",
    family: "web",
    image: "tienda-pedidos",
    name: { es: "E-commerce", en: "E-commerce" },
    short: { es: "Tiendas online que convierten visitas en ventas.", en: "Online stores that turn visits into sales." },
    value: { es: "Vende en línea las 24 horas con una tienda que inspira confianza.", en: "Sell online 24/7 with a store that builds trust." },
    description: { es: "Creamos tiendas online con catálogo, carrito, pasarela de pagos y gestión de pedidos, conectadas a tu inventario y a tus canales de venta, para que vender por internet sea simple.", en: "We build online stores with catalog, cart, payment gateway and order management, connected to your inventory and sales channels, so selling online is simple." },
    benefits: [
      { es: "Pagos con tarjeta, Yape y transferencias", en: "Card, Yape and bank transfer payments" },
      { es: "Inventario sincronizado con tu tienda física", en: "Inventory synced with your physical store" },
      { es: "Checkout rápido pensado para móvil", en: "Fast mobile-first checkout" },
      { es: "Reportes de ventas y productos", en: "Sales and product reports" }
    ],
    problems: [
      { es: "Ventas que dependen solo de redes sociales", en: "Sales that rely only on social media" },
      { es: "Pedidos manuales con errores frecuentes", en: "Manual orders with frequent errors" },
      { es: "Carritos abandonados por un pago complicado", en: "Abandoned carts due to complicated payment" }
    ],
    steps: [
      { es: "Catálogo y experiencia", en: "Catalog and experience" },
      { es: "Diseño de la tienda", en: "Store design" },
      { es: "Pagos y logística", en: "Payments and logistics" },
      { es: "Lanzamiento y crecimiento", en: "Launch and growth" }
    ],
    faq: [
      {
        q: { es: "¿Qué pasarelas de pago integran?", en: "Which payment gateways do you integrate?" },
        a: { es: "Trabajamos con las pasarelas más usadas en Perú y elegimos contigo la que mejor se adapta a tu negocio.", en: "We work with the most widely used gateways in Peru and choose with you the one that fits your business." }
      }
    ]
  },
  {
    slug: "ui-ux",
    family: "web",
    image: "uiux",
    name: { es: "UI/UX Design", en: "UI/UX Design" },
    short: { es: "Interfaces claras, accesibles y con personalidad.", en: "Clear, accessible interfaces with personality." },
    value: { es: "Interfaces claras que tus usuarios entienden a la primera.", en: "Clear interfaces your users understand at first glance." },
    description: { es: "Investigamos a tus usuarios, diseñamos prototipos navegables y los validamos antes de programar. Así reduces riesgos, ahorras desarrollo y lanzas productos más fáciles de usar.", en: "We research your users, design clickable prototypes and validate them before coding. That reduces risk, saves development time and ships products that are easier to use." },
    benefits: [
      { es: "Prototipos que puedes probar antes de invertir", en: "Prototypes you can test before investing" },
      { es: "Sistema de diseño reutilizable", en: "Reusable design system" },
      { es: "Accesibilidad para todas las personas", en: "Accessibility for everyone" },
      { es: "Menos soporte y más conversiones", en: "Less support, more conversions" }
    ],
    problems: [
      { es: "Usuarios que se confunden y abandonan", en: "Users who get confused and drop off" },
      { es: "Pantallas inconsistentes entre productos", en: "Inconsistent screens across products" },
      { es: "Desarrollo que se rehace por falta de diseño", en: "Development redone for lack of design" }
    ],
    steps: [
      { es: "Investigación", en: "Research" },
      { es: "Arquitectura de información", en: "Information architecture" },
      { es: "Prototipo y pruebas", en: "Prototype and testing" },
      { es: "Sistema de diseño", en: "Design system" }
    ],
    faq: [
      {
        q: { es: "¿Entregan archivos editables?", en: "Do you deliver editable files?" },
        a: { es: "Sí. Recibes los archivos de diseño, los componentes y la guía para que tu equipo o cualquier desarrollador continúe.", en: "Yes. You receive the design files, components and guide so your team or any developer can continue." }
      }
    ]
  },
  {
    slug: "ia-automatizacion",
    family: "ia",
    image: "p-analista",
    name: { es: "IA y automatización", en: "AI & automation" },
    short: { es: "Agentes, chatbots y flujos que trabajan por ti 24/7.", en: "Agents, chatbots and workflows working for you 24/7." },
    value: { es: "Deja que la tecnología haga el trabajo repetitivo.", en: "Let technology handle the repetitive work." },
    description: { es: "Aplicamos inteligencia artificial y automatización donde realmente ahorra tiempo: asistentes que responden a tus clientes, lectura de documentos, reportes automáticos y flujos que conectan tus herramientas.", en: "We apply AI and automation where it truly saves time: assistants that answer your customers, document reading, automatic reports and flows that connect your tools." },
    benefits: [
      { es: "Atención a clientes las 24 horas", en: "24/7 customer service" },
      { es: "Menos errores en tareas manuales", en: "Fewer errors in manual tasks" },
      { es: "Horas de trabajo liberadas cada semana", en: "Hours of work freed every week" },
      { es: "Datos protegidos y bajo tu control", en: "Data protected and under your control" }
    ],
    problems: [
      { es: "Consultas repetidas que saturan a tu equipo", en: "Repeated questions overwhelming your team" },
      { es: "Digitación manual de facturas y documentos", en: "Manual typing of invoices and documents" },
      { es: "Reportes que se arman copiando y pegando", en: "Reports built by copying and pasting" }
    ],
    steps: [
      { es: "Detección de oportunidades", en: "Opportunity mapping" },
      { es: "Prueba de concepto", en: "Proof of concept" },
      { es: "Integración", en: "Integration" },
      { es: "Medición y ajuste", en: "Measure and tune" }
    ],
    faq: [
      {
        q: { es: "¿La IA reemplaza a mi equipo?", en: "Does AI replace my team?" },
        a: { es: "No. La usamos para quitarles tareas repetitivas y que se enfoquen en lo que aporta más valor.", en: "No. We use it to take repetitive tasks off their plate so they can focus on higher-value work." }
      }
    ]
  },
  {
    slug: "cloud-devops",
    family: "soporte",
    image: "p-datacenter",
    name: { es: "Cloud & DevOps", en: "Cloud & DevOps" },
    short: { es: "Infraestructura en la nube segura, automatizada y siempre disponible.", en: "Secure, automated, always-on cloud infrastructure." },
    value: { es: "Infraestructura segura que no se cae cuando más la necesitas.", en: "Secure infrastructure that stays up when you need it most." },
    description: { es: "Llevamos tus aplicaciones a la nube, automatizamos despliegues y configuramos monitoreo y copias de respaldo, para que tu operación sea estable, segura y con costos bajo control.", en: "We move your applications to the cloud, automate deployments and set up monitoring and backups, so your operation is stable, secure and cost-controlled." },
    benefits: [
      { es: "Alta disponibilidad y copias de respaldo", en: "High availability and backups" },
      { es: "Despliegues automáticos sin interrupciones", en: "Automated zero-downtime deployments" },
      { es: "Monitoreo y alertas en tiempo real", en: "Real-time monitoring and alerts" },
      { es: "Costos de nube optimizados", en: "Optimized cloud costs" }
    ],
    problems: [
      { es: "Servidores lentos o caídas frecuentes", en: "Slow servers or frequent outages" },
      { es: "Actualizaciones manuales y riesgosas", en: "Manual, risky updates" },
      { es: "Facturas de nube que crecen sin control", en: "Cloud bills growing out of control" }
    ],
    steps: [
      { es: "Auditoría", en: "Audit" },
      { es: "Diseño de arquitectura", en: "Architecture design" },
      { es: "Migración", en: "Migration" },
      { es: "Operación continua", en: "Ongoing operation" }
    ],
    faq: [
      {
        q: { es: "¿Con qué nubes trabajan?", en: "Which clouds do you work with?" },
        a: { es: "Principalmente AWS, Google Cloud y Azure. Recomendamos la opción que mejor equilibra costo y necesidad.", en: "Mainly AWS, Google Cloud and Azure. We recommend the option that best balances cost and need." }
      }
    ]
  },
  {
    slug: "helpdesk",
    family: "soporte",
    image: "s-help-prod",
    name: { es: "Helpdesk y asistencia remota", en: "Helpdesk & remote support" },
    short: { es: "Soporte técnico experto, sin esperas, donde estés.", en: "Expert tech support, no waiting, wherever you are." },
    value: { es: "Soporte técnico experto, sin esperas, donde estés.", en: "Expert tech support, no waiting, wherever you are." },
    description: { es: "Brindamos asistencia remota y presencial para tu equipo: resolución de incidencias, mantenimiento de equipos, gestión de cuentas y seguridad, con tiempos de respuesta acordados.", en: "We provide remote and on-site support for your team: incident resolution, equipment maintenance, account management and security, with agreed response times." },
    benefits: [
      { es: "Asistencia remota inmediata", en: "Immediate remote assistance" },
      { es: "Tiempos de respuesta garantizados", en: "Guaranteed response times" },
      { es: "Mantenimiento preventivo programado", en: "Scheduled preventive maintenance" },
      { es: "Reporte mensual de incidencias", en: "Monthly incident report" }
    ],
    problems: [
      { es: "Equipos detenidos por fallas técnicas", en: "Teams stopped by technical failures" },
      { es: "Nadie a quién llamar cuando algo falla", en: "No one to call when something breaks" },
      { es: "Riesgos de seguridad por falta de mantenimiento", en: "Security risks from lack of maintenance" }
    ],
    steps: [
      { es: "Inventario de equipos", en: "Equipment inventory" },
      { es: "Plan de soporte", en: "Support plan" },
      { es: "Atención y seguimiento", en: "Service and follow-up" },
      { es: "Mejora continua", en: "Continuous improvement" }
    ],
    faq: [
      {
        q: { es: "¿Atienden fuera de horario?", en: "Do you offer after-hours support?" },
        a: { es: "Sí. Ofrecemos planes con cobertura extendida y atención 24/7 para incidencias críticas.", en: "Yes. We offer plans with extended coverage and 24/7 service for critical incidents." }
      }
    ]
  },
  {
    slug: "tarjetas-virtuales",
    family: "tarjetas",
    image: "c-fintech",
    name: { es: "Tarjetas virtuales", en: "Virtual cards" },
    short: { es: "Tu tarjeta de presentación en un enlace y un código QR.", en: "Your business card as a link and a QR code." },
    value: { es: "Comparte tu contacto en segundos, sin imprimir nada.", en: "Share your contact in seconds, with nothing to print." },
    description: { es: "Diseñamos tarjetas de presentación digitales con tu marca. Quien la abre ve tu cargo, te escribe por WhatsApp y guarda tu número desde su celular.", en: "We design digital business cards with your brand. Whoever opens yours sees your role, messages you on WhatsApp and saves your number from their phone." },
    benefits: [
      { es: "Se comparte por enlace o código QR", en: "Shared by link or QR code" },
      { es: "Botón para guardar el contacto en el celular", en: "Button to save the contact to the phone" },
      { es: "Acceso directo a WhatsApp y redes sociales", en: "Direct access to WhatsApp and social media" },
      { es: "Diseño con los colores y el logo de tu empresa", en: "Designed with your company colors and logo" }
    ],
    problems: [
      { es: "Tarjetas impresas que se pierden o quedan desactualizadas", en: "Printed cards that get lost or go out of date" },
      { es: "Datos distintos en cada miembro del equipo", en: "Different details on every team member’s card" },
      { es: "Contactos que nunca llegan a guardarse", en: "Contacts that never get saved" }
    ],
    steps: [
      { es: "Datos y marca", en: "Details and brand" },
      { es: "Diseño", en: "Design" },
      { es: "Publicación", en: "Publishing" },
      { es: "Entrega del QR", en: "QR delivery" }
    ],
    faq: [
      {
        q: { es: "¿Puedo cambiar mis datos después?", en: "Can I change my details later?" },
        a: { es: "Sí. Actualizamos la información y tu enlace y tu código QR siguen siendo los mismos.", en: "Yes. We update the information and your link and QR code stay the same." }
      }
    ]
  }
];
