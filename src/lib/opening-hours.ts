// Logik rund um Öffnungszeiten: Ist eine Filiale gerade geöffnet, wann öffnet sie wieder?
// Gesetzliche Feiertage in Baden-Württemberg gelten als Schließtage.
// Sondertage (z. B. Heiligabend) übernehmen die Öffnungszeiten eines anderen Wochentags.

import { specialDays, type SpecialDayRule } from '../config/special-days';
import { addDays, daysBetween, formatShortDate, getWeekday, toIsoDate, type CalendarDate } from './calendar-date';
import { dayLabels, isOpeningDay, type AnyDayKey, type DayKey } from './days';
import { formatMinutes, timeToMinutes, type BerlinMoment } from './berlin-time';
import { getHoliday } from './holidays';

export interface OpeningPeriod {
  days: DayKey[];
  opens: string;
  closes: string;
}

export interface NextOpening {
  date: CalendarDate;
  day: AnyDayKey;
  opensAt: number;
  daysAhead: number;
}

export type ShopStatus =
  | { open: true; closesAt: number; specialDay?: string }
  | { open: false; holiday?: string; specialDay?: string; nextOpening: NextOpening | null };

// Welche Öffnungszeiten an einem Datum gelten.
export interface DayRule {
  // Wochentag, dessen Öffnungszeiten gelten; null = geschlossen (Feiertag).
  hoursDay: AnyDayKey | null;
  holiday?: string;
  specialDay?: string;
}

// Wie weit im Voraus nach der nächsten Öffnung gesucht wird (deckt z. B. Weihnachten bis Neujahr ab).
const SEARCH_DAYS = 14;

/**
 * Liefert den Namen eines Sondertags (z. B. Heiligabend) samt geltendem Wochentag, falls zutreffend.
 * @param date Kalenderdatum
 * @returns Sondertagsregel oder undefined
 */
export function getSpecialDay(date: CalendarDate): { name: string; hoursLike: DayKey } | undefined {
  return specialDays.find((rule) => rule.month === date.month && rule.day === date.day);
}

/**
 * Ermittelt, welche Öffnungszeiten an einem Datum gelten.
 * Reihenfolge: Feiertag (geschlossen) vor Sondertag vor regulärem Wochentag.
 * Sondertage gelten nur an Werktagen; fällt einer auf einen Sonntag, bleibt geschlossen.
 * @param date Kalenderdatum
 * @returns Geltende Regel für das Datum
 */
export function getDayRule(date: CalendarDate): DayRule {
  const holiday = getHoliday(date);
  if (holiday) {
    return { hoursDay: null, holiday };
  }

  const weekday = getWeekday(date);
  const special = getSpecialDay(date);
  if (special && isOpeningDay(weekday)) {
    return { hoursDay: special.hoursLike, specialDay: special.name };
  }

  return { hoursDay: weekday };
}

/**
 * Liefert alle Öffnungszeiträume eines Wochentags, aufsteigend nach Öffnungszeit sortiert.
 * @param periods Öffnungszeiten der Filiale
 * @param day Wochentag
 * @returns Zeiträume in Minuten seit Mitternacht
 */
export function getPeriodsForDay(periods: OpeningPeriod[], day: AnyDayKey): { opens: number; closes: number }[] {
  return periods
    .filter((period) => (period.days as AnyDayKey[]).includes(day))
    .map((period) => ({ opens: timeToMinutes(period.opens), closes: timeToMinutes(period.closes) }))
    .sort((first, second) => first.opens - second.opens);
}

/**
 * Liefert die Öffnungszeiträume einer Filiale an einem bestimmten Datum
 * (berücksichtigt Feiertage und Sondertage).
 * @param periods Öffnungszeiten der Filiale
 * @param date Kalenderdatum
 * @returns Zeiträume in Minuten seit Mitternacht; leer, wenn geschlossen
 */
export function getPeriodsForDate(periods: OpeningPeriod[], date: CalendarDate): { opens: number; closes: number }[] {
  const { hoursDay } = getDayRule(date);
  return hoursDay ? getPeriodsForDay(periods, hoursDay) : [];
}

/**
 * Prüft, ob die Bäckerei an einem Datum grundsätzlich geöffnet hat
 * (Montag bis Samstag und kein gesetzlicher Feiertag).
 * @param date Kalenderdatum
 * @returns true an regulären Öffnungstagen
 */
export function isOpeningDate(date: CalendarDate): boolean {
  const { hoursDay } = getDayRule(date);
  return hoursDay !== null && isOpeningDay(hoursDay);
}

/**
 * Sucht ab einem Datum den nächsten regulären Öffnungstag.
 * @param from Startdatum
 * @param includeFrom true, wenn das Startdatum selbst in Frage kommt
 * @returns Nächster Öffnungstag oder null, falls innerhalb des Suchzeitraums keiner liegt
 */
export function findNextOpeningDate(from: CalendarDate, includeFrom: boolean): CalendarDate | null {
  for (let offset = includeFrom ? 0 : 1; offset <= SEARCH_DAYS; offset++) {
    const date = addDays(from, offset);
    if (isOpeningDate(date)) {
      return date;
    }
  }
  return null;
}

/**
 * Formuliert die Überschrift für "Heute frisch im Regal".
 * Ist heute geschlossen (Sonntag oder Feiertag), wird auf den nächsten Öffnungstag verwiesen.
 * @param today Heutiges Datum
 * @param target Datum, dessen Angebot angezeigt wird
 * @returns Überschrift, z. B. "Heute, am Dienstag, gibt es zusätzlich:"
 */
