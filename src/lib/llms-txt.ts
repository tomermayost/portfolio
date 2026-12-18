import { educationList, siteContact } from '@/data/site';
import { getTranslations } from '@/lib/i18n';
import { getLandingProjects } from '@/lib/projects';
import { withBase } from '@/lib/url';

export interface LlmsTxtOptions {
  siteOrigin: URL;
}

/**
 * Generates a spec-compliant /llms.txt Markdown index (https://llmstxt.org)
 * from the single-source-of-truth bilingual portfolio data, without ever exposing
 * private repository links or unverified contact details.
 */
export function buildLlmsTxt({ siteOrigin }: LlmsTxtOptions): string {
  const en = getTranslations('en');
  const he = getTranslations('he');
  const projects = getLandingProjects();
  const absolute = (path: string) => new URL(withBase(path), siteOrigin).href;

  const enHome = absolute('/en/');
  const heHome = absolute('/he/');

  const serviceLines = en.landing.services.items.map((item, index) => {
    const heTitle = he.landing.services.items[index]?.title;
    const titleLabel = heTitle ? `${item.title} (${heTitle})` : item.title;
    return `- **${titleLabel}:** ${item.description}`;
  });

  const processLines = en.landing.process.steps.map(
    (step, index) => `${index + 1}. **${step.title}:** ${step.description}`,
  );

  const educationLines = educationList.map(
    (edu) => `- ${edu.degree.en}, ${edu.institution.en} (${edu.honors.en})`,
  );

  const faqLines = en.landing.faq.items.map(
    (item) => `- **${item.question}** ${item.answer}`,
  );

  const projectLines = projects.map((project) => {
    const enUrl = absolute(`/en/projects/${project.slug}/`);
    const heUrl = absolute(`/he/projects/${project.slug}/`);
    const publicLinks: string[] = [];
    if (project.links.storeUrl) {
      publicLinks.push(`[Microsoft Store](${project.links.storeUrl})`);
    }
    if (project.links.liveUrl) {
      publicLinks.push(`[Project Website](${project.links.liveUrl})`);
    }
    if (project.visibility === 'public' && project.links.repoUrl) {
      publicLinks.push(`[GitHub Repository](${project.links.repoUrl})`);
    }
    const extraLinks = publicLinks.length > 0 ? ` Public links: ${publicLinks.join(', ')}.` : '';
    return `- [${project.name}](${enUrl}) ([עברית](${heUrl})): ${project.tagline.en} ${project.summary.en} Stack: ${project.stack.join(', ')}.${extraLinks}`;
  });

  return [
    `# ${siteContact.name.en} (${siteContact.name.he})`,
    '',
    `> ${en.meta.siteDescription}`,
    '',
    `${en.landing.hero.subheadline} Prior engineering roles include ${en.landing.experience.companies.join(', ')}. Location: ${siteContact.location.en}.`,
    '',
    '## Background & Engineering Standards',
    '',
    ...educationLines,
    '- Delivery model: AI-accelerated development governed by senior engineering review, automated tests (85%+ core coverage), integration checks, and structured logging.',
    '- Commercial terms: Fixed price for approved specification scope (no lock-in; self-service data export).',
    '',
    '## Primary Pages',
    '',
    `- [English Portfolio](${enHome}): ${en.landing.hero.headline}`,
    `- [Hebrew Portfolio — עברית](${heHome}): ${he.landing.hero.headline}`,
    '',
    '## Services',
    '',
    ...serviceLines,
    '',
    '## How Engagement Works',
    '',
    ...processLines,
    '',
    '## Project Case Studies',
    '',
    ...projectLines,
    '',
    '## Frequently Asked Questions',
    '',
    ...faqLines,
    '',
    '## Contact & Verified Profiles',
    '',
    `- Email: ${siteContact.email}`,
    `- [LinkedIn](${siteContact.linkedinUrl})`,
    `- [GitHub](${siteContact.githubUrl})`,
    `- [Stack Overflow](${siteContact.stackoverflowUrl})`,
    '',
  ].join('\n');
}
