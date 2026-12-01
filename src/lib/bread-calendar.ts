// Auswertung des Brotkalenders: Welche Backware gibt es an welchem Tag?

import { dayAdverbs, dayKeys, dayShortLabels, joinGerman, type DayKey } from './days';

export type DaySpec = DayKey | { day: DayKey; weeks: 'even' | 'odd' };

export interface CalendarItem {
  id: string;
  name: string;
  category: 'bread' | 'roll';
  days: 'daily' | DaySpec[];
  except?: DayKey[];
  variants?: string;
  note?: string;
}

/**
 * Prüft, ob eine Backware an einem Tag angeboten wird.
 * @param item Eintrag aus dem Brotkalender
 * @param day Wochentag
 * @param isoWeek Kalenderwoche; ohne Angabe gelten Einträge mit Wochen-Einschränkung als verfügbar
 * @returns true, wenn die Backware an diesem Tag gebacken wird
 */
export function isAvailableOn(item: CalendarItem, day: DayKey, isoWeek?: number): boolean {
  if (item.days === 'daily') {
    return !item.except?.includes(day);
  }

  return item.days.some((spec) => {
    if (typeof spec === 'string') {
      return spec === day;
    }
    if (spec.day !== day) {
      return false;
    }
    if (isoWeek === undefined) {
      return true;
    }
    return spec.weeks === 'even' ? isoWeek % 2 === 0 : isoWeek % 2 === 1;
  });
}

/**
 * Liefert den Hinweis auf gerade/ungerade Kalenderwochen für einen Tag, falls vorhanden.
 * @param item Eintrag aus dem Brotkalender
 * @param day Wochentag
 * @returns z. B. "gerade KW" oder undefined
 */
export function getWeekHint(item: CalendarItem, day: DayKey): string | undefined {
  if (item.days === 'daily') {
    return undefined;
  }

  const spec = item.days.find((entry) => typeof entry !== 'string' && entry.day === day);
  if (!spec || typeof spec === 'string') {
    return undefined;
  }

  return spec.weeks === 'even' ? 'gerade KW' : 'ungerade KW';
}

/**
 * Formuliert die Einschränkung eines täglichen Eintrags, z. B. "außer Mi".
 * @param item Eintrag aus dem Brotkalender
 * @returns Hinweistext oder undefined
 */
export function getExceptHint(item: CalendarItem): string | undefined {
  if (item.days !== 'daily' || !item.except?.length) {
    return undefined;
  }

  return `außer ${item.except.map((day) => dayShortLabels[day]).join(', ')}`;
}

/**
 * Beschreibt die Backtage eines Eintrags als Text, z. B. "montags und in geraden Kalenderwochen donnerstags"
 * oder "täglich außer mittwochs".
 * @param item Eintrag aus dem Brotkalender
 * @returns Lesbare Angabe der Backtage
 */
export function describeBakingDays(item: CalendarItem): string {
  if (item.days === 'daily') {
    return item.except?.length
      ? `täglich außer ${joinGerman(item.except.map((day) => dayAdverbs[day]))}`
      : 'täglich';
  }

  const parts = item.days.map((spec) => {
    if (typeof spec === 'string') {
      return dayAdverbs[spec];
    }
    return `in ${spec.weeks === 'even' ? 'geraden' : 'ungeraden'} Kalenderwochen ${dayAdverbs[spec.day]}`;
  });

  return joinGerman(parts);
}

/**
 * Sortiert Einträge alphabetisch nach Name (deutsche Sortierung, Umlaute korrekt eingeordnet).
 * @param items Einträge des Brotkalenders
 * @returns Neue, sortierte Liste
 */
export function sortByName(items: CalendarItem[]): CalendarItem[] {
  return [...items].sort((first, second) => first.name.localeCompare(second.name, 'de'));
}

/**
 * Teilt den Kalender in tägliche Backwaren und Backwaren je Wochentag auf.
 * @param items Alle Einträge des Brotkalenders
 * @returns Tägliche Einträge sowie die zusätzlichen Einträge pro Wochentag
 */
export function groupCalendar(items: CalendarItem[]): {
  daily: CalendarItem[];
  byDay: Record<DayKey, CalendarItem[]>;
} {
  const sorted = sortByName(items);
  const daily = sorted.filter((item) => item.days === 'daily');
  const byDay = Object.fromEntries(
    dayKeys.map((day) => [day, sorted.filter((item) => item.days !== 'daily' && isAvailableOn(item, day))]),
  ) as Record<DayKey, CalendarItem[]>;

  return { daily, byDay };
}
