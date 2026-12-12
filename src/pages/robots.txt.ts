import type { APIRoute } from 'astro';
import { withBase } from '@/lib/url';

// Note: crawlers only read robots.txt at the domain root. While the site is served
// from a sub-path (tomermayost.github.io/portfolio/) this file is informational;
// it takes effect once the site moves to its own domain or the root user site.
export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://tomermayost.github.io');
  const sitemapUrl = new URL(withBase('/sitemap.xml'), origin).href;
  const body = ['User-agent: *', 'Allow: /', '', `Sitemap: ${sitemapUrl}`, ''].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
