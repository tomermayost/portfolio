import { siteContact } from '@/data/site';
import type { Locale } from '@/lib/schema';

interface StructuredDataInput {
  locale: Locale;
  /** Absolute URL of this landing page. */
  pageUrl: string;
  /** Absolute URL of the Hebrew landing page, the site's main address. */
  homeUrl: string;
  /** Absolute URL of the portrait photo. */
  imageUrl: string;
  description: string;
}

/**
 * schema.org Person + WebSite graph for the landing pages, so search engines tie
 * the name "Tomer Mayost" / "תומר מיוסט" to this site and to the LinkedIn and GitHub profiles.
 * Only details already shown on the site go here (name, email, public profiles).
 */
export function buildLandingStructuredData(input: StructuredDataInput) {
  const { locale, pageUrl, homeUrl, imageUrl, description } = input;
  const otherLocale: Locale = locale === 'he' ? 'en' : 'he';
  const personId = `${homeUrl}#person`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: siteContact.name[locale],
        alternateName: [siteContact.name[otherLocale]],
        url: homeUrl,
        image: imageUrl,
        email: `mailto:${siteContact.email}`,
        jobTitle: locale === 'he' ? 'מפתח תוכנה עצמאי' : 'Freelance software developer',
        sameAs: [siteContact.linkedinUrl, siteContact.githubUrl],
      },
      {
        '@type': 'WebSite',
        '@id': `${homeUrl}#website`,
        url: homeUrl,
        name: `${siteContact.name.he} | ${siteContact.name.en}`,
        inLanguage: ['he', 'en'],
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${pageUrl}#page`,
        url: pageUrl,
        name: siteContact.name[locale],
        description,
        inLanguage: locale,
        mainEntity: { '@id': personId },
      },
    ],
  };
}
