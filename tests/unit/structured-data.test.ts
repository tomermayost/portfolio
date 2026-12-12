import { describe, expect, it } from 'vitest';
import { buildLandingStructuredData } from '@/lib/structured-data';

describe('landing structured data', () => {
  const data = buildLandingStructuredData({
    locale: 'he',
    pageUrl: 'https://example.test/portfolio/he/',
    homeUrl: 'https://example.test/portfolio/he/',
    imageUrl: 'https://example.test/portfolio/images/about/tomer.webp',
    description: 'desc',
  });
  const person = data['@graph'].find((node) => node['@type'] === 'Person') as Record<string, unknown>;

  it('names the person in both languages', () => {
    expect(person.name).toBe('תומר מיוסט');
    expect(person.alternateName).toEqual(['Tomer Mayost']);
  });

  it('links to LinkedIn and GitHub', () => {
    expect(person.sameAs).toEqual([
      'https://www.linkedin.com/in/tomer-mayost/',
      'https://github.com/tomermayost',
    ]);
  });

  it('exposes no phone number or address', () => {
    expect(person).not.toHaveProperty('telephone');
    expect(person).not.toHaveProperty('address');
  });
});
