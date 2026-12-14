// Data for the engineering X-ray scene: four projects, each split into layers of its real stack.
// The landing page renders the first scene; the other three load from /xray-<locale>.json when the scene nears the screen.
import { projects } from '@/data/projects';
import { getTranslations } from '@/lib/i18n';
import { localizePath, withBase } from '@/lib/url';
import type { Locale } from '@/lib/schema';

const order = ['interface', 'logic', 'data', 'services', 'monitoring', 'testing'] as const;
type LayerKey = (typeof order)[number];

// Only names that are really in the project's stack are kept; empty layers drop out.
const groups: Record<string, Partial<Record<LayerKey, string[]>>> = {
  'factory-incident-tracking': {
    interface: ['Next.js 16', 'React 19', 'next-intl (RTL)'],
    logic: ['TypeScript', 'Zod'],
    data: ['Supabase', 'PostgreSQL'],
    services: ['Resend', 'XLSX'],
    testing: ['Jest', 'Playwright'],
  },
  'handover-protocol': {
    interface: ['Next.js 16', 'React 19', 'Tailwind CSS v4'],
    logic: ['TypeScript', 'Zod'],
    data: ['Supabase'],
    services: ['Lemon Squeezy', 'React-PDF', 'Resend'],
    testing: ['Jest'],
  },
  'ai-smart-router': {
    interface: ['React', 'Vite'],
    logic: ['Go 1.22+'],
    services: ['Ollama', 'OpenAI / Groq APIs', 'Docker'],
    monitoring: ['Prometheus', 'nvidia-smi'],
  },
  pdf2musescore: {
    logic: ['Python 3.11+', 'homr OMR', 'RapidOCR', 'pypdfium2', 'musicxml-instruments'],
    services: ['Cloudflare Workers'],
    testing: ['Pytest', 'GitHub Actions'],
  },
};

// Screenshots with a light background, dimmed a little so they do not glare on the dark page.
const light = ['handover-protocol', 'stackscore-lab'];

export interface XrayScene {
  slug: string;
  name: string;
  href: string;
  shot: string | null;
  light: boolean;
  plates: { name: string; tech: string[] }[];
}

export function getXrayScenes(locale: Locale): XrayScene[] {
  const l = getTranslations(locale).landing;
  const names: Record<LayerKey, string> = { ...l.engineering.xray.layers, monitoring: l.hero.system.monitoring };
  return Object.keys(groups).map((slug) => {
    const project = projects.find((p) => p.slug === slug)!;
    return {
      slug,
      name: project.name,
      href: localizePath(locale, `projects/${slug}`),
      shot: project.media[0] ? withBase(project.media[0].src) : null,
      light: light.includes(slug),
      plates: order
        .map((key) => ({ name: names[key], tech: (groups[slug][key] ?? []).filter((t) => project.stack.includes(t)) }))
        .filter((p) => p.tech.length > 0),
    };
  });
}
