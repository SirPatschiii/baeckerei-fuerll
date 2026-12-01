// Tests für Öffnungsstatus, nächsten Öffnungstag und die Überschrift von "Heute frisch im Regal".

import { describe, expect, it } from 'vitest';
import { getBerlinMoment } from './berlin-time';
import { getIsoWeek, type CalendarDate } from './calendar-date';
import {
  describeShelfDay,
  describeShopStatus,
  describeSpecialDays,
  findNextOpeningDate,
  getDayRule,
  getShopStatus,
  getUpcomingSpecialDays,
  isOpeningDate,
  type OpeningPeriod,
} from './opening-hours';

// Öffnungszeiten des Hauptgeschäfts Hüffenhardt.
const hueffenhardt: OpeningPeriod[] = [
  { days: ['mon', 'tue', 'wed', 'thu', 'fri'], opens: '06:00', closes: '12:00' },
  { days: ['mon', 'tue', 'wed', 'thu', 'fri'], opens: '14:30', closes: '17:00' },
  { days: ['sat'], opens: '06:30', closes: '12:00' },
];

/**
 * Liefert den Status des Hauptgeschäfts zu einer Ortszeit in Berlin.
 * @param isoWithOffset Zeitpunkt mit Zeitzonen-Angabe, z. B. "2026-12-01T10:00:00+01:00"
 * @returns Statustext
 */
function statusAt(isoWithOffset: string): string {
  const moment = getBerlinMoment(new Date(isoWithOffset));
  return describeShopStatus(getShopStatus(hueffenhardt, moment));
}

describe('getBerlinMoment', () => {
  it('rechnet in deutscher Ortszeit, auch über den Jahreswechsel', () => {
    const moment = getBerlinMoment(new Date('2026-12-31T23:30:00Z'));
    expect(moment.date).toEqual({ year: 2027, month: 1, day: 1 });
    expect(moment.day).toBe('fri');
    expect(moment.minutes).toBe(30);
  });

  it('berücksichtigt die Sommerzeit', () => {
    expect(getBerlinMoment(new Date('2026-07-01T04:00:00Z')).minutes).toBe(6 * 60);
  });
});

describe('getIsoWeek', () => {
  it.each<[CalendarDate, number]>([
    [{ year: 2026, month: 12, day: 31 }, 53],
    [{ year: 2027, month: 1, day: 1 }, 53],
    [{ year: 2027, month: 1, day: 4 }, 1],
    [{ year: 2026, month: 12, day: 1 }, 49],
  ])('%o liegt in KW %i', (date, week) => {
    expect(getIsoWeek(date)).toBe(week);
  });
});

describe('Öffnungsstatus', () => {
  it('ist an einem normalen Werktag geöffnet', () => {
    expect(statusAt('2026-12-01T10:00:00+01:00')).toBe('Geöffnet bis 12:00 Uhr');
  });

  it('nennt die Öffnung am Nachmittag während der Mittagspause', () => {
    expect(statusAt('2026-12-01T13:00:00+01:00')).toBe('Geschlossen · öffnet heute um 14:30 Uhr');
  });

  it('verweist am Abend auf den nächsten Morgen', () => {
    expect(statusAt('2026-12-01T19:30:00+01:00')).toBe('Geschlossen · öffnet morgen um 6:00 Uhr');
  });

  it('ist an Feiertagen geschlossen und nennt den Feiertag', () => {
    expect(statusAt('2026-04-06T10:00:00+02:00')).toBe('Feiertag (Ostermontag) · öffnet morgen um 6:00 Uhr');
  });

  it('überspringt Weihnachten und den Sonntag', () => {
    // Heiligabend 2026 ist ein Donnerstag, danach folgen zwei Feiertage und ein Sonntag.
    expect(statusAt('2026-12-24T18:00:00+01:00')).toBe('Geschlossen (Heiligabend) · öffnet Montag um 6:00 Uhr');
    expect(statusAt('2026-12-25T10:00:00+01:00')).toBe(
      'Feiertag (1. Weihnachtsfeiertag) · öffnet Montag um 6:00 Uhr',
    );
  });

  it('öffnet nicht an einem Feiertag, der auf einen Werktag folgt', () => {
    // Himmelfahrt 2026 ist Donnerstag, 14.05.
    expect(statusAt('2026-05-13T19:00:00+02:00')).toBe('Geschlossen · öffnet Freitag um 6:00 Uhr');
  });
});

