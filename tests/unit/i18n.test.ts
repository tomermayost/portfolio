import { describe, expect, it } from 'vitest';
import { getAlternateLocale, getDir, getTextDir, getTranslations, isValidLocale } from '@/lib/i18n';
import { he } from '@/data/i18n/he';
import { en } from '@/data/i18n/en';

function collectKeys(obj: unknown, prefix = ''): string[] {
  if (Array.isArray(obj)) {
    return [prefix];
  }
  if (obj && typeof obj === 'object') {
    return Object.entries(obj as Record<string, unknown>).flatMap(([k, v]) =>
      collectKeys(v, prefix ? `${prefix}.${k}` : k),
    );
  }
  return [prefix];
}

describe('i18n helpers & parity', () => {
  it('resolves direction, alternate locale, and valid locales', () => {
    expect(getDir('he')).toBe('rtl');
    expect(getDir('en')).toBe('ltr');
    expect(getAlternateLocale('he')).toBe('en');
    expect(getAlternateLocale('en')).toBe('he');
    expect(isValidLocale('he')).toBe(true);
    expect(isValidLocale('en')).toBe(true);
    expect(isValidLocale('fr')).toBe(false);
    expect(getTextDir('6+')).toBe('ltr');
    expect(getTextDir('>90%')).toBe('ltr');
    expect(getTextDir('0-Downtime')).toBe('ltr');
    expect(getTextDir('מצטיין נשיא')).toBe('rtl');
  });

  it('returns the right dictionary per locale', () => {
    expect(getTranslations('he')).toBe(he);
    expect(getTranslations('en')).toBe(en);
  });

  it('maintains 100% key parity between Hebrew and English dictionaries', () => {
    const heKeys = collectKeys(he).sort();
    const enKeys = collectKeys(en).sort();
    expect(heKeys).toEqual(enKeys);
    expect(he.landing.process.steps).toHaveLength(en.landing.process.steps.length);
    expect(he.landing.services.items).toHaveLength(en.landing.services.items.length);
    expect(he.landing.faq.items).toHaveLength(en.landing.faq.items.length);
    expect(he.landing.engineering.toolbox).toHaveLength(en.landing.engineering.toolbox.length);
    expect(he.landing.faq.items.length).toBeGreaterThanOrEqual(5);
  });
});
