import { projects } from '@/data/projects';
import type { Audience, Project } from '@/lib/schema';

export function getAllProjects(): Project[] {
  return [...projects];
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectsForAudience(audience: Audience): Project[] {
  return projects
    .filter((project) => Boolean(project.audiences[audience]))
    .sort((a, b) => {
      const orderA = a.audiences[audience]?.order ?? Number.MAX_SAFE_INTEGER;
      const orderB = b.audiences[audience]?.order ?? Number.MAX_SAFE_INTEGER;
      return orderA - orderB;
    });
}

/**
 * Every project, ordered for the client-facing landing page:
 * projects ranked for clients first (by their order), then the rest in catalog order.
 */
export function getLandingProjects(): Project[] {
  const ranked = getProjectsForAudience('freelance');
  const rest = projects.filter((project) => !project.audiences.freelance);
  return [...ranked, ...rest];
}

export function getFlagshipProjects(audience: Audience): Project[] {
  return getProjectsForAudience(audience).filter(
    (project) => project.audiences[audience]?.tier === 'flagship',
  );
}

export function getUniqueTechTags(list: Project[] = projects): string[] {
  const seen = new Set<string>();
  const ordered: string[] = [];
  for (const project of list) {
    for (const tag of project.filterTags) {
      if (!seen.has(tag)) {
        seen.add(tag);
        ordered.push(tag);
      }
    }
  }
  return ordered;
}

export function filterProjectsByTag(list: Project[], tag: string): Project[] {
  const normalized = tag.trim().toLowerCase();
  if (!normalized || normalized === 'all') {
    return [...list];
  }
  return list.filter((project) =>
    project.filterTags.some((item) => item.toLowerCase() === normalized),
  );
}

export function getAdjacentProjects(
  slug: string,
  list: Project[] = projects,
): { prev: Project | null; next: Project | null } {
  const index = list.findIndex((p) => p.slug === slug);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: index > 0 ? list[index - 1] : null,
    next: index < list.length - 1 ? list[index + 1] : null,
  };
}

export function getProjectSurfaceBadge(project: Project): string {
  return project.surfaceBadge ?? 'web · app';
}
