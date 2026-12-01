// Zugriff auf die Filialen in fester Reihenfolge (Hauptgeschäft zuerst).

import { getCollection, type CollectionEntry } from 'astro:content';

/**
 * Lädt alle Filialen, das Hauptgeschäft steht immer an erster Stelle.
 * @returns Filialen, sortiert nach Art und anschließend nach Ort
 */
export async function getShops(): Promise<CollectionEntry<'shops'>[]> {
  const shops = await getCollection('shops');

  return shops.sort((first, second) => {
    if (first.data.kind !== second.data.kind) {
      return first.data.kind === 'main' ? -1 : 1;
    }
    return first.data.town.localeCompare(second.data.town, 'de');
  });
}
