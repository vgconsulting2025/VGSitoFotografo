/**
 * Carica AUTOMATICAMENTE tutte le foto del portfolio.
 *
 * Come funziona: legge ogni immagine dentro src/images/portfolio/<categoria>/.
 * La CATEGORIA coincide con il nome della cartella.
 * Per aggiungere foto: trascina i file nella cartella della categoria giusta.
 * Per una nuova categoria: crea una cartella e (opzionale) aggiungi l'etichetta
 * leggibile in src/data/site.js (categoryLabels).
 */
import { categoryLabels } from '../data/site.js';

// import.meta.glob: Astro trova e ottimizza tutte queste immagini in fase di build.
const modules = import.meta.glob(
  '../images/portfolio/**/*.{jpg,jpeg,png,JPG,JPEG,PNG,webp,avif}',
  { eager: true }
);

// Ordine delle categorie = ordine in cui sono elencate in categoryLabels.
const order = Object.keys(categoryLabels);
const catRank = (c) => {
  const i = order.indexOf(c);
  return i === -1 ? 999 : i;
};

function altFromFilename(file, label) {
  const base = file
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .trim();
  // Se il nome file è solo "categoria 01", produciamo un alt più leggibile.
  return `${label} — ${base}`;
}

export const photos = Object.entries(modules)
  .map(([path, mod]) => {
    const src = mod.default; // ImageMetadata (ottimizzabile da astro:assets)
    const parts = path.split('/');
    const file = parts.pop();
    const category = parts.pop();
    const label = categoryLabels[category] ?? category;
    return { src, category, label, file, alt: altFromFilename(file, label) };
  })
  .sort((a, b) => {
    const r = catRank(a.category) - catRank(b.category);
    return r !== 0 ? r : a.file.localeCompare(b.file, 'it', { numeric: true });
  });

// Elenco categorie presenti (per i pulsanti filtro), nell'ordine definito.
export const categories = [...new Set(photos.map((p) => p.category))]
  .sort((a, b) => catRank(a) - catRank(b))
  .map((key) => ({ key, label: categoryLabels[key] ?? key }));
