import type { Localized } from './types';

/** Sistemas que se muestran en los paneles del inicio. */
export interface System { id: string; image: string; name: Localized; tag: Localized; title: Localized; modules: Localized[]; href: string }

export const systems: System[] = [
  {
    id: 'seguros', image: 'p-claridad', href: '/soluciones#sistemas-seguros',
    name: { es: 'Seguros', en: 'Insurance' },
    tag: { es: 'Corredores y aseguradoras', en: 'Brokers and insurers' },
    title: { es: 'Ninguna póliza vence sin que lo sepas', en: 'No policy expires without you knowing' },
    modules: [
      { es: 'Cotización y emisión de pólizas', en: 'Policy quoting and issuing' },
      { es: 'Seguimiento de siniestros', en: 'Claims tracking' },
      { es: 'Avisos de renovación y cobranza', en: 'Renewal and payment reminders' },
      { es: 'Comisiones de corredores', en: 'Broker commissions' },
    ],
  },
  {
    id: 'erp', image: 'p-ecommerce-hombre', href: '/cotizador?plan=sistema',
    name: { es: 'ERP', en: 'ERP' },
    tag: { es: 'Inventario y compras', en: 'Inventory and purchasing' },
    title: { es: 'Lo que vendes se descuenta solo del almacén', en: 'What you sell leaves your stock automatically' },
    modules: [
      { es: 'Stock por almacén', en: 'Stock by warehouse' },
      { es: 'Compras y proveedores', en: 'Purchasing and suppliers' },
      { es: 'Boletas y facturas con SUNAT', en: 'Electronic invoicing with SUNAT' },
      { es: 'Reportes para gerencia', en: 'Management reports' },
    ],
  },
  {
    id: 'crm', image: 'p-hispanos', href: '/cotizador?plan=crm',
    name: { es: 'CRM', en: 'CRM' },
    tag: { es: 'Clientes y ventas', en: 'Customers and sales' },
    title: { es: 'Cada cliente con su próximo paso anotado', en: 'Every customer with a next step on record' },
    modules: [
      { es: 'Registro de clientes y oportunidades', en: 'Customer and deal records' },
      { es: 'Seguimiento por vendedor', en: 'Follow-up by salesperson' },
      { es: 'Respuestas automáticas en WhatsApp', en: 'Automatic WhatsApp replies' },
      { es: 'Historial de cada venta', en: 'History of every sale' },
    ],
  },
  {
    id: 'tienda', image: 'p-pago-celular', href: '/cotizador?plan=tienda',
    name: { es: 'Tienda virtual', en: 'Online store' },
    tag: { es: 'Catálogo y pedidos', en: 'Catalog and orders' },
    title: { es: 'Tu catálogo recibe pedidos aunque hayas cerrado', en: 'Your catalog takes orders after closing time' },
    modules: [
      { es: 'Carrito con pedido por WhatsApp', en: 'Cart with WhatsApp ordering' },
      { es: 'Pago con tarjeta, Yape o Plin', en: 'Payment by card, Yape or Plin' },
      { es: 'Zonas y costos de delivery', en: 'Delivery areas and fees' },
      { es: 'Panel de productos y pedidos', en: 'Product and order panel' },
    ],
  },
  {
    id: 'reservas', image: 'p-medicos', href: '/cotizador?plan=sistema',
    name: { es: 'Reservas', en: 'Bookings' },
    tag: { es: 'Clínicas y servicios', en: 'Clinics and services' },
    title: { es: 'Tus clientes eligen la hora sin llamarte', en: 'Customers pick a time without calling you' },
    modules: [
      { es: 'Agenda por profesional o sede', en: 'Calendar by professional or branch' },
      { es: 'Reserva desde el celular', en: 'Booking from a phone' },
      { es: 'Recordatorios antes de la cita', en: 'Reminders before the appointment' },
      { es: 'Ficha de cada cliente', en: 'A record for every customer' },
    ],
  },
];
