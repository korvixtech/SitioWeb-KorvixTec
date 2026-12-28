import { services } from '@/data/services';
import { solutions } from '@/data/solutions';
import type { Localized } from '@/data/types';

export interface NavLink { label: Localized; href: string }

const serviceLinks: NavLink[] = services.map((s) => ({ label: s.name, href: `/servicios/${s.slug}` }));
const solutionLinks: NavLink[] = solutions.map((s) => ({ label: s.name, href: `/soluciones#${s.slug}` }));

export interface NavItem {
  id: string; label: Localized; href: string;
  drop?: {
    columns: { title: Localized; links: NavLink[] }[];
    all: Localized;
    feature: { image: string; label: Localized; title: Localized; link: Localized; href: string };
  };
}

export const navigation: NavItem[] = [
  { id: 'home', label: { es: 'Inicio', en: 'Home' }, href: '/' },
  {
    id: 'services', label: { es: 'Servicios', en: 'Services' }, href: '/servicios',
    drop: {
      columns: [
        { title: { es: 'Construimos', en: 'We build' }, links: serviceLinks.slice(0, 5) },
        { title: { es: 'Diseñamos y operamos', en: 'We design & run' }, links: serviceLinks.slice(5) },
      ],
      all: { es: 'Todos los servicios', en: 'All services' },
      feature: { image: 'ecommerce-tablet', label: { es: 'Cotizador inteligente', en: 'Smart quote' }, title: { es: 'Arma tu proyecto y mira cuánto cuesta en minutos.', en: 'Build your project and see what it costs in minutes.' }, link: { es: 'Empezar a cotizar', en: 'Start a quote' }, href: '/cotizador' },
    },
  },
  {
    id: 'solutions', label: { es: 'Soluciones', en: 'Solutions' }, href: '/soluciones',
    drop: {
      columns: [
        { title: { es: 'Para tu operación', en: 'For your operation' }, links: solutionLinks.slice(0, 3) },
        { title: { es: 'Para crecer', en: 'To grow' }, links: solutionLinks.slice(3) },
      ],
      all: { es: 'Ver soluciones', en: 'See solutions' },
      feature: { image: 'equipo-plan', label: { es: 'Sin costo', en: 'Free' }, title: { es: 'Diagnóstico digital de 30 minutos con un especialista.', en: '30-minute digital assessment with a specialist.' }, link: { es: 'Agendar diagnóstico', en: 'Book assessment' }, href: '/contacto?tipo=diagnostico' },
    },
  },
  { id: 'cases', label: { es: 'Casos de éxito', en: 'Case studies' }, href: '/casos' },
  { id: 'company', label: { es: 'Compañía', en: 'Company' }, href: '/compania' },
];
