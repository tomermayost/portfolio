import { he } from '@/data/i18n/he';
import { en } from '@/data/i18n/en';
import type { Locale } from '@/lib/schema';

export type Translations = typeof he | typeof en;

export function getTranslations(locale: Locale): Translations {
  return locale === 'en' ? en : he;
}

export function getDir(locale: Locale): 'rtl' | 'ltr' {
  return locale === 'he' ? 'rtl' : 'ltr';
}

export function isValidLocale(value: string): value is Locale {
  return value === 'he' || value === 'en';
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === 'he' ? 'en' : 'he';
}

export function getTextDir(text: string): 'rtl' | 'ltr' {
  return /[\u0590-\u05FF]/.test(text) ? 'rtl' : 'ltr';
}
