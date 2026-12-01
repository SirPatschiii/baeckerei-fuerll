// Ermittlung von Datum, Wochentag, Uhrzeit und Kalenderwoche in deutscher Ortszeit,
// unabhängig von der Zeitzone des Geräts, auf dem die Seite angezeigt wird.

import { getIsoWeek, getWeekday, type CalendarDate } from './calendar-date';
import type { AnyDayKey } from './days';

export interface BerlinMoment {
  date: CalendarDate;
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
 * Liefert Datum, Wochentag, Uhrzeit und Kalenderwoche eines Zeitpunkts in deutscher Ortszeit.
 * @param instant Zeitpunkt, standardmäßig jetzt
 * @returns Datum, Wochentag, Minuten seit Mitternacht und ISO-Kalenderwoche
 */
export function getBerlinMoment(instant: Date = new Date()): BerlinMoment {
  const parts = Object.fromEntries(
    berlinFormatter.formatToParts(instant).map((part) => [part.type, part.value]),
  ) as Record<string, string>;

  const date: CalendarDate = { year: Number(parts.year), month: Number(parts.month), day: Number(parts.day) };

  return {
    date,
    day: getWeekday(date),
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
    isoWeek: getIsoWeek(date),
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
