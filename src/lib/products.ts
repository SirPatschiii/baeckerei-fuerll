// Gemeinsame Definitionen für das Sortiment (Eigenschaften und Kategorien).

// Eigenschaften, nach denen das Sortiment gefiltert werden kann.
export const productTags = ['weizenfrei', 'vegan', 'hefefrei', 'vollkorn', 'sauerteig'] as const;

export type ProductTag = (typeof productTags)[number];

// Anzeigenamen der Eigenschaften.
export const productTagLabels: Record<ProductTag, string> = {
  weizenfrei: 'Ohne Weizen',
  vegan: 'Vegan',
  hefefrei: 'Ohne Backhefe',
  vollkorn: 'Vollkorn',
  sauerteig: 'Eigener Sauerteig',
};

export const productCategories = ['bread', 'roll', 'sweet', 'party'] as const;

export type ProductCategory = (typeof productCategories)[number];

// Überschriften der Kategorien auf der Sortimentsseite, in Anzeigereihenfolge.
export const productCategoryLabels: Record<ProductCategory, string> = {
  bread: 'Brot',
  roll: 'Brötchen',
  sweet: 'Süßes',
  party: 'Für Feste und Partys',
};