export function describeShelfDay(today: CalendarDate, target: CalendarDate): string {
  const targetDay = dayLabels[getWeekday(target)];
  if (toIsoDate(today) === toIsoDate(target)) {
    return `Heute, am ${targetDay}, gibt es zusätzlich:`;
  }

  const holiday = getHoliday(today);
  const closed = holiday
    ? `Heute ist Feiertag (${holiday}), da haben wir geschlossen.`
    : `${dayLabels[getWeekday(today)]}s haben wir geschlossen.`;
  const when =
    toIsoDate(addDays(today, 1)) === toIsoDate(target)
      ? `Morgen, am ${targetDay},`
      : `Am ${targetDay}, ${formatShortDate(target)},`;

  return `${closed} ${when} gibt es zusätzlich:`;
}

/**
 * Ermittelt, ob eine Filiale zum angegebenen Zeitpunkt geöffnet ist
 * und wann sie andernfalls als Nächstes öffnet.
 * @param periods Öffnungszeiten der Filiale
 * @param moment Zeitpunkt in deutscher Ortszeit
 * @returns Status der Filiale
 */
export function getShopStatus(periods: OpeningPeriod[], moment: BerlinMoment): ShopStatus {
  const { holiday, specialDay } = getDayRule(moment.date);
  const today = getPeriodsForDate(periods, moment.date);

  const current = today.find((period) => moment.minutes >= period.opens && moment.minutes < period.closes);
  if (current) {
    return { open: true, closesAt: current.closes, specialDay };
  }

  const laterToday = today.find((period) => period.opens > moment.minutes);
  if (laterToday) {
    return {
      open: false,
      specialDay,
      nextOpening: { date: moment.date, day: moment.day, opensAt: laterToday.opens, daysAhead: 0 },
    };
  }

  for (let offset = 1; offset <= SEARCH_DAYS; offset++) {
    const date = addDays(moment.date, offset);
    const [first] = getPeriodsForDate(periods, date);
    if (first) {
      return {
        open: false,
        holiday,
        specialDay,
        nextOpening: { date, day: getWeekday(date), opensAt: first.opens, daysAhead: offset },
      };
    }
  }

  return { open: false, holiday, specialDay, nextOpening: null };
}

/**
 * Formuliert, wann eine Filiale wieder öffnet, z. B. "heute", "morgen", "Montag" oder "Montag, 28.12.".
 * @param next Nächste Öffnung
 * @returns Zeitangabe ohne Uhrzeit
 */
function describeWhen(next: NextOpening): string {
  if (next.daysAhead === 0) {
    return 'heute';
  }
  if (next.daysAhead === 1) {
    return 'morgen';
  }
  if (next.daysAhead < 7) {
    return dayLabels[next.day];
  }
  return `${dayLabels[next.day]}, ${formatShortDate(next.date)},`;
}

/**
 * Formuliert den Status einer Filiale als kurzen deutschen Text.
 * @param status Status der Filiale
 * @returns Text, z. B. "Geöffnet bis 12:00 Uhr (Heiligabend)" oder
 *          "Feiertag (Ostermontag) · öffnet morgen um 6:00 Uhr"
 */
export function describeShopStatus(status: ShopStatus): string {
  if (status.open) {
    const suffix = status.specialDay ? ` (${status.specialDay})` : '';
    return `Geöffnet bis ${formatMinutes(status.closesAt)}${suffix}`;
  }

  let prefix = 'Geschlossen';
  if (status.holiday) {
    prefix = `Feiertag (${status.holiday})`;
  } else if (status.specialDay) {
    prefix = `Geschlossen (${status.specialDay})`;
  }

  if (!status.nextOpening) {
    return prefix;
  }

  return `${prefix} · öffnet ${describeWhen(status.nextOpening)} um ${formatMinutes(status.nextOpening.opensAt)}`;
}

/**
 * Liefert die Sondertage, die ab heute innerhalb der angegebenen Anzahl Tage liegen
 * und an denen tatsächlich die abweichenden Zeiten gelten (nicht an Sonn- oder Feiertagen).
 * @param today Heutiges Datum
 * @param daysAhead Vorlauf in Tagen; heute zählt mit
 * @returns Anstehende Sondertage, nach Datum sortiert
 */
export function getUpcomingSpecialDays(today: CalendarDate, daysAhead: number): SpecialDayRule[] {
  return specialDays
    .map((rule) => {
      // Nächstes Vorkommen: dieses Jahr, oder nächstes Jahr, falls schon vorbei.
      let date: CalendarDate = { year: today.year, month: rule.month, day: rule.day };
      if (daysBetween(today, date) < 0) {
        date = { ...date, year: today.year + 1 };
      }
      return { rule, date, offset: daysBetween(today, date) };
    })
    .filter(({ date, offset }) => offset <= daysAhead && getDayRule(date).specialDay !== undefined)
    .sort((first, second) => first.offset - second.offset)
    .map(({ rule }) => rule);
}

/**
 * Beschreibt Sondertage für die Anzeige bei den Öffnungszeiten.
 * @param rules Anzuzeigende Sondertage
 * @returns Text, z. B. "Heiligabend (24.12.) und Silvester (31.12.): wie samstags"
 *          oder undefined, wenn keine Sondertage übergeben wurden
 */
export function describeSpecialDays(rules: readonly SpecialDayRule[]): string | undefined {
  if (rules.length === 0) {
    return undefined;
  }

  // Sondertage nach geltendem Wochentag gruppieren, z. B. alle "wie samstags".
  const groups = new Map<DayKey, string[]>();
  for (const rule of rules) {
    const names = groups.get(rule.hoursLike) ?? [];
    names.push(`${rule.name} (${rule.day}.${rule.month}.)`);
    groups.set(rule.hoursLike, names);
  }

  return [...groups.entries()]
    .map(([day, names]) => `${names.join(' und ')}: wie ${dayLabels[day].toLowerCase()}s`)
    .join('; ');
}
