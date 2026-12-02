// Tests für die Logik des Hell/Dunkel-Umschalters.
import { describe, expect, it } from 'vitest';
import { getChoiceAfterToggle, parseStoredTheme, resolveTheme } from './theme';

describe('parseStoredTheme', () => {
  it('akzeptiert nur light und dark', () => {
    expect(parseStoredTheme('light')).toBe('light');
    expect(parseStoredTheme('dark')).toBe('dark');
    expect(parseStoredTheme(null)).toBeNull();
    expect(parseStoredTheme('blau')).toBeNull();
  });
});

describe('resolveTheme', () => {
  it('folgt ohne Wahl dem System', () => {
    expect(resolveTheme(null, true)).toBe('dark');
    expect(resolveTheme(null, false)).toBe('light');
  });

  it('bevorzugt die gespeicherte Wahl', () => {
    expect(resolveTheme('light', true)).toBe('light');
    expect(resolveTheme('dark', false)).toBe('dark');
  });
});

describe('getChoiceAfterToggle', () => {
  it('speichert die Wahl, wenn sie vom System abweicht', () => {
    expect(getChoiceAfterToggle('light', false)).toBe('dark');
    expect(getChoiceAfterToggle('dark', true)).toBe('light');
  });

  it('löscht die Wahl, wenn sie dem System entspricht', () => {
    expect(getChoiceAfterToggle('dark', false)).toBeNull();
    expect(getChoiceAfterToggle('light', true)).toBeNull();
  });
});
