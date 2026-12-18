import { z } from 'zod';

export const LocaleSchema = z.enum(['he', 'en']);
export type Locale = z.infer<typeof LocaleSchema>;

export const AudienceSchema = z.enum(['freelance', 'employers']);
export type Audience = z.infer<typeof AudienceSchema>;

export const VisibilitySchema = z.enum(['public', 'private']);
export type Visibility = z.infer<typeof VisibilitySchema>;

export const LocalizedTextSchema = z.object({
  he: z.string().min(1),
  en: z.string().min(1),
});
export type LocalizedText = z.infer<typeof LocalizedTextSchema>;

export const LocalizedListSchema = z.object({
  he: z.array(z.string().min(1)).min(1),
  en: z.array(z.string().min(1)).min(1),
});
export type LocalizedList = z.infer<typeof LocalizedListSchema>;

export const ProjectMetricSchema = z.object({
  value: z.string().min(1),
  label: LocalizedTextSchema,
});
export type ProjectMetric = z.infer<typeof ProjectMetricSchema>;

export const LocalizedMetricSchema = z.object({
  value: LocalizedTextSchema,
  label: LocalizedTextSchema,
});
export type LocalizedMetric = z.infer<typeof LocalizedMetricSchema>;

export const ProjectMediaSchema = z.object({
  src: z.string().startsWith('/images/'),
  alt: LocalizedTextSchema,
  caption: LocalizedTextSchema,
  /** Screenshot taken with made-up demo data; shown with a "demo data" label. */
  demo: z.boolean().optional(),
});
export type ProjectMedia = z.infer<typeof ProjectMediaSchema>;

export const ProjectLinksSchema = z.object({
  repoUrl: z.url().optional(),
  storeUrl: z.url().optional(),
  liveUrl: z.url().optional(),
});
export type ProjectLinks = z.infer<typeof ProjectLinksSchema>;

export const ProjectAudienceRankSchema = z.object({
  tier: z.enum(['flagship', 'featured', 'secondary']),
  order: z.number().int().min(1),
  pitch: LocalizedTextSchema,
});
export type ProjectAudienceRank = z.infer<typeof ProjectAudienceRankSchema>;

export const ProjectSchema = z
  .object({
    slug: z.string().regex(/^[a-z0-9-]+$/),
    name: z.string().min(1),
    subtitle: LocalizedTextSchema.optional(),
    surfaceBadge: z.string().min(1).optional(),
    visibility: VisibilitySchema,
    status: LocalizedTextSchema,
    category: LocalizedTextSchema,
    tagline: LocalizedTextSchema,
    summary: LocalizedTextSchema,
    problem: LocalizedTextSchema,
    architecture: LocalizedTextSchema,
    decisions: LocalizedListSchema,
    outcomes: LocalizedListSchema,
    stack: z.array(z.string().min(1)).min(1),
    filterTags: z.array(z.string().min(1)).min(1),
    metrics: z.array(ProjectMetricSchema).min(2),
    cardMetrics: z.array(LocalizedMetricSchema).min(1).max(2).optional(),
    diagramSrc: z.string().startsWith('/images/diagrams/').endsWith('.svg'),
    diagramAlt: LocalizedTextSchema,
    media: z.array(ProjectMediaSchema),
    links: ProjectLinksSchema,
    audiences: z.object({
      freelance: ProjectAudienceRankSchema.optional(),
      employers: ProjectAudienceRankSchema,
    }),
  })
  .superRefine((project, ctx) => {
    if (project.visibility === 'private' && project.links.repoUrl) {
      ctx.addIssue({
        code: 'custom',
        path: ['links', 'repoUrl'],
        message: `Private project "${project.slug}" must not expose a public repoUrl.`,
      });
    }
    if (project.visibility === 'public' && !project.links.repoUrl) {
      ctx.addIssue({
        code: 'custom',
        path: ['links', 'repoUrl'],
        message: `Public project "${project.slug}" must define a repoUrl.`,
      });
    }
  });

export type Project = z.infer<typeof ProjectSchema>;

export const ExperienceSchema = z.object({
  company: LocalizedTextSchema,
  role: LocalizedTextSchema,
  period: LocalizedTextSchema,
  summary: LocalizedTextSchema,
  highlights: LocalizedListSchema,
  tech: z.array(z.string().min(1)).min(1),
});
export type Experience = z.infer<typeof ExperienceSchema>;

export const EducationSchema = z.object({
  institution: LocalizedTextSchema,
  degree: LocalizedTextSchema,
  honors: LocalizedTextSchema,
});
export type Education = z.infer<typeof EducationSchema>;

export const SkillGroupSchema = z.object({
  title: LocalizedTextSchema,
  items: z.array(z.string().min(1)).min(1),
});
export type SkillGroup = z.infer<typeof SkillGroupSchema>;

export const SiteContactSchema = z.object({
  name: LocalizedTextSchema,
  email: z.email(),
  linkedinUrl: z.url(),
  githubUrl: z.url(),
  stackoverflowUrl: z.url(),
  githubHandle: z.string().min(1),
  location: LocalizedTextSchema,
});
export type SiteContact = z.infer<typeof SiteContactSchema>;
