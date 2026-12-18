import { describe, expect, it } from 'vitest';
import { buildLandingStructuredData, buildProjectStructuredData } from '@/lib/structured-data';
import { getProjectBySlug } from '@/lib/projects';

describe('landing structured data', () => {
  const data = buildLandingStructuredData({
    locale: 'he',
    pageUrl: 'https://example.test/portfolio/he/',
    homeUrl: 'https://example.test/portfolio/',
    imageUrl: 'https://example.test/portfolio/images/about/tomer.webp',
    description: 'desc',
  });
  const person = data['@graph'].find((node) => node['@type'] === 'Person') as Record<string, unknown>;
  const website = data['@graph'].find((node) => node['@type'] === 'WebSite') as Record<string, unknown>;

  it('names the person in both languages', () => {
    expect(person.name).toBe('תומר מיוסט');
    expect(person.alternateName).toEqual(['Tomer Mayost']);
  });

  it('links to LinkedIn, GitHub, and Stack Overflow', () => {
    expect(person.sameAs).toEqual([
      'https://www.linkedin.com/in/tomer-mayost/',
      'https://github.com/tomermayost',
      'https://stackoverflow.com/users/tomer-mayost',
    ]);
  });

  it('declares bilingual WebSite alternate names for site-name resolution', () => {
    expect(website.name).toBe('תומר מיוסט | Tomer Mayost');
    expect(website.alternateName).toEqual(['Tomer Mayost', 'תומר מיוסט']);
  });

  it('supports English landing structured data with localized jobTitle', () => {
    const enData = buildLandingStructuredData({
      locale: 'en',
      pageUrl: 'https://example.test/portfolio/en/',
      homeUrl: 'https://example.test/portfolio/',
      imageUrl: 'https://example.test/portfolio/images/about/tomer.webp',
      description: 'en desc',
    });
    const enPerson = enData['@graph'].find((node) => node['@type'] === 'Person') as Record<string, unknown>;
    expect(enPerson.name).toBe('Tomer Mayost');
    expect(enPerson.jobTitle).toBe('Senior Independent Software Engineer');
    expect(enPerson.areaServed).toEqual(['Israel', 'Worldwide']);
    expect(Array.isArray(enPerson.knowsAbout)).toBe(true);
    expect(enPerson.knowsAbout).toContain('Playwright');
    expect(Array.isArray(enPerson.alumniOf)).toBe(true);
    expect(enPerson.alumniOf).toHaveLength(2);
  });

  it('exposes no phone number or address', () => {
    expect(person).not.toHaveProperty('telephone');
    expect(person).not.toHaveProperty('address');
  });

  it('exposes all 6 on-page services via Person.makesOffer Service nodes without LocalBusiness warnings', () => {
    const heOffers = person.makesOffer as Array<{ '@type': string; itemOffered: Record<string, unknown> }>;
    expect(heOffers).toHaveLength(6);
    expect(heOffers[0]?.['@type']).toBe('Offer');
    expect(heOffers[0]?.itemOffered['@type']).toBe('Service');
    expect(heOffers[0]?.itemOffered.name).toBe('מערכות ניהול לעסק');
    expect(heOffers[0]?.itemOffered.provider).toEqual({ '@id': 'https://example.test/portfolio/#person' });

    const enData = buildLandingStructuredData({
      locale: 'en',
      pageUrl: 'https://example.test/portfolio/en/',
      homeUrl: 'https://example.test/portfolio/',
      imageUrl: 'https://example.test/portfolio/images/about/tomer.webp',
      description: 'en desc',
    });
    const enPerson = enData['@graph'].find((node) => node['@type'] === 'Person') as Record<string, unknown>;
    const enOffers = enPerson.makesOffer as Array<{ '@type': string; itemOffered: Record<string, unknown> }>;
    expect(enOffers).toHaveLength(6);
    expect(enOffers[0]?.itemOffered.name).toBe('Business management systems');
  });

  it('emits FAQPage structured data with bilingual Question/Answer entities', () => {
    for (const locale of ['he', 'en'] as const) {
      const graph = buildLandingStructuredData({
        locale,
        pageUrl: `https://example.test/portfolio/${locale}/`,
        homeUrl: 'https://example.test/portfolio/',
        imageUrl: 'https://example.test/portfolio/images/about/tomer.webp',
        description: 'desc',
      })['@graph'];
      const faq = graph.find((node) => node['@type'] === 'FAQPage') as Record<string, unknown> | undefined;
      expect(faq).toBeDefined();
      const entities = faq?.mainEntity as Array<Record<string, unknown>>;
      expect(entities).toHaveLength(6);
      expect(entities[0]?.['@type']).toBe('Question');
      expect((entities[0]?.acceptedAnswer as Record<string, unknown>)?.['@type']).toBe('Answer');
    }
  });
});

