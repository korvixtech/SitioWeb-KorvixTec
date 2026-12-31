import type { Localized } from './types';

type Item = { title: Localized; text: Localized };
type PhotoItem = Item & { image: string };
type IconItem = Item & { icon: string };

export const reasons: (Item & { icon: string })[] = [
  { icon: 'users-three', title: { es: 'Un solo equipo de principio a fin', en: 'One team from start to finish' }, text: { es: 'Diseño, desarrollo, nube y soporte. Sin intermediarios.', en: 'Design, development, cloud and support. No middlemen.' } },
  { icon: 'file-text', title: { es: 'Precio por escrito en 48 horas', en: 'Written price within 48 hours' }, text: { es: 'Alcance, plazos y un presupuesto que no cambia sin tu aprobación.', en: 'Scope, timeline and a budget that never changes without your approval.' } },
  { icon: 'presentation-chart', title: { es: 'Avances que puedes ver', en: 'Progress you can see' }, text: { es: 'Demos semanales y una sola persona de contacto.', en: 'Weekly demos and a single point of contact.' } },
  { icon: 'lifebuoy', title: { es: 'Soporte después del lanzamiento', en: 'Support after launch' }, text: { es: 'Reuniones en Trujillo o remotas, y mesa de ayuda cuando la necesites.', en: 'Meetings in Trujillo or remote, and a help desk when you need it.' } },
];

export const values: (PhotoItem & IconItem)[] = [
  { image: 'p-claridad', icon: 'eye', title: { es: 'Claridad', en: 'Clarity' }, text: { es: 'Propuestas, plazos y precios explicados sin tecnicismos.', en: 'Proposals, timelines and prices explained without jargon.' } },
  { image: 'p-equipo-oficina', icon: 'handshake', title: { es: 'Cercanía', en: 'Closeness' }, text: { es: 'Trabajamos al lado de tu equipo y respondemos rápido.', en: 'We work alongside your team and answer fast.' } },
  { image: 'p-calidad', icon: 'target', title: { es: 'Calidad', en: 'Quality' }, text: { es: 'Código revisado, probado y documentado.', en: 'Reviewed, tested and documented code.' } },
  { image: 'p-security', icon: 'shield-check', title: { es: 'Seguridad', en: 'Security' }, text: { es: 'Datos protegidos, accesos controlados y copias de respaldo.', en: 'Protected data, controlled access and backups.' } },
  { image: 'p-mejora', icon: 'trend-up', title: { es: 'Mejora continua', en: 'Continuous improvement' }, text: { es: 'Medimos, aprendemos y ajustamos después de lanzar.', en: 'We measure, learn and adjust after launch.' } },
];

export const methodology: (IconItem & { get: Localized })[] = [
  { icon: 'users-three', title: { es: 'Descubrir', en: 'Discover' }, text: { es: 'Entendemos tus procesos, usuarios y objetivos.', en: 'We understand your processes, users and goals.' } , get: { es: 'Un diagnóstico de tus procesos', en: 'An assessment of your processes' }},
  { icon: 'file-text', title: { es: 'Definir', en: 'Define' }, text: { es: 'Cerramos alcance, presupuesto y cronograma.', en: 'We agree on scope, budget and schedule.' } , get: { es: 'Una propuesta por escrito', en: 'A written proposal' }},
  { icon: 'compass-tool', title: { es: 'Diseñar', en: 'Design' }, text: { es: 'Validas prototipos antes de programar.', en: 'You validate prototypes before coding.' } , get: { es: 'Un prototipo que puedes navegar', en: 'A prototype you can click through' }},
  { icon: 'code', title: { es: 'Construir', en: 'Build' }, text: { es: 'Entregas que funcionan cada dos semanas.', en: 'Working deliveries every two weeks.' } , get: { es: 'Una versión que ya puedes probar', en: 'A version you can already try' }},
  { icon: 'headset', title: { es: 'Acompañar', en: 'Support' }, text: { es: 'Lanzamiento, capacitación, soporte y mejoras.', en: 'Launch, training, support and improvements.' } , get: { es: 'Capacitación y mesa de ayuda', en: 'Training and a help desk' }},
];

