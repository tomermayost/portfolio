import type { APIRoute } from 'astro';
import { getAllProjects } from '@/lib/projects';
import { withBase } from '@/lib/url';

// Every indexable page, with its Hebrew/English twin listed as an hreflang alternate.
// The root page and the old freelance/employers redirects are left out on purpose:
// the root's canonical is /he/, and the redirects are noindex.
export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://tomermayost.github.io');
  const absolute = (path: string) => new URL(withBase(path), origin).href;

  const subPaths = ['', ...getAllProjects().map((project) => `projects/${project.slug}/`)];
  const entries = subPaths.flatMap((sub) => {
    const he = absolute(`/he/${sub}`);
    const en = absolute(`/en/${sub}`);
    const alternates = [
      `    <xhtml:link rel="alternate" hreflang="he" href="${he}"/>`,
      `    <xhtml:link rel="alternate" hreflang="en" href="${en}"/>`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${he}"/>`,
    ].join('\n');
    return [he, en].map((loc) => `  <url>\n    <loc>${loc}</loc>\n${alternates}\n  </url>`);
  });

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
