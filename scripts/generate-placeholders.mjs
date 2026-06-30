/**
 * Genera immagini PLACEHOLDER coerenti con il brand "Ever After".
 * Crea pannelli colorati (gli stessi colori del materiale del brand) con il
 * simbolo a farfalla, così la griglia sembra subito un portfolio reale.
 *
 * Uso:  npm run placeholders
 *
 * Quando avrai le foto vere, basta eliminare questi file e caricare i tuoi
 * nelle stesse cartelle (vedi README).
 */
import sharp from 'sharp';
import { mkdir, rm } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const IMG = resolve(ROOT, 'src/images');

// Palette estratta dall'immagine del brand
const COMBOS = [
  { bg: '#14110e', fg: '#efe7da' }, // near-black + crema
  { bg: '#c7b9a3', fg: '#a85d3f' }, // sabbia + terracotta
  { bg: '#43402a', fg: '#efe7da' }, // oliva + crema
  { bg: '#a85d3f', fg: '#efe7da' }, // terracotta + crema
  { bg: '#1d1916', fg: '#c7b9a3' }, // near-black soft + sabbia
  { bg: '#b3a489', fg: '#43402a' }, // sabbia calda + oliva
];

/** Simbolo a farfalla (4 petali) in coordinate centrate. */
function butterfly(cx, cy, r, color, opacity = 1) {
  const wing = (rx, ry, rot, dy) =>
    `<ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" transform="rotate(${rot}) translate(0 ${dy})"/>`;
  return `
  <g fill="${color}" fill-opacity="${opacity}" transform="translate(${cx} ${cy})">
    ${wing(r * 0.34, r, -28, -r * 0.62)}
    ${wing(r * 0.34, r, 28, -r * 0.62)}
    ${wing(r * 0.25, r * 0.62, -152, -r * 0.5)}
    ${wing(r * 0.25, r * 0.62, 152, -r * 0.5)}
  </g>`;
}

function svgPanel(w, h, { bg, fg }, { label, mark = 'logo', big = false } = {}) {
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) * (big ? 0.16 : 0.1);
  const titleSize = Math.round(Math.min(w, h) * 0.07);
  const labelSize = Math.round(Math.min(w, h) * 0.028);

  let center = '';
  if (mark === 'logo') {
    center = butterfly(cx, cy - h * 0.04, r, fg);
  } else if (mark === 'word') {
    center = `
      ${butterfly(cx, cy - h * 0.12, r * 0.7, fg)}
      <text x="${cx}" y="${cy + h * 0.04}" font-family="Georgia, 'Times New Roman', serif"
            font-style="italic" font-size="${titleSize}" fill="${fg}"
            text-anchor="middle" dominant-baseline="middle">Ever After</text>`;
  } else if (mark === 'watermark') {
    center = butterfly(cx, cy, r * 2.6, fg, 0.06);
  }

  const labelEl = label
    ? `<text x="${cx}" y="${h - labelSize * 2.4}" font-family="'Helvetica Neue', Arial, sans-serif"
             font-size="${labelSize}" letter-spacing="${labelSize * 0.28}" fill="${fg}"
             fill-opacity="0.7" text-anchor="middle"
             style="text-transform:uppercase">${label}</text>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${bg}"/>
        <stop offset="1" stop-color="${bg}" stop-opacity="0.78"/>
      </linearGradient>
      <radialGradient id="v" cx="0.5" cy="0.42" r="0.75">
        <stop offset="0.55" stop-color="#000" stop-opacity="0"/>
        <stop offset="1" stop-color="#000" stop-opacity="0.22"/>
      </radialGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#g)"/>
    <rect width="${w}" height="${h}" fill="url(#v)"/>
    ${center}
    ${labelEl}
  </svg>`;
}

async function writeImage(relPath, svg) {
  const out = resolve(IMG, relPath);
  await mkdir(dirname(out), { recursive: true });
  await sharp(Buffer.from(svg)).jpeg({ quality: 84, mozjpeg: true }).toFile(out);
  console.log('  ✓', relPath);
}

async function writePublic(relPath, svg) {
  const out = resolve(ROOT, 'public', relPath);
  await mkdir(dirname(out), { recursive: true });
  await sharp(Buffer.from(svg)).jpeg({ quality: 86, mozjpeg: true }).toFile(out);
  console.log('  ✓ public/' + relPath);
}

// Definizione del portfolio placeholder: categoria → numero foto.
// I rapporti d'aspetto sono variati per mostrare una griglia masonry realistica.
const RATIOS = [
  [1200, 1500], // 4:5 ritratto
  [1200, 1800], // 2:3 ritratto
  [1600, 1067], // 3:2 orizzontale
  [1400, 1400], // 1:1 quadrato
  [1600, 1200], // 4:3 orizzontale
  [1080, 1350], // 4:5 ritratto
];

const PORTFOLIO = {
  matrimoni: 6,
  coppie: 4,
  ritratti: 5,
  dettagli: 4,
};

const LABELS = {
  matrimoni: 'Matrimoni',
  coppie: 'Coppie',
  ritratti: 'Ritratti',
  dettagli: 'Dettagli',
};

async function run() {
  console.log('Generazione placeholder "Ever After"…\n');

  // Pulisce le cartelle generate (non tocca eventuali foto reali fuori da queste sottocartelle)
  for (const cat of Object.keys(PORTFOLIO)) {
    await rm(resolve(IMG, 'portfolio', cat), { recursive: true, force: true });
  }

  // HERO — pannello atmosferico scuro (il testo viene messo via HTML sopra)
  await writeImage(
    'hero/hero.jpg',
    svgPanel(2400, 1350, { bg: '#14110e', fg: '#c7b9a3' }, { mark: 'watermark' })
  );

  // Ritratto del fotografo per la pagina "Chi sono"
  await writeImage(
    'about/portrait.jpg',
    svgPanel(1200, 1500, { bg: '#c7b9a3', fg: '#a85d3f' }, { label: 'Il Fotografo', mark: 'logo', big: true })
  );

  // Immagine Open Graph per le anteprime social (1200x630)
  await writePublic(
    'og-image.jpg',
    svgPanel(1200, 630, { bg: '#14110e', fg: '#efe7da' }, { mark: 'word' })
  );

  // Portfolio
  let i = 0;
  for (const [cat, count] of Object.entries(PORTFOLIO)) {
    for (let n = 1; n <= count; n++) {
      const [w, h] = RATIOS[i % RATIOS.length];
      const combo = COMBOS[i % COMBOS.length];
      const marks = ['logo', 'word', 'logo'];
      const mark = marks[i % marks.length];
      const num = String(n).padStart(2, '0');
      await writeImage(
        `portfolio/${cat}/${cat}-${num}.jpg`,
        svgPanel(w, h, combo, { label: LABELS[cat], mark })
      );
      i++;
    }
  }

  console.log('\nFatto. Esegui "npm run dev" per vedere il sito.');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