describe('project structured data', () => {
  it('emits SoftwareApplication with installUrl and codeRepository for public store apps', () => {
    const pdf2musescore = getProjectBySlug('pdf2musescore')!;
    const heData = buildProjectStructuredData({
      project: pdf2musescore,
      locale: 'he',
      pageUrl: 'https://example.test/portfolio/he/projects/pdf2musescore/',
      homeUrl: 'https://example.test/portfolio/',
    });
    const node = heData['@graph'][0] as Record<string, unknown>;
    expect(node['@type']).toBe('SoftwareApplication');
    expect(node.applicationCategory).toBe('MultimediaApplication');
    expect(node.operatingSystem).toBe('Windows 10, Windows 11');
    expect(node.offers).toEqual({ '@type': 'Offer', price: '0', priceCurrency: 'USD' });
    expect(node.installUrl).toBe('https://apps.microsoft.com/detail/9N6NCBWM3BHT');
    expect(node.codeRepository).toBe('https://github.com/tomermayost/pdf2musescore');
    expect((node.author as Record<string, unknown>).name).toBe('תומר מיוסט');
    expect((node.author as Record<string, unknown>).alternateName).toEqual(['Tomer Mayost']);

    const enData = buildProjectStructuredData({
      project: pdf2musescore,
      locale: 'en',
      pageUrl: 'https://example.test/portfolio/en/projects/pdf2musescore/',
      homeUrl: 'https://example.test/portfolio/',
    });
    const enNode = enData['@graph'][0] as Record<string, unknown>;
    expect((enNode.author as Record<string, unknown>).name).toBe('Tomer Mayost');
    expect((enNode.author as Record<string, unknown>).alternateName).toEqual(['תומר מיוסט']);
  });

  it('emits CreativeWork with codeRepository and no installUrl for public libraries', () => {
    const lib = getProjectBySlug('musicxml-instruments')!;
    const data = buildProjectStructuredData({
      project: lib,
      locale: 'en',
      pageUrl: 'https://example.test/portfolio/en/projects/musicxml-instruments/',
      homeUrl: 'https://example.test/portfolio/',
    });
    const node = data['@graph'][0] as Record<string, unknown>;
    expect(node['@type']).toBe('CreativeWork');
    expect(node.codeRepository).toBe('https://github.com/tomermayost/musicxml-instruments');
    expect(node.mainEntityOfPage).toBe('https://pypi.org/project/musicxml-instruments/');
    expect(node).not.toHaveProperty('installUrl');
  });

  it('never exposes codeRepository for private projects', () => {
    const privateProject = getProjectBySlug('factory-incident-tracking')!;
    const data = buildProjectStructuredData({
      project: privateProject,
      locale: 'en',
      pageUrl: 'https://example.test/portfolio/en/projects/factory-incident-tracking/',
      homeUrl: 'https://example.test/portfolio/',
    });
    const node = data['@graph'][0] as Record<string, unknown>;
    expect(node).not.toHaveProperty('codeRepository');
  });

  it('defaults non-music store apps to BusinessApplication category', () => {
    const base = getProjectBySlug('pdf2musescore')!;
    const data = buildProjectStructuredData({
      project: { ...base, slug: 'other-store-app' },
      locale: 'en',
      pageUrl: 'https://example.test/portfolio/en/projects/other-store-app/',
      homeUrl: 'https://example.test/portfolio/',
    });
    const node = data['@graph'][0] as Record<string, unknown>;
    expect(node.applicationCategory).toBe('BusinessApplication');
    expect(node).not.toHaveProperty('operatingSystem');
    expect(node).not.toHaveProperty('offers');
  });
});
