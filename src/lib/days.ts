// Gemeinsame Definitionen für Wochentage, nutzbar im Build und im Browser.

// Wochentage, an denen die Bäckerei geöffnet hat (sonntags geschlossen).
export const dayKeys = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat'] as const;

export type DayKey = (typeof dayKeys)[number];

// Alle Wochentage inklusive Sonntag, in der Reihenfolge von Date.getDay() (0 = Sonntag).
export const allDayKeys = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'] as const;

export type AnyDayKey = (typeof allDayKeys)[number];

// Deutsche Bezeichnungen der Wochentage.
export const dayLabels: Record<AnyDayKey, string> = {
  sun: 'Sonntag',
  mon: 'Montag',
  tue: 'Dienstag',
  wed: 'Mittwoch',
  thu: 'Donnerstag',
  fri: 'Freitag',
  sat: 'Samstag',
};

// Kurze deutsche Bezeichnungen der Wochentage.
export const dayShortLabels: Record<AnyDayKey, string> = {
  sun: 'So',
  mon: 'Mo',
  tue: 'Di',
  wed: 'Mi',
  thu: 'Do',
  fri: 'Fr',
  sat: 'Sa',
};

// Wochentage als Adverb ("montags"), für Angaben wie "immer montags und donnerstags".
export const dayAdverbs: Record<AnyDayKey, string> = {
  sun: 'sonntags',
  mon: 'montags',
  tue: 'dienstags',
  wed: 'mittwochs',
  thu: 'donnerstags',
  fri: 'freitags',
  sat: 'samstags',
};

/**
 * Verbindet Textteile zu einer deutschen Aufzählung, z. B. "a, b und c".
 * @param parts Einzelne Textteile
 * @returns Aufzählung mit "und" vor dem letzten Teil
 */
export function joinGerman(parts: readonly string[]): string {
  if (parts.length <= 1) {
    return parts.join('');
  }
  return `${parts.slice(0, -1).join(', ')} und ${parts[parts.length - 1]}`;
}

/**
 * Prüft, ob ein beliebiger Wochentag ein Öffnungstag ist.
 * @param day Wochentag inklusive Sonntag
 * @returns true, wenn der Tag zu den Öffnungstagen gehört
 */
export function isOpeningDay(day: AnyDayKey): day is DayKey {
  return (dayKeys as readonly string[]).includes(day);
}

/**
 * Fasst eine Liste von Wochentagen zu einer lesbaren Angabe zusammen,
 * z. B. ["mon", "tue", "wed", "thu", "fri"] zu "Mo – Fr".
 * @param days Wochentage in beliebiger Reihenfolge
 * @returns Lesbare Angabe der Wochentage
 */
export function formatDayRange(days: readonly DayKey[]): string {
  const sorted = dayKeys.filter((day) => days.includes(day));
  const indices = sorted.map((day) => dayKeys.indexOf(day));
  const isContinuous = indices.every((index, position) => position === 0 || index === indices[position - 1] + 1);

  if (sorted.length > 2 && isContinuous) {
    return `${dayShortLabels[sorted[0]]} – ${dayShortLabels[sorted[sorted.length - 1]]}`;
  }

  return sorted.map((day) => dayShortLabels[day]).join(', ');
}