/** El primero se muestra a lo ancho. */
export const sectors: (PhotoItem & IconItem)[] = [
  { image: 'g-fintech', icon: 'umbrella', title: { es: 'Seguros', en: 'Insurance' }, text: { es: 'Pólizas, siniestros, renovaciones y comisiones de corredores en un solo sistema.', en: 'Policies, claims, renewals and broker commissions in one system.' } },
  { image: 'p-floristas', icon: 'storefront', title: { es: 'Retail', en: 'Retail' }, text: { es: 'Tiendas, inventario y punto de venta conectados.', en: 'Stores, inventory and point of sale, connected.' } },
  { image: 'p-doctora', icon: 'first-aid-kit', title: { es: 'Salud', en: 'Health' }, text: { es: 'Citas, historias clínicas y resultados en línea.', en: 'Appointments, records and results online.' } },
  { image: 'p-estudiante', icon: 'graduation-cap', title: { es: 'Educación', en: 'Education' }, text: { es: 'Campus virtual, matrículas y seguimiento.', en: 'Virtual campus, enrollment and tracking.' } },
  { image: 'p-agro', icon: 'plant', title: { es: 'Agroindustria', en: 'Agribusiness' }, text: { es: 'Trazabilidad del campo a la exportación.', en: 'Traceability from field to export.' } },
  { image: 'p-almacen', icon: 'truck', title: { es: 'Logística', en: 'Logistics' }, text: { es: 'Envíos, flotas y almacenes en tiempo real.', en: 'Shipments, fleets and warehouses in real time.' } },
  { image: 'p-cafe', icon: 'bank', title: { es: 'Finanzas', en: 'Finance' }, text: { es: 'Evaluación de crédito, pagos y reportes.', en: 'Credit scoring, payments and reports.' } },
];

export const beforeAfter: { before: Localized; after: Localized }[] = [
  { before: { es: 'Reportes armados a mano cada fin de mes', en: 'Reports built by hand every month-end' }, after: { es: 'Indicadores en tiempo real, en un solo panel', en: 'Real-time metrics in one dashboard' } },
  { before: { es: 'Información repartida en hojas de cálculo', en: 'Information scattered across spreadsheets' }, after: { es: 'Una fuente de datos para toda la empresa', en: 'One data source for the whole company' } },
  { before: { es: 'Procesos que dependen de una sola persona', en: 'Processes that depend on a single person' }, after: { es: 'Flujos documentados y automatizados', en: 'Documented, automated workflows' } },
  { before: { es: 'Clientes que esperan respuesta por teléfono', en: 'Customers waiting for answers on the phone' }, after: { es: 'Autoservicio en web y celular a toda hora', en: 'Self-service on web and mobile at any time' } },
];

/** Compromisos con el cliente (página Compañía). */
export const pledges: { yes: Localized; no: Localized }[] = [
  { yes: { es: 'Precio cerrado y por escrito antes de empezar', en: 'A fixed, written price before we start' }, no: { es: 'Cobros que aparecen a mitad del proyecto', en: 'Charges that appear halfway through' } },
  { yes: { es: 'Una sola persona de contacto, de inicio a fin', en: 'One point of contact from start to finish' }, no: { es: 'Pasar de área en área para una respuesta', en: 'Being passed around for an answer' } },
  { yes: { es: 'Una demo cada semana para ver el avance', en: 'A demo every week so you see progress' }, no: { es: 'Meses de silencio hasta la entrega', en: 'Months of silence until delivery' } },
  { yes: { es: 'Soporte y mejoras después del lanzamiento', en: 'Support and improvements after launch' }, no: { es: 'Desaparecer cuando la web ya está en línea', en: 'Disappearing once the site is live' } },
];
