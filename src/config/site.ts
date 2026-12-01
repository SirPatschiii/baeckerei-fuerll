// Zentrale Angaben zur Bäckerei, die auf mehreren Seiten verwendet werden.

export const site = {
  name: 'Bäckerei-Konditorei Fürll',
  owner: 'Reinhard Fürll',
  tagline: 'In aller Munde',
  description:
    'Handwerklich gebackenes Brot, Brötchen und Torten aus Hüffenhardt und Haßmersheim – mit eigenem Sauerteig, langer Teigruhe und regionalen Zutaten.',
  url: 'https://www.baeckereifuerll.de',
  instagram: {
    handle: 'baeckerei_fuerll',
    url: 'https://www.instagram.com/baeckerei_fuerll/',
  },
  // Pflichtangaben für Impressum und Datenschutzerklärung.
  legal: {
    company: 'Bäckerei-Konditorei Reinhard Fürll',
    representative: 'Bäckermeister Reinhard Fürll',
    street: 'Hauptstraße 32',
    postcode: '74928',
    town: 'Hüffenhardt',
    phone: '06268 223',
    email: 'baeckereifuerll@t-online.de',
    vatId: 'DE 144052985',
    chamber: 'Handwerkskammer Mannheim Rhein-Neckar-Odenwald, B1, 1–2, 68159 Mannheim',
  },
  // Stand des Brotkalenders, wird unter dem Kalender angezeigt.
  breadCalendarAsOf: 'Januar 2025',
  // Rabatt auf Brot, Brötchen und Süßstückchen kurz vor Ladenschluss.
  closingDiscountPercent: 30,
} as const;

export const navigation = [
  { href: '/', label: 'Start' },
  { href: '/sortiment', label: 'Sortiment' },
  { href: '/brotkalender', label: 'Brotkalender' },
  { href: '/allergien', label: 'Allergien' },
  { href: '/ueber-uns', label: 'Über uns' },
  { href: '/#filialen', label: 'Filialen' },
] as const;

export const legalNavigation = [
  { href: '/impressum', label: 'Impressum' },
  { href: '/datenschutz', label: 'Datenschutz' },
] as const;
