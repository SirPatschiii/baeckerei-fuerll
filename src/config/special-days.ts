// Jährlich wiederkehrende Sondertage mit abweichenden Öffnungszeiten.
// "hoursLike" gibt an, welche regulären Öffnungszeiten an diesem Tag gelten.
// Fällt ein Sondertag auf einen Sonntag oder gesetzlichen Feiertag, bleibt geschlossen.

import type { DayKey } from '../lib/days';

export interface SpecialDayRule {
  name: string;
  month: number;
  day: number;
  hoursLike: DayKey;
}

// Wie viele Tage vor einem Sondertag der Hinweis bei den Öffnungszeiten erscheint.
export const specialDayNoticeDaysAhead = 28;

export const specialDays: SpecialDayRule[] = [
  { name: 'Heiligabend', month: 12, day: 24, hoursLike: 'sat' },
  { name: 'Silvester', month: 12, day: 31, hoursLike: 'sat' },
];
