/**
 * Prepara las fotos del sitio: limita el tamaño y las acerca a la paleta de marca
 * (sombras púrpura, luces coral) con un velo suave.
 * Uso: npm run images -- [carpeta-de-originales]
 */
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SOURCE = process.argv[2] ?? '../web/assets/img/mg';
const OUTPUT = 'src/assets/images';
const SKIP = /-sm$/;
const onlyUsed = process.argv.slice(3);

const veil = (width, height) => Buffer.from(`<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="g" x1="0" y1="1" x2="1" y2="0">
    <stop offset="0" stop-color="#2B0859"/><stop offset=".55" stop-color="#8a7296"/><stop offset="1" stop-color="#FF9FB0"/>
  </linearGradient></defs><rect width="100%" height="100%" fill="url(#g)" opacity=".38"/></svg>`);

await mkdir(OUTPUT, { recursive: true });
const files = (await readdir(SOURCE)).filter((file) => {
  const { name, ext } = path.parse(file);
  return /^\.jpe?g$/i.test(ext) && !SKIP.test(name) && (!onlyUsed.length || onlyUsed.includes(name));
});

await Promise.all(files.map(async (file) => {
  const { data, info } = await sharp(path.join(SOURCE, file))
    .resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
    .toBuffer({ resolveWithObject: true });
  await sharp(data)
    .composite([{ input: veil(info.width, info.height), blend: 'soft-light' }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(path.join(OUTPUT, `${path.parse(file).name}.jpg`));
}));
console.log(`${files.length} fotos preparadas`);
