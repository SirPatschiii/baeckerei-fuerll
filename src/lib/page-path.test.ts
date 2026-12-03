// Tests für die Umwandlung von Astro-Pfaden in öffentliche Adressen.
import { describe, expect, it } from 'vitest';
import { toPublicPath } from './page-path';

describe('toPublicPath', () => {
  it('entfernt .html (Build mit build.format "file")', () => {
    expect(toPublicPath('/brotkalender.html')).toBe('/brotkalender');
    expect(toPublicPath('/ueber-uns.html')).toBe('/ueber-uns');
  });

  it('macht aus der Startseite "/"', () => {
    expect(toPublicPath('/index.html')).toBe('/');
    expect(toPublicPath('/index')).toBe('/');
    expect(toPublicPath('/')).toBe('/');
    expect(toPublicPath('')).toBe('/');
  });

  it('lässt Pfade aus dem Dev-Server unverändert', () => {
    expect(toPublicPath('/brotkalender')).toBe('/brotkalender');
  });

  it('entfernt einen abschließenden Schrägstrich', () => {
    expect(toPublicPath('/brotkalender/')).toBe('/brotkalender');
  });
});
