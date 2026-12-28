import type { Extra } from './types';

/** Funciones adicionales del cotizador. `plans` indica en qué planes aparece cada una. */
export const extras: Extra[] = [
  {
    id: "hosting",
    plans: [
      "crm",
      "sistema",
      "app"
    ],
    price: 60,
    unit: { es: "año", en: "year" },
    max: 5,
    name: { es: "Hosting y dominio", en: "Hosting and domain" },
    desc: { es: "Dominio .com o .pe, SSL y correo configurados.", en: ".com or .pe domain, SSL and email set up." }
  },
  {
    id: "pagos",
    plans: [
      "tienda",
      "crm",
      "app",
      "sistema"
    ],
    price: 300,
    name: { es: "Pasarela de pagos", en: "Payment gateway" },
    desc: { es: "Cobros con tarjeta, Yape y Plin.", en: "Card, Yape and Plin payments." }
  },
  {
    id: "modulo",
    plans: [
      "tienda",
      "crm",
      "sistema"
    ],
    price: 30,
    unit: { es: "módulo", en: "module" },
    max: 20,
    name: { es: "Módulo adicional", en: "Extra module" },
    desc: { es: "Cada sección o funcionalidad extra del panel.", en: "Each extra section or feature in the panel." }
  },
  {
    id: "filtros",
    plans: [
      "tienda"
    ],
    price: 150,
    name: { es: "Filtros avanzados", en: "Advanced filters" },
    desc: { es: "Por talla, color, precio, marca y más.", en: "By size, color, price, brand and more." }
  },
  {
    id: "delivery",
    plans: [
      "tienda"
    ],
    price: 190,
    name: { es: "Delivery avanzado", en: "Advanced delivery" },
    desc: { es: "Calcula el costo de envío por distrito.", en: "Calculates shipping cost by district." }
  },
  {
    id: "cupones",
    plans: [
      "tienda"
    ],
    price: 120,
    name: { es: "Cupones y promociones", en: "Coupons and promotions" },
    desc: { es: "Descuentos por código, fecha o cantidad.", en: "Discounts by code, date or quantity." }
  },
  {
    id: "inventario",
    plans: [
      "tienda"
    ],
    price: 250,
    name: { es: "Control de inventario", en: "Inventory control" },
    desc: { es: "Stock en tiempo real y alertas de reposición.", en: "Real-time stock and restock alerts." }
  },
  {
    id: "reportes",
    plans: [
      "tienda",
      "crm",
      "sistema"
    ],
    price: 120,
    name: { es: "Reportes", en: "Reports" },
    desc: { es: "Ventas, clientes y productos en gráficos.", en: "Sales, customers and products in charts." }
  },
  {
    id: "export",
    plans: [
      "tienda",
      "crm",
      "sistema"
    ],
    price: 90,
    name: { es: "Exportación a Excel y PDF", en: "Excel and PDF export" },
    desc: { es: "Descarga tus datos cuando los necesites.", en: "Download your data whenever you need it." }
  },
  {
    id: "roles",
    plans: [
      "crm",
      "sistema"
    ],
    price: 150,
    name: { es: "Roles y permisos", en: "Roles and permissions" },
    desc: { es: "Cada usuario ve solo lo que le corresponde.", en: "Each user sees only what they should." }
  },
  {
    id: "waapi",
    plans: [
      "crm",
      "tienda",
      "sistema"
    ],
    price: 350,
    name: { es: "Respuestas automáticas de WhatsApp", en: "Automatic WhatsApp replies" },
    desc: { es: "Mensajes y notificaciones automáticas.", en: "Automatic messages and notifications." }
  },
  {
    id: "factura",
    plans: [
      "crm",
      "sistema",
      "tienda"
    ],
    price: 400,
    name: { es: "Facturación electrónica", en: "E-invoicing" },
    desc: { es: "Boletas y facturas conectadas a SUNAT.", en: "Receipts and invoices connected to SUNAT." }
  },
  {
    id: "importar",
    plans: [
      "crm"
    ],
    price: 100,
    name: { es: "Importación de contactos", en: "Contact import" },
    desc: { es: "Sube tus clientes desde Excel.", en: "Upload your customers from Excel." }
  },
  {
    id: "recordatorios",
    plans: [
      "crm",
      "sistema"
    ],
    price: 120,
    name: { es: "Recordatorios por correo", en: "Email reminders" },
    desc: { es: "Seguimientos y citas que no se olvidan.", en: "Follow-ups and appointments that are not forgotten." }
  },
  {
    id: "push",
    plans: [
      "app"
    ],
    price: 250,
    name: { es: "Notificaciones push", en: "Push notifications" },
    desc: { es: "Avisos directos al celular de tus usuarios.", en: "Alerts straight to your users' phones." }
  },
  {
    id: "social",
    plans: [
      "app",
      "tienda"
    ],
    price: 150,
    name: { es: "Inicio de sesión con Google o Facebook", en: "Sign in with Google or Facebook" },
    desc: { es: "Registro en un toque.", en: "One-tap sign-up." }
  },
  {
    id: "panel",
    plans: [
      "app"
    ],
    price: 400,
    name: { es: "Panel administrador web", en: "Web admin panel" },
    desc: { es: "Gestiona contenidos y usuarios de la app.", en: "Manage the app's content and users." }
  },
  {
    id: "stores",
    plans: [
      "app"
    ],
    price: 200,
    name: { es: "Publicación en tiendas", en: "Store publishing" },
    desc: { es: "Subida a Google Play y App Store.", en: "Upload to Google Play and the App Store." }
  },
  {
    id: "offline",
    plans: [
      "app"
    ],
    price: 300,
    name: { es: "Modo sin conexión", en: "Offline mode" },
    desc: { es: "La app funciona aunque no haya internet.", en: "The app works without internet." }
  },
  {
    id: "pagina",
    plans: [
      "landing",
      "web",
      "tienda"
    ],
    price: 80,
    unit: { es: "página", en: "page" },
    max: 15,
    name: { es: "Página adicional", en: "Extra page" },
    desc: { es: "Por ejemplo: “Nosotros”, “Servicios” o “Galería”.", en: "For example: “About”, “Services” or “Gallery”." }
  },
  {
    id: "blog",
    plans: [
      "landing",
      "web",
      "tienda"
    ],
    price: 200,
    name: { es: "Blog", en: "Blog" },
    desc: { es: "Publica noticias y artículos para posicionarte.", en: "Publish news and articles to rank." }
  },
  {
    id: "multi",
    plans: [
      "web",
      "tienda",
      "app"
    ],
    price: 250,
    name: { es: "Versión en inglés", en: "English version" },
    desc: { es: "Tu contenido en dos idiomas.", en: "Your content in two languages." }
  },
  {
    id: "correos",
    plans: [
      "landing",
      "web",
      "crm",
      "sistema",
      "app"
    ],
    price: 20,
    unit: { es: "cuenta", en: "account" },
    max: 30,
    name: { es: "Correos personalizados", en: "Custom email" },
    desc: { es: "Ejemplo: ventas@tuempresa.pe. Precio por cuenta.", en: "E.g. sales@yourcompany.pe. Price per account." }
  },
  {
    id: "ads",
    plans: "all",
    price: 250,
    name: { es: "Publicidad digital", en: "Digital ads" },
    desc: { es: "Configuración de campaña en Facebook, Instagram o Google.", en: "Campaign setup on Facebook, Instagram or Google." }
  },
  {
    id: "analytics",
    plans: "all",
    price: 60,
    name: { es: "Google Analytics y Píxel de Meta", en: "Google Analytics and Meta Pixel" },
    desc: { es: "Mide visitas y conversiones.", en: "Measure visits and conversions." }
  },
  {
    id: "mant",
    plans: "all",
    price: 150,
    unit: { es: "mes", en: "month" },
    max: 12,
    name: { es: "Mantenimiento mensual", en: "Monthly maintenance" },
    desc: { es: "Actualizaciones, copias de respaldo y soporte.", en: "Updates, backups and support." }
  }
];
