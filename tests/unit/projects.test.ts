import { describe, expect, it } from 'vitest';
import {
  filterProjectsByTag,
  getAdjacentProjects,
  getAllProjects,
  getFlagshipProjects,
  getLandingProjects,
  getProjectBySlug,
  getProjectsForAudience,
  getUniqueTechTags,
} from '@/lib/projects';
import { siteContact, careerTimeline, educationList, skillGroups } from '@/data/site';
import { he } from '@/data/i18n/he';
import { en } from '@/data/i18n/en';

function collectAllStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(collectAllStrings);
  if (value && typeof value === 'object') {
    return Object.values(value).flatMap(collectAllStrings);
  }
  return [];
}

describe('projects catalog & helpers', () => {
  it('contains exactly the 7 approved projects and excludes unapproved ones', () => {
    const all = getAllProjects();
    const slugs = all.map((p) => p.slug);
    expect(slugs).toEqual([
      'pdf2musescore',
      'ai-smart-router',
      'core-surge',
      'handover-protocol',
      'factory-incident-tracking',
      'stackscore-lab',
      'musicxml-instruments',
    ]);
    expect(slugs).not.toContain('homr');
    expect(slugs).not.toContain('velvet-and-crumb');
    expect(slugs).not.toContain('trading-ops');
  });

  it('never exposes repoUrl for private projects and always exposes repoUrl for public projects', () => {
    for (const p of getAllProjects()) {
      if (p.visibility === 'private') {
        expect(p.links.repoUrl).toBeUndefined();
      } else {
        expect(p.links.repoUrl).toMatch(/^https:\/\/github\.com\/tomermayost\//);
      }
    }
  });

  it('orders projects accurately per audience and filters flagship items', () => {
    const freelance = getProjectsForAudience('freelance');
    expect(freelance.map((p) => p.slug)).toEqual([
      'factory-incident-tracking',
      'handover-protocol',
      'stackscore-lab',
      'ai-smart-router',
      'pdf2musescore',
      'core-surge',
      'musicxml-instruments',
    ]);
    expect(getFlagshipProjects('freelance').map((p) => p.slug)).toEqual([
      'factory-incident-tracking',
      'handover-protocol',
      'pdf2musescore',
    ]);

    const employers = getProjectsForAudience('employers');
    expect(employers).toHaveLength(7);
    expect(employers[0].slug).toBe('pdf2musescore');
    expect(employers[1].slug).toBe('ai-smart-router');
    expect(employers[2].slug).toBe('core-surge');
    expect(getFlagshipProjects('employers').map((p) => p.slug)).toEqual([
      'pdf2musescore',
      'ai-smart-router',
      'core-surge',
    ]);
  });

  it('lists every project on the landing page, client-ranked ones first', () => {
    expect(getLandingProjects().map((p) => p.slug)).toEqual([
      'factory-incident-tracking',
      'handover-protocol',
      'stackscore-lab',
      'ai-smart-router',
      'pdf2musescore',
      'core-surge',
      'musicxml-instruments',
    ]);
  });

  it('looks up by slug, filters by tag, and computes adjacent projects', () => {
    expect(getProjectBySlug('pdf2musescore')?.name).toBe('PDF2MuseScore');
    expect(getProjectBySlug('does-not-exist')).toBeUndefined();

    const tags = getUniqueTechTags();
    expect(tags).toEqual([
      'Python',
      'Backend & SaaS',
      'Open Source',
      'Go & Infra',
      'Systems & Game Dev',
      'TypeScript & Web',
    ]);

    const pythonProjects = filterProjectsByTag(getAllProjects(), 'python');
    expect(pythonProjects.map((p) => p.slug)).toEqual(['pdf2musescore', 'musicxml-instruments']);
    expect(filterProjectsByTag(getAllProjects(), 'all')).toHaveLength(7);

    const adjFirst = getAdjacentProjects('pdf2musescore');
    expect(adjFirst.prev).toBeNull();
    expect(adjFirst.next?.slug).toBe('ai-smart-router');

    const adjLast = getAdjacentProjects('musicxml-instruments');
    expect(adjLast.prev?.slug).toBe('stackscore-lab');
    expect(adjLast.next).toBeNull();

    const adjMissing = getAdjacentProjects('unknown');
    expect(adjMissing).toEqual({ prev: null, next: null });
  });

  it('validates verified contact, career, education, and skill data', () => {
    expect(siteContact.email).toBe('tmayost@gmail.com');
    expect(siteContact.linkedinUrl).toContain('linkedin.com/in/tomer-mayost');
    expect(siteContact.githubUrl).toBe('https://github.com/tomermayost');
    expect(siteContact.stackoverflowUrl).toBe('https://stackoverflow.com/users/tomer-mayost');
    expect(careerTimeline.length).toBeGreaterThanOrEqual(5);
    expect(educationList).toHaveLength(2);
    expect(skillGroups).toHaveLength(4);
  });

  it('contains zero raw Markdown backticks in any project or i18n text', () => {
    const allStrings = [
      ...collectAllStrings(getAllProjects()),
      ...collectAllStrings(he),
      ...collectAllStrings(en),
    ];
    const offending = allStrings.filter((str) => str.includes('`'));
    expect(offending).toEqual([]);
  });
});
