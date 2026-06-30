# Ever After — Sito vetrina / Portfolio fotografo

Sito statico realizzato con [Astro](https://astro.build): elegante, minimale,
veloce, con le foto come uniche protagoniste. Palette e mood ispirati al brand
**Ever After**.

---

## 🚀 Avviare il sito in locale

Serve [Node.js](https://nodejs.org) (versione 18 o superiore). Apri il terminale
nella cartella del progetto ed esegui:

```bash
# 1. Installa le dipendenze (solo la prima volta)
npm install

# 2. Genera le immagini placeholder (solo la prima volta o per rigenerarle)
npm run placeholders

# 3. Avvia il sito in modalità sviluppo
npm run dev
```

Poi apri il browser su **http://localhost:4321**.
Ogni modifica ai file viene ricaricata automaticamente.

### Altri comandi utili

| Comando             | Cosa fa                                              |
| ------------------- | ---------------------------------------------------- |
| `npm run dev`       | Sito in locale con ricarica automatica              |
| `npm run build`     | Crea la versione ottimizzata per la pubblicazione (cartella `dist/`) |
| `npm run preview`   | Anteprima della versione `build`                     |
| `npm run placeholders` | Rigenera le immagini placeholder di esempio      |

---

## 🖼️ Sostituire le foto placeholder con le tue

Le immagini vivono in **`src/images/`**. Astro le ottimizza automaticamente
(AVIF/WebP, dimensioni multiple, lazy loading): tu carichi i file originali a
piena risoluzione, al resto pensa il sito.

### 1. Foto del portfolio

Sono organizzate per **categoria**, una cartella ciascuna:

```
src/images/portfolio/
├── matrimoni/
├── coppie/
├── ritratti/
└── dettagli/
```

- **Per aggiungere foto:** trascina i tuoi file (`.jpg`, `.jpeg`, `.png`) nella
  cartella della categoria giusta. Vengono caricate **in automatico** nella
  griglia, in ordine di nome file (`matrimonio-01.jpg`, `matrimonio-02.jpg`, …).
- **Per togliere i placeholder:** cancella i file di esempio dentro queste
  cartelle e metti i tuoi.
- **Per creare una nuova categoria:** crea una nuova cartella (es.
  `engagement/`) e aggiungi la sua etichetta leggibile in
  [`src/data/site.js`](src/data/site.js) dentro `categoryLabels`
  (es. `engagement: 'Engagement'`). Il filtro comparirà da solo.

> 💡 **Consiglio:** dai ai file nomi descrittivi (es.
> `marco-giulia-toscana-01.jpg`). Il nome viene usato per il testo alternativo
> (alt) delle immagini, utile per accessibilità e SEO.

### 2. Foto hero (home) e ritratto (Chi sono)

| Cosa                     | File da sostituire                  | Formato consigliato |
| ------------------------ | ----------------------------------- | ------------------- |
| Foto grande della home   | `src/images/hero/hero.jpg`          | orizzontale, ~2400px di larghezza |
| Ritratto del fotografo   | `src/images/about/portrait.jpg`     | verticale, ~1200×1500 |

Mantieni gli **stessi nomi file** e il sito li userà senza altre modifiche.
(In alternativa cambia il nome e aggiorna l'`import` in cima a
[`src/pages/index.astro`](src/pages/index.astro) e
[`src/pages/chi-sono.astro`](src/pages/chi-sono.astro).)

### 3. Immagine anteprima social e favicon

- Anteprima social (quando il sito viene condiviso): `public/og-image.jpg`
- Icona del sito: `public/favicon.svg`

---

## ✏️ Personalizzare testi, contatti e colori

| Voglio cambiare…                              | File                                  |
| --------------------------------------------- | ------------------------------------- |
| Nome studio, nome fotografo, email, telefono, social | [`src/data/site.js`](src/data/site.js) |
| Le voci del menu                              | [`src/data/site.js`](src/data/site.js) (`navItems`) |
| **I colori** (palette del brand)              | [`src/styles/global.css`](src/styles/global.css) (variabili `--c-*` in alto) |
| I font                                        | `BaseLayout.astro` (link Google Fonts) + variabili `--font-*` nel CSS |
| Testi delle pagine                            | i file in [`src/pages/`](src/pages/) |
| Dominio del sito (per SEO/sitemap)            | `astro.config.mjs` (`SITE_URL`) e `public/robots.txt` |

### Palette (estratta dall'immagine del brand)

| Variabile        | Colore     | Uso                          |
| ---------------- | ---------- | ---------------------------- |
| `--c-black`      | `#14110e`  | sfondo principale            |
| `--c-sand`       | `#c7b9a3`  | beige / sabbia               |
| `--c-terracotta` | `#a85d3f`  | accento (hover, parole-chiave) |
| `--c-olive`      | `#43402a`  | verde oliva scuro            |
| `--c-cream`      | `#efe7da`  | testo su fondo scuro         |

Cambiando questi cinque valori cambi il colore dell'intero sito.

---

## 📬 Il form di contatto

Attualmente il form nella pagina **Contatti** apre il programma di posta del
visitatore con il messaggio già pronto (nessun backend, nessun costo).

Se vuoi ricevere i messaggi via email senza che si apra il client di posta,
puoi collegare un servizio gratuito come **[Formspree](https://formspree.io)**,
**[Web3Forms](https://web3forms.com)** o **Netlify Forms**. Fammelo sapere e lo
integro: bastano pochi minuti.

---

## 🌐 Pubblicare il sito online

Il sito è statico: puoi pubblicarlo gratis su
[Netlify](https://www.netlify.com), [Vercel](https://vercel.com) o
[Cloudflare Pages](https://pages.cloudflare.com). In genere basta collegare la
cartella del progetto e impostare:

- Comando di build: `npm run build`
- Cartella di output: `dist`

Ricorda di aggiornare `SITE_URL` in `astro.config.mjs` con il dominio reale.

---

## 🗂️ Struttura del progetto

```
src/
├── data/site.js          → dati del sito (nome, contatti, categorie)
├── images/               → LE TUE FOTO (ottimizzate in automatico)
│   ├── hero/             → foto grande della home
│   ├── about/            → ritratto del fotografo
│   └── portfolio/        → foto del portfolio, per categoria
├── styles/global.css     → stile e palette (variabili CSS)
├── components/           → Header, Footer
├── layouts/BaseLayout    → struttura comune + meta SEO
├── utils/portfolio.js    → carica le foto automaticamente
└── pages/                → le pagine del sito
    ├── index.astro       → Home
    ├── portfolio.astro   → Portfolio + lightbox
    ├── chi-sono.astro    → About
    └── contatti.astro    → Contatti
public/                   → file statici (favicon, og-image, robots.txt)
scripts/                  → generatore di placeholder
```
