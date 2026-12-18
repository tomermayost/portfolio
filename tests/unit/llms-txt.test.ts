import { describe, expect, it } from 'vitest';
import { buildLlmsTxt } from '@/lib/llms-txt';
import { getLandingProjects } from '@/lib/projects';

const PRIVATE_REPO_PATTERNS = [
  'github.com/tomermayost/core-surge',
  'github.com/tomermayost/handover-protocol',
  'github.com/tomermayost/Factory-incident-tracking',
  'github.com/tomermayost/AI-Smart-Router',
  'github.com/tomermayost/affiliate-growth-engine',
];

describe('buildLlmsTxt (/llms.txt GEO/AEO index)', () => {
  const txt = buildLlmsTxt({ siteOrigin: new URL('https://tomermayost.github.io') });

  it('follows the llmstxt.org Markdown structure with bilingual H1 and blockquote summary', () => {
    const lines = txt.split('\n');
    expect(lines[0]).toBe('# Tomer Mayost (תומר מיוסט)');
    expect(lines[2]?.startsWith('> ')).toBe(true);
    expect(txt).toContain('## Primary Pages');
    expect(txt).toContain('## Background & Engineering Standards');
    expect(txt).toContain('## Services');
    expect(txt).toContain('## How Engagement Works');
    expect(txt).toContain('## Project Case Studies');
    expect(txt).toContain('## Frequently Asked Questions');
    expect(txt).toContain('## Contact & Verified Profiles');
    expect(txt.toLowerCase()).not.toContain('escrow');
  });

  it('lists all 7 projects with canonical EN and HE trailing-slash URLs and public store/repo links', () => {
    for (const project of getLandingProjects()) {
      expect(txt).toContain(`/en/projects/${project.slug}/`);
      expect(txt).toContain(`/he/projects/${project.slug}/`);
    }
    expect(txt).toContain('https://apps.microsoft.com/detail/9N6NCBWM3BHT');
    expect(txt).toContain('https://github.com/tomermayost/pdf2musescore');
    expect(txt).toContain('https://pypi.org/project/musicxml-instruments/');
  });

  it('never leaks private GitHub repository URLs', () => {
    for (const pattern of PRIVATE_REPO_PATTERNS) {
      expect(txt).not.toContain(pattern);
    }
  });
});
