/**
 * Configurazione centrale del sito.
 * Modifica QUI i dati: nome studio, fotografo, contatti, social.
 * Tutte le pagine leggono da questo file.
 */
export const site = {
  // Nome del brand / studio (mostrato nell'header e nell'hero)
  studioName: 'Ever After',

  // Nome del fotografo (sostituisci con il nome reale)
  photographerName: 'Nome Cognome',

  // Frase guida del brand (presa dal materiale "Ever After")
  tagline: "L'anima del giorno perfetto",

  // Sottotitolo / specializzazione
  role: 'Fotografo di matrimoni',

  // Descrizione breve per la SEO (usata come meta description di default)
  description:
    'Ever After — fotografia di matrimoni autentica ed elegante. Racconti per immagini del giorno più importante, in Italia e oltre.',

  // Contatti
  email: 'info@everafter.it',
  phone: '+39 333 000 0000',
  location: 'Italia',

  // Social (lascia stringa vuota per nascondere il link)
  social: {
    instagram: 'https://instagram.com/everafter',
    facebook: 'https://facebook.com/everafter',
    pinterest: '',
  },

  // Anno di apertura attività (usato nel footer)
  since: 2018,
};

// Voci del menu di navigazione (ordine = ordine nel menu)
export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Chi sono', href: '/chi-sono' },
  { label: 'Contatti', href: '/contatti' },
];

// Etichette leggibili per le categorie del portfolio.
// La CHIAVE deve corrispondere al nome della cartella in src/images/portfolio/.
export const categoryLabels = {
  matrimoni: 'Matrimoni',
  coppie: 'Coppie',
  ritratti: 'Ritratti',
  dettagli: 'Dettagli',
};
