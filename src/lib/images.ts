import type { ImageMetadata } from 'astro';

const photos = import.meta.glob<{ default: ImageMetadata }>('../assets/images/*.jpg', { eager: true });
const logos = import.meta.glob<{ default: ImageMetadata }>('../assets/clients/*', { eager: true });

/** Devuelve la foto por nombre de archivo sin extensión; falla en compilación si no existe. */
export function photo(name: string): ImageMetadata {
  const file = photos[`../assets/images/${name}.jpg`];
  if (!file) throw new Error(`No existe src/assets/images/${name}.jpg`);
  return file.default;
}

export function clientLogo(file: string): ImageMetadata {
  const logo = logos[`../assets/clients/${file}`];
  if (!logo) throw new Error(`No existe src/assets/clients/${file}`);
  return logo.default;
}
