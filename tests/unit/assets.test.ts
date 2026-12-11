import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { getAllProjects } from '@/lib/projects';

describe('project assets integrity', () => {
  const publicDir = path.resolve(import.meta.dirname, '../../public');

  it('has a non-empty SVG architecture diagram on disk for every project', () => {
    for (const project of getAllProjects()) {
      const absPath = path.join(publicDir, project.diagramSrc.replace(/^\//, ''));
      expect(fs.existsSync(absPath), `Missing diagram: ${project.diagramSrc}`).toBe(true);
      const content = fs.readFileSync(absPath, 'utf-8');
      expect(content.trim().startsWith('<svg')).toBe(true);
      expect(content.length).toBeGreaterThan(200);
    }
  });

  it('has every referenced screenshot/visual asset present and non-empty on disk', () => {
    for (const project of getAllProjects()) {
      for (const item of project.media) {
        const absPath = path.join(publicDir, item.src.replace(/^\//, ''));
        expect(fs.existsSync(absPath), `Missing media: ${item.src}`).toBe(true);
        const stat = fs.statSync(absPath);
        expect(stat.size).toBeGreaterThan(0);
      }
    }
  });
});