describe('Sondertage (Heiligabend und Silvester wie samstags)', () => {
  it('öffnet an Heiligabend zur Samstagszeit', () => {
    expect(statusAt('2026-12-24T06:15:00+01:00')).toBe('Geschlossen (Heiligabend) · öffnet heute um 6:30 Uhr');
    expect(statusAt('2026-12-24T10:00:00+01:00')).toBe('Geöffnet bis 12:00 Uhr (Heiligabend)');
  });

  it('nennt am Vorabend die Samstags-Öffnungszeit', () => {
    expect(statusAt('2026-12-23T19:00:00+01:00')).toBe('Geschlossen · öffnet morgen um 6:30 Uhr');
  });

  it('überspringt nach Silvester Neujahr', () => {
    // Silvester 2026 ist ein Donnerstag, Neujahr ein Freitag (Feiertag).
    expect(statusAt('2026-12-31T15:00:00+01:00')).toBe('Geschlossen (Silvester) · öffnet Samstag um 6:30 Uhr');
  });

  it('bleibt geschlossen, wenn Heiligabend auf einen Sonntag fällt', () => {
    expect(getDayRule({ year: 2028, month: 12, day: 24 })).toEqual({ hoursDay: 'sun' });
    expect(isOpeningDate({ year: 2028, month: 12, day: 24 })).toBe(false);
  });

});

describe('Hinweis auf Sondertage (4 Wochen Vorlauf)', () => {
  /**
   * Liefert den Hinweistext, wie er an einem bestimmten Datum angezeigt würde.
   * @param date Heutiges Datum
   * @returns Hinweistext oder undefined, wenn kein Hinweis erscheint
   */
  function noticeOn(date: CalendarDate): string | undefined {
    return describeSpecialDays(getUpcomingSpecialDays(date, 28));
  }

  it('erscheint nicht früher als 4 Wochen vor Heiligabend', () => {
    expect(noticeOn({ year: 2026, month: 7, day: 1 })).toBeUndefined();
    expect(noticeOn({ year: 2026, month: 11, day: 25 })).toBeUndefined();
  });

  it('erscheint genau 4 Wochen vorher, zunächst nur für Heiligabend', () => {
    expect(noticeOn({ year: 2026, month: 11, day: 26 })).toBe('Heiligabend (24.12.): wie samstags');
  });

  it('nennt beide Tage, sobald auch Silvester in Reichweite ist', () => {
    expect(noticeOn({ year: 2026, month: 12, day: 4 })).toBe(
      'Heiligabend (24.12.) und Silvester (31.12.): wie samstags',
    );
  });

  it('nennt nach Heiligabend nur noch Silvester und verschwindet an Neujahr', () => {
    expect(noticeOn({ year: 2026, month: 12, day: 25 })).toBe('Silvester (31.12.): wie samstags');
    expect(noticeOn({ year: 2026, month: 12, day: 31 })).toBe('Silvester (31.12.): wie samstags');
    expect(noticeOn({ year: 2027, month: 1, day: 1 })).toBeUndefined();
  });

  it('entfällt, wenn die Sondertage auf einen Sonntag fallen', () => {
    // 2028 fallen Heiligabend und Silvester auf einen Sonntag.
    expect(noticeOn({ year: 2028, month: 12, day: 1 })).toBeUndefined();
  });
});

describe('findNextOpeningDate', () => {
  it('liefert das Startdatum, wenn an diesem Tag geöffnet ist', () => {
    const date = { year: 2026, month: 12, day: 1 };
    expect(findNextOpeningDate(date, true)).toEqual(date);
  });

  it('überspringt Sonntag und Feiertage', () => {
    expect(findNextOpeningDate({ year: 2026, month: 12, day: 25 }, true)).toEqual({
      year: 2026,
      month: 12,
      day: 28,
    });
  });
});

describe('describeShelfDay', () => {
  it('nennt den heutigen Tag, wenn geöffnet ist', () => {
    const today = { year: 2026, month: 12, day: 1 };
    expect(describeShelfDay(today, today)).toBe('Heute, am Dienstag, gibt es zusätzlich:');
  });

  it('verweist sonntags auf Montag', () => {
    expect(describeShelfDay({ year: 2026, month: 12, day: 6 }, { year: 2026, month: 12, day: 7 })).toBe(
      'Sonntags haben wir geschlossen. Morgen, am Montag, gibt es zusätzlich:',
    );
  });

  it('nennt an Feiertagen den Feiertag und das Datum des nächsten Öffnungstags', () => {
    expect(describeShelfDay({ year: 2026, month: 12, day: 25 }, { year: 2026, month: 12, day: 28 })).toBe(
      'Heute ist Feiertag (1. Weihnachtsfeiertag), da haben wir geschlossen. Am Montag, 28.12., gibt es zusätzlich:',
    );
  });
});
