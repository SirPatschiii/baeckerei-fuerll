// Gesetzliche Feiertage in Baden-Württemberg (beide Filialen liegen dort).
// An diesen Tagen sind die Geschäfte geschlossen.

import { addDays, toIsoDate, type CalendarDate } from './calendar-date';

/**
 * Berechnet das Datum des Ostersonntags nach der gregorianischen Osterformel
 * (Algorithmus nach Meeus/Jones/Butcher).
 * @param year Jahr
 * @returns Datum des Ostersonntags
 */
export function getEasterSunday(year: number): CalendarDate {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;

  return { year, month, day };
}

const holidayCache = new Map<number, Map<string, string>>();

/**
 * Liefert alle gesetzlichen Feiertage in Baden-Württemberg für ein Jahr.
 * @param year Jahr
 * @returns Zuordnung von Datum (JJJJ-MM-TT) zu Feiertagsname
 */
export function getHolidays(year: number): Map<string, string> {
  const cached = holidayCache.get(year);
  if (cached) {
    return cached;
  }

  const easter = getEasterSunday(year);
  const fixed = (month: number, day: number): CalendarDate => ({ year, month, day });

  const holidays: [CalendarDate, string][] = [
    [fixed(1, 1), 'Neujahr'],
    [fixed(1, 6), 'Heilige Drei Könige'],
    [addDays(easter, -2), 'Karfreitag'],
    [easter, 'Ostersonntag'],
    [addDays(easter, 1), 'Ostermontag'],
    [fixed(5, 1), 'Tag der Arbeit'],
    [addDays(easter, 39), 'Christi Himmelfahrt'],
    [addDays(easter, 49), 'Pfingstsonntag'],
    [addDays(easter, 50), 'Pfingstmontag'],
    [addDays(easter, 60), 'Fronleichnam'],
    [fixed(10, 3), 'Tag der Deutschen Einheit'],
    [fixed(11, 1), 'Allerheiligen'],
    [fixed(12, 25), '1. Weihnachtsfeiertag'],
    [fixed(12, 26), '2. Weihnachtsfeiertag'],
  ];

  const result = new Map(holidays.map(([date, name]) => [toIsoDate(date), name]));
  holidayCache.set(year, result);
  return result;
}

/**
 * Prüft, ob ein Datum ein gesetzlicher Feiertag in Baden-Württemberg ist.
 * @param date Kalenderdatum
 * @returns Name des Feiertags oder undefined
 */
export function getHoliday(date: CalendarDate): string | undefined {
  return getHolidays(date.year).get(toIsoDate(date));
}
