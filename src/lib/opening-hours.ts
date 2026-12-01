// Logik rund um Öffnungszeiten: Ist eine Filiale gerade geöffnet, wann öffnet sie wieder?
// Gesetzliche Feiertage in Baden-Württemberg gelten als Schließtage.

import { addDays, formatShortDate, getWeekday, toIsoDate, type CalendarDate } from './calendar-date';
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
  | { open: true; closesAt: number }
  | { open: false; holiday?: string; nextOpening: NextOpening | null };

// Wie weit im Voraus nach der nächsten Öffnung gesucht wird (deckt z. B. Weihnachten bis Neujahr ab).
const SEARCH_DAYS = 14;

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
 * Prüft, ob die Bäckerei an einem Datum grundsätzlich geöffnet hat
 * (Montag bis Samstag und kein gesetzlicher Feiertag).
 * @param date Kalenderdatum
 * @returns true an regulären Öffnungstagen
 */
export function isOpeningDate(date: CalendarDate): boolean {
  return isOpeningDay(getWeekday(date)) && getHoliday(date) === undefined;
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
  const holiday = getHoliday(moment.date);

  if (!holiday) {
    const today = getPeriodsForDay(periods, moment.day);
    const current = today.find((period) => moment.minutes >= period.opens && moment.minutes < period.closes);
    if (current) {
      return { open: true, closesAt: current.closes };
    }

    const laterToday = today.find((period) => period.opens > moment.minutes);
    if (laterToday) {
      return {
        open: false,
        nextOpening: { date: moment.date, day: moment.day, opensAt: laterToday.opens, daysAhead: 0 },
      };
    }
  }

  for (let offset = 1; offset <= SEARCH_DAYS; offset++) {
    const date = addDays(moment.date, offset);
    if (getHoliday(date)) {
      continue;
    }

    const day = getWeekday(date);
    const [first] = getPeriodsForDay(periods, day);
    if (first) {
      return { open: false, holiday, nextOpening: { date, day, opensAt: first.opens, daysAhead: offset } };
    }
  }

  return { open: false, holiday, nextOpening: null };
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
 * @returns Text, z. B. "Geöffnet bis 12:00 Uhr" oder "Feiertag (Ostermontag) · öffnet morgen um 6:00 Uhr"
 */
export function describeShopStatus(status: ShopStatus): string {
  if (status.open) {
    return `Geöffnet bis ${formatMinutes(status.closesAt)}`;
  }

  const prefix = status.holiday ? `Feiertag (${status.holiday})` : 'Geschlossen';
  if (!status.nextOpening) {
    return prefix;
  }

  return `${prefix} · öffnet ${describeWhen(status.nextOpening)} um ${formatMinutes(status.nextOpening.opensAt)}`;
}
