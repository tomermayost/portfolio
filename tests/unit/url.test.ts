import { describe, expect, it } from 'vitest';
import {
  alternateCanonicalPath,
  canonicalPath,
  localizePath,
  normalizeBase,
  stripBase,
  switchLocalePath,
  withBase,
} from '@/lib/url';

describe('url helpers', () => {
  it('normalizes base paths consistently', () => {
    expect(normalizeBase('/')).toBe('/');
    expect(normalizeBase('')).toBe('/');
    expect(normalizeBase('/portfolio')).toBe('/portfolio/');
    expect(normalizeBase('portfolio/')).toBe('/portfolio/');
    expect(normalizeBase('/portfolio/')).toBe('/portfolio/');
  });

  it('prefixes internal paths with base and preserves external URLs', () => {
    expect(withBase('/he/freelance', '/')).toBe('/he/freelance');
    expect(withBase('/he/freelance', '/portfolio/')).toBe('/portfolio/he/freelance');
    expect(withBase('/', '/portfolio/')).toBe('/portfolio/');
    expect(withBase('https://github.com/tomermayost', '/portfolio/')).toBe(
      'https://github.com/tomermayost',
    );
    expect(withBase('mailto:tmayost@gmail.com', '/portfolio/')).toBe('mailto:tmayost@gmail.com');
  });

  it('strips base path accurately', () => {
    expect(stripBase('/he/employers', '/')).toBe('/he/employers');
    expect(stripBase('he/employers', '/')).toBe('/he/employers');
    expect(stripBase('/portfolio', '/portfolio/')).toBe('/');
    expect(stripBase('/portfolio/', '/portfolio/')).toBe('/');
    expect(stripBase('/portfolio/en/projects/pdf2musescore', '/portfolio/')).toBe(
      '/en/projects/pdf2musescore',
    );
    expect(stripBase('/other/path', '/portfolio/')).toBe('/other/path');
  });

  it('localizes paths and switches locales while preserving route', () => {
    expect(localizePath('he', '', '/')).toBe('/he/');
    expect(localizePath('en', 'freelance', '/portfolio/')).toBe('/portfolio/en/freelance/');
    expect(localizePath('he', 'projects/core-surge/', '/portfolio/')).toBe('/portfolio/he/projects/core-surge/');
    expect(switchLocalePath('/', 'en', '/')).toBe('/en/');
    expect(switchLocalePath('/he', 'en', '/')).toBe('/en/');
    expect(switchLocalePath('/portfolio/en/', 'he', '/portfolio/')).toBe('/portfolio/he/');
    expect(switchLocalePath('/he/freelance', 'en', '/')).toBe('/en/freelance/');
    expect(switchLocalePath('/portfolio/en/projects/core-surge', 'he', '/portfolio/')).toBe(
      '/portfolio/he/projects/core-surge/',
    );
    expect(switchLocalePath('/portfolio/he/projects/core-surge/', 'en', '/portfolio/')).toBe(
      '/portfolio/en/projects/core-surge/',
    );
    expect(switchLocalePath('/custom', 'he', '/')).toBe('/he/custom/');
  });
});

describe('canonical paths', () => {
  it('points the root page at the English landing page', () => {
    expect(canonicalPath('/portfolio/', '/portfolio/')).toBe('/en/');
    expect(canonicalPath('/portfolio', '/portfolio/')).toBe('/en/');
    expect(canonicalPath('/', '/')).toBe('/en/');
  });

  it('adds a trailing slash and strips the base', () => {
    expect(canonicalPath('/portfolio/he', '/portfolio/')).toBe('/he/');
    expect(canonicalPath('/portfolio/en/projects/pdf2musescore/', '/portfolio/')).toBe(
      '/en/projects/pdf2musescore/',
    );
  });

  it('maps a page to its other-language twin', () => {
    expect(alternateCanonicalPath('/portfolio/', 'he', '/portfolio/')).toBe('/he/');
    expect(alternateCanonicalPath('/portfolio/', 'en', '/portfolio/')).toBe('/en/');
    expect(alternateCanonicalPath('/portfolio/he/projects/core-surge/', 'en', '/portfolio/')).toBe(
      '/en/projects/core-surge/',
    );
    expect(alternateCanonicalPath('/portfolio/en/', 'he', '/portfolio/')).toBe('/he/');
  });
});
