import type { BrandIconName } from '@/data/brandIcons';

/** Datos de la empresa. Cámbialos aquí y se actualizan en todo el sitio. */
export const site = {
  name: 'KorvixTec',
  url: import.meta.env.SITE,
  email: 'contacto@korvixtec.com',
  phone: '+51 987 654 321', // TODO: número real
  whatsapp: '51987654321', // TODO: número real, sin espacios ni "+"
  city: 'Trujillo, La Libertad, Perú',
} as const;

/** TODO: reemplaza cada URL por el perfil real de la empresa. */
export const socials: { icon: BrandIconName; label: string; url: string }[] = [
  { icon: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/' },
  { icon: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/' },
  { icon: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/' },
  { icon: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/' },
];

export const whatsappUrl = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
