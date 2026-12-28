/** Genera el favicon, el ícono de iOS y la imagen para redes a partir del logo. Uso: npm run icons */
import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const source = await readFile('src/data/logoPaths.ts', 'utf8');
const path = (name) => source.match(new RegExp(`${name}: '([^']+)'`))[1];
const PURPLE = '#2B0859', CORAL = '#FF2E54', CREAM = '#FCEAD5';
const mark = `<path fill="${CREAM}" d="${path('facetLeft')}"/><path fill="${CORAL}" d="${path('facetTop')}"/><path fill="${CREAM}" d="${path('leg')}"/>`;

const icon = (radius) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="${radius}" fill="${PURPLE}"/><g transform="translate(116 108)scale(2)">${mark}</g></svg>`;
await writeFile('public/favicon.svg', icon(112));
await sharp(Buffer.from(icon(112)), { density: 200 }).resize(48).png().toFile('public/favicon-48.png');
await sharp(Buffer.from(icon(0)), { density: 200 }).resize(180).png().toFile('public/apple-touch-icon.png');

const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<defs><linearGradient id="g"><stop offset=".35" stop-color="#170433"/><stop offset=".7" stop-color="${PURPLE}" stop-opacity=".75"/><stop offset="1" stop-color="${PURPLE}" stop-opacity=".15"/></linearGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/>
<g transform="translate(72 80)scale(.44)">${mark}<path fill="${CREAM}" d="${path('orvix')}"/><path fill="${CREAM}" d="${path('tech')}"/><path fill="${CORAL}" d="${path('dot')}"/></g>
<g font-family="Geist, Segoe UI, Arial, sans-serif" font-weight="600" font-size="62" letter-spacing="-2" fill="#fff"><text x="72" y="330">Páginas web,</text><text x="72" y="402">sistemas a medida y</text><text x="72" y="474">tarjetas virtuales</text></g>
<text x="72" y="552" font-family="Manrope, Segoe UI, Arial, sans-serif" font-size="27" fill="${CREAM}">Consultoría de software · Trujillo, Perú</text></svg>`;
await sharp('src/assets/images/latino-equipo.jpg').resize(1200, 630, { position: 'right' }).composite([{ input: Buffer.from(overlay) }]).png({ palette: true, quality: 85 }).toFile('public/og.png');
