// Hell/Dunkel-Umschalter: reine Logik ohne DOM-Zugriff, damit sie testbar bleibt.
// Ohne gespeicherte Wahl folgt die Website der Systemeinstellung.

export type Theme = 'light' | 'dark';

/** Schlüssel im localStorage; muss zum Inline-Skript in BaseLayout passen (dort per define:vars übergeben). */
export const themeStorageKey = 'theme';

/**
 * Prüft einen gespeicherten Wert und verwirft alles, was kein gültiges Farbschema ist.
 * @param value Wert aus dem localStorage
 * @returns Gültiges Farbschema oder null
 */
export function parseStoredTheme(value: string | null): Theme | null {
  return value === 'light' || value === 'dark' ? value : null;
}

/**
 * Ermittelt das tatsächlich angezeigte Farbschema.
 * @param stored Gespeicherte Wahl des Besuchers (null = keine Wahl)
 * @param systemPrefersDark Ob das System ein dunkles Design bevorzugt
 * @returns Angezeigtes Farbschema
 */
export function resolveTheme(stored: Theme | null, systemPrefersDark: boolean): Theme {
  return stored ?? (systemPrefersDark ? 'dark' : 'light');
}

/**
 * Berechnet die neue gespeicherte Wahl nach einem Klick auf den Umschalter.
 * Entspricht das neue Farbschema der Systemeinstellung, wird die Wahl gelöscht,
 * damit die Website wieder dem System folgt.
 * @param current Aktuell angezeigtes Farbschema
 * @param systemPrefersDark Ob das System ein dunkles Design bevorzugt
 * @returns Zu speicherndes Farbschema oder null (Wahl löschen)
 */
export function getChoiceAfterToggle(current: Theme, systemPrefersDark: boolean): Theme | null {
  const next: Theme = current === 'dark' ? 'light' : 'dark';
  const system: Theme = systemPrefersDark ? 'dark' : 'light';
  return next === system ? null : next;
}
