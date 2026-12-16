import type { APIRoute } from 'astro';
import { buildLlmsTxt } from '@/lib/llms-txt';

export const GET: APIRoute = ({ site }) => {
  const siteOrigin = site ?? new URL('https://tomermayost.github.io');
  const body = buildLlmsTxt({ siteOrigin });
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
