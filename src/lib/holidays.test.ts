// Tests für die Feiertagsberechnung in Baden-Württemberg.

import { describe, expect, it } from 'vitest';
import { getEasterSunday, getHoliday, getHolidays } from './holidays';

describe('getEasterSunday', () => {
  it.each([
    [2019, 4, 21],
    [2024, 3, 31],
    [2025, 4, 20],
    [2026, 4, 5],
    [2027, 3, 28],
    [2038, 4, 25],
  ])('berechnet Ostern %i korrekt', (year, month, day) => {
    expect(getEasterSunday(year)).toEqual({ year, month, day });
  });
});

describe('getHolidays', () => {
  it('liefert alle Feiertage 2026 in Baden-Württemberg', () => {
    expect([...getHolidays(2026).entries()]).toEqual([
      ['2026-01-01', 'Neujahr'],
      ['2026-01-06', 'Heilige Drei Könige'],
      ['2026-04-03', 'Karfreitag'],
      ['2026-04-05', 'Ostersonntag'],
      ['2026-04-06', 'Ostermontag'],
      ['2026-05-01', 'Tag der Arbeit'],
      ['2026-05-14', 'Christi Himmelfahrt'],
      ['2026-05-24', 'Pfingstsonntag'],
      ['2026-05-25', 'Pfingstmontag'],
      ['2026-06-04', 'Fronleichnam'],
      ['2026-10-03', 'Tag der Deutschen Einheit'],
      ['2026-11-01', 'Allerheiligen'],
      ['2026-12-25', '1. Weihnachtsfeiertag'],
      ['2026-12-26', '2. Weihnachtsfeiertag'],
    ]);
  });
});

describe('getHoliday', () => {
  it('erkennt Feiertage', () => {
    expect(getHoliday({ year: 2027, month: 1, day: 6 })).toBe('Heilige Drei Könige');
  });

  it('liefert undefined für normale Tage und Heiligabend', () => {
    expect(getHoliday({ year: 2026, month: 12, day: 1 })).toBeUndefined();
    expect(getHoliday({ year: 2026, month: 12, day: 24 })).toBeUndefined();
  });
});
