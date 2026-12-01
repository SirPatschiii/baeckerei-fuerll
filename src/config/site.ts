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
  // Stand des Brotkalenders, wird unter dem Kalender angezeigt.
  breadCalendarAsOf: 'Januar 2025',
  // Rabatt auf Brot, Brötchen und Süßstückchen kurz vor Ladenschluss.
  closingDiscountPercent: 30,
} as const;

export const navigation = [
  { href: '/', label: 'Start' },
  { href: '/brotkalender', label: 'Brotkalender' },
  { href: '/#filialen', label: 'Filialen' },
] as const;
