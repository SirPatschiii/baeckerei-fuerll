// Logik rund um Öffnungszeiten: Ist eine Filiale gerade geöffnet, wann öffnet sie wieder?

import { allDayKeys, dayLabels, type AnyDayKey, type DayKey } from './days';
import { formatMinutes, timeToMinutes, type BerlinMoment } from './berlin-time';

export interface OpeningPeriod {
  days: DayKey[];
  opens: string;
  closes: string;
}

export type ShopStatus =
  | { open: true; closesAt: number }
  | { open: false; nextOpening: { day: AnyDayKey; opensAt: number; isToday: boolean } | null };

/**
 * Liefert alle Öffnungszeiträume eines Tages, aufsteigend nach Öffnungszeit sortiert.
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
 * Ermittelt, ob eine Filiale zum angegebenen Zeitpunkt geöffnet ist
 * und wann sie andernfalls als Nächstes öffnet.
 * Feiertage werden nicht berücksichtigt.
 * @param periods Öffnungszeiten der Filiale
 * @param moment Zeitpunkt in deutscher Ortszeit
 * @returns Status der Filiale
 */
export function getShopStatus(periods: OpeningPeriod[], moment: BerlinMoment): ShopStatus {
  const today = getPeriodsForDay(periods, moment.day);
  const current = today.find((period) => moment.minutes >= period.opens && moment.minutes < period.closes);

  if (current) {
    return { open: true, closesAt: current.closes };
  }

  const laterToday = today.find((period) => period.opens > moment.minutes);
  if (laterToday) {
    return { open: false, nextOpening: { day: moment.day, opensAt: laterToday.opens, isToday: true } };
  }

  // Die folgenden sieben Tage nach dem nächsten Öffnungszeitraum durchsuchen.
  const todayIndex = allDayKeys.indexOf(moment.day);
  for (let offset = 1; offset <= 7; offset++) {
    const day = allDayKeys[(todayIndex + offset) % 7];
    const [first] = getPeriodsForDay(periods, day);
    if (first) {
      return { open: false, nextOpening: { day, opensAt: first.opens, isToday: false } };
    }
  }

  return { open: false, nextOpening: null };
}

/**
 * Formuliert den Status einer Filiale als kurzen deutschen Text.
 * @param status Status der Filiale
 * @param moment Zeitpunkt, auf den sich der Status bezieht
 * @returns Text, z. B. "Geöffnet bis 12:00 Uhr" oder "Geschlossen · öffnet Montag um 6:00 Uhr"
 */
export function describeShopStatus(status: ShopStatus, moment: BerlinMoment): string {
  if (status.open) {
    return `Geöffnet bis ${formatMinutes(status.closesAt)}`;
  }

  if (!status.nextOpening) {
    return 'Geschlossen';
  }

  const { day, opensAt, isToday } = status.nextOpening;
  const tomorrow = allDayKeys[(allDayKeys.indexOf(moment.day) + 1) % 7];
  const when = isToday ? 'heute' : day === tomorrow ? 'morgen' : dayLabels[day];

  return `Geschlossen · öffnet ${when} um ${formatMinutes(opensAt)}`;
}
