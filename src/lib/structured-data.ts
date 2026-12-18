import { educationList, siteContact } from '@/data/site';
import { getTranslations } from '@/lib/i18n';
import type { Locale, Project } from '@/lib/schema';

interface StructuredDataInput {
  locale: Locale;
  /** Absolute URL of this landing page. */
  pageUrl: string;
  /** Absolute URL of the portfolio root address. */
  homeUrl: string;
  /** Absolute URL of the portrait photo. */
  imageUrl: string;
  description: string;
}

export interface ProjectStructuredDataInput {
  project: Project;
  locale: Locale;
  /** Absolute canonical URL of this project case study page. */
  pageUrl: string;
  /** Absolute URL of the portfolio root address. */
  homeUrl: string;
}

const personSameAs = [
  siteContact.linkedinUrl,
  siteContact.githubUrl,
  siteContact.stackoverflowUrl,
];

/**
 * schema.org Person + WebSite graph for the landing pages, so search engines tie
 * the name "Tomer Mayost" / "תומר מיוסט" to this site and to the LinkedIn, GitHub, and Stack Overflow profiles.
 * Only details already shown on the site go here (name, email, public profiles).
 */
export function buildLandingStructuredData(input: StructuredDataInput) {
  const { locale, pageUrl, homeUrl, imageUrl, description } = input;
  const otherLocale: Locale = locale === 'he' ? 'en' : 'he';
  const personId = `${homeUrl}#person`;
  const landing = getTranslations(locale).landing;
  const services = landing.services.items;
  const faqItems = landing.faq.items;
  const knowsAbout = Array.from(new Set(landing.engineering.toolbox.flatMap((group) => [...group.items])));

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
        jobTitle: locale === 'he' ? 'מהנדס תוכנה עצמאי בכיר' : 'Senior Independent Software Engineer',
        knowsAbout,
        alumniOf: educationList.map((edu) => ({
          '@type': 'CollegeOrUniversity',
          name: edu.institution[locale],
        })),
        areaServed: ['Israel', 'Worldwide'],
        sameAs: personSameAs,
        makesOffer: services.map((service) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: service.title,
            description: service.description,
            provider: { '@id': personId },
          },
        })),
      },
      {
        '@type': 'WebSite',
        '@id': `${homeUrl}#website`,
        url: homeUrl,
        name: `${siteContact.name[locale]} | ${siteContact.name[otherLocale]}`,
        alternateName: [siteContact.name.en, siteContact.name.he],
        inLanguage: ['en', 'he'],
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
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        inLanguage: locale,
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };
}

/**
 * schema.org SoftwareApplication / CreativeWork graph for project case study pages,
 * connecting public store listings and public repositories to the Person entity while
 * never exposing private repository links.
 */
export function buildProjectStructuredData(input: ProjectStructuredDataInput) {
  const { project, locale, pageUrl, homeUrl } = input;
  const otherLocale: Locale = locale === 'he' ? 'en' : 'he';
  const personId = `${homeUrl}#person`;
  const isApp = Boolean(project.links.storeUrl);

  const entityNode: Record<string, unknown> = {
    '@type': isApp ? 'SoftwareApplication' : 'CreativeWork',
    '@id': `${pageUrl}#project`,
    name: project.name,
    description: project.tagline[locale],
    url: pageUrl,
    inLanguage: locale,
    author: {
      '@type': 'Person',
      '@id': personId,
      name: siteContact.name[locale],
      alternateName: [siteContact.name[otherLocale]],
      url: homeUrl,
      sameAs: personSameAs,
    },
  };

  if (isApp) {
    const isPdf2MuseScore = project.slug === 'pdf2musescore';
    entityNode.applicationCategory = isPdf2MuseScore ? 'MultimediaApplication' : 'BusinessApplication';
    if (isPdf2MuseScore) {
      entityNode.operatingSystem = 'Windows 10, Windows 11';
      entityNode.offers = {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      };
    }
  }
  if (project.links.storeUrl) {
    entityNode.installUrl = project.links.storeUrl;
  }
  if (project.links.liveUrl) {
    entityNode.mainEntityOfPage = project.links.liveUrl;
  }
  if (project.visibility === 'public' && project.links.repoUrl) {
    entityNode.codeRepository = project.links.repoUrl;
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [entityNode],
  };
}
