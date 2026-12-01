// Kalenderdatum ohne Uhrzeit und Zeitzone, mit einfachen Rechenfunktionen.
// Intern wird mit UTC gerechnet, damit Sommer-/Winterzeit keine Rolle spielt.

import { allDayKeys, type AnyDayKey } from './days';

export interface CalendarDate {
  year: number;
  month: number;
  day: number;
}

/**
 * Wandelt ein Kalenderdatum in ein Date-Objekt (Mitternacht UTC) um.
 * @param date Kalenderdatum
 * @returns Date-Objekt für Berechnungen
 */
function toUtcDate(date: CalendarDate): Date {
  return new Date(Date.UTC(date.year, date.month - 1, date.day));
}

/**
 * Wandelt ein Date-Objekt (UTC) zurück in ein Kalenderdatum.
 * @param date Date-Objekt
 * @returns Kalenderdatum
 */
function fromUtcDate(date: Date): CalendarDate {
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate() };
}

/**
 * Addiert eine Anzahl von Tagen zu einem Kalenderdatum.
 * @param date Ausgangsdatum
 * @param days Anzahl der Tage (auch negativ möglich)
 * @returns Neues Kalenderdatum
 */
export function addDays(date: CalendarDate, days: number): CalendarDate {
  const result = toUtcDate(date);
  result.setUTCDate(result.getUTCDate() + days);
  return fromUtcDate(result);
}

/**
 * Berechnet die Anzahl der Tage zwischen zwei Kalenderdaten.
 * @param from Startdatum
 * @param to Zieldatum
 * @returns Tage von "from" bis "to" (negativ, wenn "to" davor liegt)
 */
export function daysBetween(from: CalendarDate, to: CalendarDate): number {
  return Math.round((toUtcDate(to).getTime() - toUtcDate(from).getTime()) / 86_400_000);
}

/**
 * Ermittelt den Wochentag eines Kalenderdatums.
 * @param date Kalenderdatum
 * @returns Wochentag, z. B. "mon"
 */
export function getWeekday(date: CalendarDate): AnyDayKey {
  return allDayKeys[toUtcDate(date).getUTCDay()];
}

/**
 * Berechnet die ISO-Kalenderwoche (Woche beginnt montags, KW 1 enthält den ersten Donnerstag).
 * @param date Kalenderdatum
 * @returns Kalenderwoche (1–53)
 */
export function getIsoWeek(date: CalendarDate): number {
  const utc = toUtcDate(date);
  // Auf den Donnerstag derselben Woche verschieben, dieser bestimmt das Jahr der Woche.
  const weekday = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() + 4 - weekday);
  const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1));
  return Math.ceil(((utc.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7);
}

/**
 * Erzeugt einen Schlüssel im Format JJJJ-MM-TT, z. B. für Nachschlagetabellen.
 * @param date Kalenderdatum
 * @returns Datum als ISO-Text
 */
export function toIsoDate(date: CalendarDate): string {
  const month = String(date.month).padStart(2, '0');
  const day = String(date.day).padStart(2, '0');
  return `${date.year}-${month}-${day}`;
}

/**
 * Formatiert ein Datum in deutscher Kurzform ohne Jahr.
 * @param date Kalenderdatum
 * @returns Datum, z. B. "28.12."
 */
export function formatShortDate(date: CalendarDate): string {
  return `${date.day}.${date.month}.`;
}
