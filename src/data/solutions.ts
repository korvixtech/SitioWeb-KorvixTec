import type { Solution } from './types';

export const solutions: Solution[] = [
  {
    slug: "transformacion-digital",
    problem: { es: "Todo está en papel o en Excel", en: "Everything lives on paper or in Excel" },
    image: "equipo-plan",
    name: { es: "Transformación digital", en: "Digital transformation" },
    short: { es: "Del papel y el Excel a procesos digitales medibles.", en: "From paper and spreadsheets to measurable digital processes." },
    points: [
      { es: "Diagnóstico de madurez digital", en: "Digital maturity assessment" },
      { es: "Hoja de ruta por etapas", en: "Phased roadmap" },
      { es: "Gestión del cambio", en: "Change management" }
    ],
    highlight: {
      image: "equipo-plan",
      tag: { es: "Digitalización", en: "Digitalization" },
      fact: { es: "30 min", en: "30 min" },
      note: { es: "de diagnóstico, sin costo", en: "assessment, free of charge" },
      modules: [
        { es: "Diagnóstico", en: "Assessment" },
        { es: "Hoja de ruta", en: "Roadmap" },
        { es: "Procesos digitales", en: "Digital processes" },
        { es: "Gestión del cambio", en: "Change management" }
      ]
    }
  },
  {
    slug: "automatizacion-empresarial",
    problem: { es: "Mi equipo repite las mismas tareas a diario", en: "My team repeats the same tasks every day" },
    image: "p-datos-manager",
    name: { es: "Automatización empresarial", en: "Business automation" },
    short: { es: "Menos tareas repetitivas, más tiempo para crecer.", en: "Fewer repetitive tasks, more time to grow." },
    points: [
      { es: "Flujos de aprobación", en: "Approval workflows" },
      { es: "Conciliaciones automáticas", en: "Automatic reconciliations" },
      { es: "Alertas inteligentes", en: "Smart alerts" }
    ],
    highlight: {
      image: "p-datos-manager",
      tag: { es: "Automatización", en: "Automation" },
      fact: { es: "24/7", en: "24/7" },
      note: { es: "tus flujos siguen trabajando", en: "your workflows keep running" },
      modules: [
        { es: "Aprobaciones", en: "Approvals" },
        { es: "Conciliaciones", en: "Reconciliations" },
        { es: "Alertas", en: "Alerts" },
        { es: "Reportes", en: "Reports" }
      ]
    }
  },
  {
    slug: "sistemas-seguros",
    problem: { es: "Manejo pólizas y siniestros a mano", en: "I handle policies and claims by hand" },
    image: "g-fintech",
    name: { es: "Sistemas para seguros", en: "Insurance systems" },
    short: { es: "Pólizas, siniestros y renovaciones para corredores y aseguradoras.", en: "Policies, claims and renewals for brokers and insurers." },
    points: [
      { es: "Cotización y emisión de pólizas", en: "Policy quoting and issuing" },
      { es: "Seguimiento de siniestros", en: "Claims tracking" },
      { es: "Avisos de renovación y cobranza", en: "Renewal and payment reminders" },
      { es: "Comisiones de corredores", en: "Broker commissions" }
    ]
  },
  {
    slug: "soluciones-empresas",
    problem: { es: "Necesito algo pensado para mi rubro", en: "I need something built for my industry" },
    image: "p-hispanos",
    name: { es: "Soluciones para empresas", en: "Business solutions" },
    short: { es: "Paquetes listos para pymes y corporativos.", en: "Ready-made packages for SMBs and enterprises." },
    points: [
      { es: "Retail y distribución", en: "Retail and distribution" },
      { es: "Salud y educación", en: "Health and education" },
      { es: "Agroindustria y logística", en: "Agribusiness and logistics" }
    ]
  },
  {
    slug: "plataformas-digitales",
    problem: { es: "Quiero vender u ofrecer mi servicio en línea", en: "I want to sell or offer my service online" },
    image: "ecommerce-tablet",
    name: { es: "Plataformas digitales", en: "Digital platforms" },
    short: { es: "Portales, marketplaces y SaaS que escalan contigo.", en: "Portals, marketplaces and SaaS that scale with you." },
    points: [
      { es: "Multiusuario y multiempresa", en: "Multi-user and multi-tenant" },
      { es: "Suscripciones y pagos", en: "Subscriptions and payments" },
      { es: "Analítica de uso", en: "Usage analytics" }
    ]
  },
  {
    slug: "integraciones-apis",
    problem: { es: "Mis sistemas no se hablan entre sí", en: "My systems don’t talk to each other" },
    image: "p-sysadmin",
    name: { es: "Integraciones y APIs", en: "Integrations & APIs" },
    short: { es: "Conectamos tus sistemas para que hablen el mismo idioma.", en: "We connect your systems so they speak the same language." },
    points: [
      { es: "APIs REST y GraphQL", en: "REST and GraphQL APIs" },
      { es: "Pasarelas de pago y SUNAT", en: "Payment gateways and tax systems" },
      { es: "ERP, CRM y marketplaces", en: "ERP, CRM and marketplaces" }
    ]
  },
  {
    slug: "sistemas-gestion",
    problem: { es: "No sé cómo va mi negocio hasta fin de mes", en: "I don’t know how my business is doing until month-end" },
    image: "p-security",
    name: { es: "Sistemas de gestión", en: "Management systems" },
    short: { es: "Control total de tu operación en un solo panel.", en: "Full control of your operation in one dashboard." },
    points: [
      { es: "Inventario y compras", en: "Inventory and purchasing" },
      { es: "RR. HH. y planillas", en: "HR and payroll" },
      { es: "Indicadores en tiempo real", en: "Real-time KPIs" }
    ],
    highlight: {
      image: "s-sis-prod",
      tag: { es: "Control total", en: "Full control" },
      fact: { es: "1 panel", en: "1 dashboard" },
      note: { es: "para toda tu operación", en: "for your whole operation" },
      modules: [
        { es: "Inventario", en: "Inventory" },
        { es: "Compras", en: "Purchasing" },
        { es: "Planillas", en: "Payroll" },
        { es: "Indicadores", en: "KPIs" }
      ]
    }
  }
];
