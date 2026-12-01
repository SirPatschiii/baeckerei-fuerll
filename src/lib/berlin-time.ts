// Ermittlung von Wochentag, Uhrzeit und Kalenderwoche in deutscher Ortszeit,
// unabhängig von der Zeitzone des Geräts, auf dem die Seite angezeigt wird.

import { allDayKeys, type AnyDayKey } from './days';

export interface BerlinMoment {
  day: AnyDayKey;
  minutes: number;
  isoWeek: number;
}

const berlinFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Berlin',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  hour: 'numeric',
  minute: 'numeric',
  hourCycle: 'h23',
});

/**
 * Wandelt eine Uhrzeit im Format HH:MM in Minuten seit Mitternacht um.
 * @param time Uhrzeit, z. B. "14:30"
 * @returns Minuten seit Mitternacht, z. B. 870
 */
export function timeToMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

/**
 * Berechnet die ISO-Kalenderwoche (Woche beginnt montags, KW 1 enthält den ersten Donnerstag).
 * @param year Jahr
 * @param month Monat (1–12)
 * @param day Tag des Monats
 * @returns Kalenderwoche (1–53)
 */
export function getIsoWeek(year: number, month: number, day: number): number {
  const date = new Date(Date.UTC(year, month - 1, day));
  // Auf den Donnerstag derselben Woche verschieben, dieser bestimmt das Jahr der Woche.
  const weekday = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - weekday);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  return Math.ceil(((date.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7);
}

/**
 * Liefert Wochentag, Uhrzeit und Kalenderwoche eines Zeitpunkts in deutscher Ortszeit.
 * @param date Zeitpunkt, standardmäßig jetzt
 * @returns Wochentag, Minuten seit Mitternacht und ISO-Kalenderwoche
 */
export function getBerlinMoment(date: Date = new Date()): BerlinMoment {
  const parts = Object.fromEntries(
    berlinFormatter.formatToParts(date).map((part) => [part.type, part.value]),
  ) as Record<string, string>;

  const year = Number(parts.year);
  const month = Number(parts.month);
  const dayOfMonth = Number(parts.day);
  const weekdayIndex = new Date(Date.UTC(year, month - 1, dayOfMonth)).getUTCDay();

  return {
    day: allDayKeys[weekdayIndex],
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
    isoWeek: getIsoWeek(year, month, dayOfMonth),
  };
}

/**
 * Formatiert Minuten seit Mitternacht als deutsche Uhrzeit.
 * @param minutes Minuten seit Mitternacht
 * @returns Uhrzeit, z. B. "6:30 Uhr"
 */
export function formatMinutes(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = String(minutes % 60).padStart(2, '0');
  return `${hours}:${rest} Uhr`;
}
