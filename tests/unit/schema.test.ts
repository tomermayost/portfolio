import { describe, expect, it } from 'vitest';
import { ProjectSchema } from '@/lib/schema';
import { projects } from '@/data/projects';

describe('ProjectSchema', () => {
  it('validates all 7 portfolio projects', () => {
    expect(projects).toHaveLength(7);
    for (const project of projects) {
      expect(() => ProjectSchema.parse(project)).not.toThrow();
    }
  });

  it('rejects private projects that accidentally expose a public repoUrl', () => {
    const privateProject = projects.find((p) => p.visibility === 'private');
    expect(privateProject).toBeDefined();

    const invalid = {
      ...privateProject!,
      links: {
        ...privateProject!.links,
        repoUrl: 'https://github.com/tomermayost/private-repo',
      },
    };
    const result = ProjectSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });

  it('rejects public projects missing a repoUrl', () => {
    const publicProject = projects.find((p) => p.visibility === 'public');
    expect(publicProject).toBeDefined();

    const invalid = {
      ...publicProject!,
      links: {},
    };
    const result = ProjectSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });
});
