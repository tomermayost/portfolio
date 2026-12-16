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
    expect(enPerson.jobTitle).toBe('Freelance software developer');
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
});
