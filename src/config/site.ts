import type { BrandIconName } from '@/data/brandIcons';
import { contact } from './contact';

/** Datos de la empresa. Cámbialos aquí y se actualizan en todo el sitio. */
export const site = {
  name: 'KorvixTec',
  url: import.meta.env.SITE,
  ...contact,
  city: 'Trujillo, La Libertad, Perú',
} as const;

/** Pendientes: los perfiles de Facebook e Instagram. */
export const socials: { icon: BrandIconName; label: string; url: string }[] = [
  { icon: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/' },
  { icon: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/' },
  // { icon: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/' },
  { icon: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@korvixtech6' },
];

export const whatsappUrl = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
