import type { CaseStudy, Localized } from './types';

/**
 * Casos DEMOSTRATIVOS: clientes y cifras ficticios (la interfaz lo indica).
 * Reemplázalos por proyectos reales antes de publicar.
 */
export const caseCategories: { id: CaseStudy['category']; name: Localized }[] = [
  {
    id: "web",
    name: { es: "Web", en: "Web" }
  },
  {
    id: "mobile",
    name: { es: "Móvil", en: "Mobile" }
  },
  {
    id: "software",
    name: { es: "Software a medida", en: "Custom software" }
  },
  {
    id: "ecommerce",
    name: { es: "E-commerce", en: "E-commerce" }
  },
  {
    id: "ia",
    name: { es: "IA", en: "AI" }
  }
];

export const cases: CaseStudy[] = [
  {
    slug: "agronorte-trazabilidad",
    category: "software",
    service: "software-a-medida",
    client: "AgroNorte",
    image: "c-agro-hd",
    title: { es: "Trazabilidad de exportación del campo al contenedor", en: "Export traceability from field to container" },
    sector: { es: "Agroindustria", en: "Agribusiness" },
    problem: { es: "Los lotes se registraban en papel y hojas de cálculo; cada auditoría de exportación tomaba días.", en: "Batches were tracked on paper and spreadsheets; every export audit took days." },
    solution: { es: "Plataforma web + app offline para campo con códigos QR por lote, sincronización y reportes para certificadoras.", en: "Web platform + offline field app with per-batch QR codes, sync and certifier reports." },
    results: [
      {
        value: "-70%",
        label: { es: "tiempo de auditoría", en: "audit time" }
      },
      {
        value: "100%",
        label: { es: "lotes trazables", en: "traceable batches" }
      },
      {
        value: "3 sem",
        label: { es: "a producción del MVP", en: "to MVP in production" }
      }
    ]
  },
  {
    slug: "clinica-moche-app",
    category: "mobile",
    service: "apps-moviles",
    client: "Clínica Moche",
    image: "c-salud-hd",
    title: { es: "App de citas y resultados médicos", en: "Medical appointments and results app" },
    sector: { es: "Salud", en: "Healthcare" },
    problem: { es: "Largas colas telefónicas y resultados entregados en físico.", en: "Long phone queues and lab results delivered on paper." },
    solution: { es: "App iOS/Android con agenda en tiempo real, pagos, recordatorios y resultados seguros.", en: "iOS/Android app with real-time booking, payments, reminders and secure results." },
    results: [
      {
        value: "4.8★",
        label: { es: "calificación en tiendas", en: "store rating" }
      },
      {
        value: "-55%",
        label: { es: "llamadas al call center", en: "call-center calls" }
      },
      {
        value: "+38%",
        label: { es: "citas digitales", en: "digital bookings" }
      }
    ]
  },
  {
    slug: "andes-retail-ecommerce",
    category: "ecommerce",
    service: "ecommerce",
    client: "Andes Retail",
    image: "c-retail-hd",
    title: { es: "E-commerce omnicanal con stock en tiempo real", en: "Omnichannel e-commerce with real-time stock" },
    sector: { es: "Retail", en: "Retail" },
    problem: { es: "Ventas online desconectadas del inventario de 12 tiendas físicas.", en: "Online sales disconnected from the inventory of 12 physical stores." },
    solution: { es: "Tienda headless integrada al ERP, pagos locales y recojo en tienda.", en: "Headless store integrated with the ERP, local payments and in-store pickup." },
    results: [
      {
        value: "+2.4x",
        label: { es: "ventas online", en: "online sales" }
      },
      {
        value: "1.2 s",
        label: { es: "carga en móvil", en: "mobile load time" }
      },
      {
        value: "-30%",
        label: { es: "quiebres de stock", en: "stockouts" }
      }
    ]
  },
  {
    slug: "logipacifico-plataforma",
    category: "web",
    service: "desarrollo-web",
    client: "LogiPacífico",
    image: "p-almacen",
    title: { es: "Torre de control logística en tiempo real", en: "Real-time logistics control tower" },
    sector: { es: "Logística", en: "Logistics" },
    problem: { es: "Sin visibilidad de flota ni estados de entrega para los clientes.", en: "No fleet visibility or delivery status for customers." },
    solution: { es: "Plataforma web con mapas en vivo, rutas optimizadas y portal de seguimiento.", en: "Web platform with live maps, optimized routes and a tracking portal." },
    results: [
      {
        value: "-42%",
        label: { es: "tiempo de despacho", en: "dispatch time" }
      },
      {
        value: "+18%",
        label: { es: "entregas a tiempo", en: "on-time deliveries" }
      },
      {
        value: "24/7",
        label: { es: "monitoreo", en: "monitoring" }
      }
    ]
  },
  {
    slug: "crediandes-ia",
    category: "ia",
    service: "ia-automatizacion",
    client: "CrediAndes",
    image: "g-fintech",
    title: { es: "Evaluación de créditos asistida por IA", en: "AI-assisted credit evaluation" },
    sector: { es: "Finanzas", en: "Finance" },
    problem: { es: "Evaluar una solicitud tomaba 48 horas de revisión manual de documentos.", en: "Each application took 48 hours of manual document review." },
    solution: { es: "Lectura inteligente de documentos, scoring y chatbot de WhatsApp para solicitantes.", en: "Intelligent document reading, scoring and a WhatsApp bot for applicants." },
    results: [
      {
        value: "15 min",
        label: { es: "por evaluación", en: "per evaluation" }
      },
      {
        value: "-60%",
        label: { es: "carga operativa", en: "operational load" }
      },
      {
        value: "+25%",
        label: { es: "solicitudes completadas", en: "completed applications" }
      }
    ]
  },
  {
    slug: "edunorte-campus",
    category: "web",
    service: "desarrollo-web",
    client: "EduNorte",
    image: "c-edu",
    title: { es: "Campus virtual para 8 000 estudiantes", en: "Virtual campus for 8,000 students" },
    sector: { es: "Educación", en: "Education" },
    problem: { es: "Plataforma lenta y caídas en periodos de matrícula.", en: "Slow platform and outages during enrollment." },
    solution: { es: "Nuevo campus en la nube con matrícula en línea, aulas virtuales y app.", en: "New cloud campus with online enrollment, virtual classrooms and an app." },
    results: [
      {
        value: "99.9%",
        label: { es: "disponibilidad", en: "uptime" }
      },
      {
        value: "8 000",
        label: { es: "usuarios activos", en: "active users" }
      },
      {
        value: "-80%",
        label: { es: "tickets de soporte", en: "support tickets" }
      }
    ]
  }
];
