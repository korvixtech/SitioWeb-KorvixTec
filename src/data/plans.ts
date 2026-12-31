import type { Plan } from './types';

/** Precios de partida en soles (S/). Se usan en el inicio, el cotizador y el asistente. */
export const plans: Plan[] = [
  {
    id: 'landing', price: 400, from: true,
    name: { es: 'Landing page', en: 'Landing page' },
    summary: { es: 'Una página para presentar tu oferta y recibir contactos.', en: 'One page to present your offer and receive leads.' },
    includes: [
      { es: '1 página: portada con llamado a la acción, servicios o productos destacados, quiénes somos y contacto', en: '1 page: cover with call to action, featured services or products, about us and contact' },
      { es: 'Botón de WhatsApp flotante en toda la página', en: 'Floating WhatsApp button across the page' },
      { es: 'Integración con redes sociales', en: 'Social media integration' },
      { es: 'Panel administrativo personalizado', en: 'Custom admin panel' },
      { es: 'Compatible con celulares, tablets y computadoras', en: 'Works on phones, tablets and computers' },
      { es: 'SEO optimizado', en: 'SEO optimized' },
      { es: 'Hosting y dominio gratis por 1 año', en: 'Free hosting and domain for 1 year' },
      { es: 'Certificado SSL incluido', en: 'SSL certificate included' },
    ],
  },
  {
    id: 'web', price: 900, from: true,
    name: { es: 'Página web', en: 'Website' },
    summary: { es: 'La presencia completa de tu empresa, fácil de actualizar.', en: 'Your company’s full presence, easy to update.' },
    includes: [
      { es: '4 páginas: inicio, servicios o productos, quiénes somos y formulario de contacto', en: '4 pages: home, services or products, about us and contact form' },
      { es: 'Panel administrativo que se usa sin conocimientos técnicos', en: 'Admin panel you can use with no technical knowledge' },
      { es: 'Diseño profesional adaptado a tu marca', en: 'Professional design adapted to your brand' },
      { es: 'Integración con WhatsApp y redes sociales', en: 'WhatsApp and social media integration' },
      { es: 'Compatible con celulares, tablets y PC', en: 'Works on phones, tablets and PC' },
      { es: 'SEO optimizado para las búsquedas', en: 'SEO optimized for search' },
      { es: 'Hosting y dominio gratis por 1 año', en: 'Free hosting and domain for 1 year' },
      { es: 'Certificado SSL incluido', en: 'SSL certificate included' },
      { es: 'Soporte y privacidad total durante el desarrollo y las mejoras', en: 'Support and full privacy during development and improvements' },
    ],
  },
  {
    id: 'tienda', price: 1500, from: true,
    name: { es: 'Tienda virtual', en: 'Online store' },
    summary: { es: 'Tu catálogo en línea, con pedidos que llegan a tu WhatsApp.', en: 'Your catalog online, with orders sent to your WhatsApp.' },
    includes: [
      { es: '4 páginas: inicio, catálogo, quiénes somos y formulario de contacto para la venta', en: '4 pages: home, catalog, about us and sales contact form' },
      { es: 'Pedido por WhatsApp: el cliente llena su carrito y te lo envía', en: 'WhatsApp ordering: customers fill their cart and send it to you' },
      { es: 'Panel administrativo para gestionar productos y pedidos', en: 'Admin panel to manage products and orders' },
      { es: 'Catálogo de productos con imágenes y precios', en: 'Product catalog with images and prices' },
      { es: 'Buscador de productos en el menú principal', en: 'Product search in the main menu' },
      { es: 'Formulario de contacto para pedidos en línea', en: 'Contact form for online orders' },
      { es: 'Integración con WhatsApp y redes sociales', en: 'WhatsApp and social media integration' },
      { es: 'Correos corporativos incluidos', en: 'Corporate email accounts included' },
      { es: 'Adaptable a celulares, tablets y computadoras', en: 'Adapts to phones, tablets and computers' },
      { es: 'SEO optimizado para buscadores', en: 'SEO optimized for search engines' },
      { es: 'Hosting y dominio gratis por 1 año', en: 'Free hosting and domain for 1 year' },
    ],
  },
  {
    id: 'tarjeta', price: null,
    name: { es: 'Tarjeta virtual', en: 'Virtual card' },
    summary: { es: 'Tu contacto en un enlace y un código QR.', en: 'Your contact as a link and a QR code.' },
    includes: [
      { es: 'Enlace propio y código QR', en: 'Your own link and QR code' },
      { es: 'Botones de WhatsApp, redes y guardar contacto', en: 'WhatsApp, social and save-contact buttons' },
      { es: 'Diseño con tu marca', en: 'Designed with your brand' },
    ],
  },
  {
    id: 'crm', price: 2000, from: true,
    name: { es: 'CRM', en: 'CRM' },
    summary: { es: 'Clientes, oportunidades y seguimiento de ventas.', en: 'Customers, deals and sales follow-up.' },
    includes: [
      { es: 'Registro de clientes y oportunidades', en: 'Customer and deal records' },
      { es: 'Seguimiento de ventas en un solo lugar', en: 'Sales follow-up in one place' },
      { es: 'Capacitación para tu equipo', en: 'Training for your team' },
    ],
  },
  {
    id: 'sistema', price: 2000, from: true,
    name: { es: 'Sistema a medida', en: 'Custom system' },
    summary: { es: 'Inventario, reservas, ERP o intranet según tus procesos.', en: 'Inventory, bookings, ERP or intranet for your processes.' },
    includes: [
      { es: 'Análisis de tus procesos', en: 'Analysis of your processes' },
      { es: 'Módulos según tu operación', en: 'Modules for your operation' },
      { es: 'Capacitación para tu equipo', en: 'Training for your team' },
    ],
  },
  {
    id: 'app', price: 2500, from: true,
    name: { es: 'Aplicación móvil', en: 'Mobile app' },
    summary: { es: 'App para iOS y Android con una sola base de código.', en: 'iOS and Android app from a single codebase.' },
    includes: [
      { es: 'Prototipo navegable antes de programar', en: 'Clickable prototype before coding' },
      { es: 'Versión para iOS y Android', en: 'iOS and Android versions' },
      { es: 'Pruebas en celulares reales', en: 'Testing on real phones' },
    ],
  },
];

export const formatPrice = (n: number) => `S/ ${n.toLocaleString('en-US')}`;
