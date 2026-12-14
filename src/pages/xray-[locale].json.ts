import type { APIRoute } from 'astro';
import { getXrayScenes } from '@/lib/xray';
import type { Locale } from '@/lib/schema';

export function getStaticPaths() {
  return [{ params: { locale: 'he' } }, { params: { locale: 'en' } }];
}

// Scenes 2–4 of the landing page X-ray, fetched when the scene nears the screen.
export const GET: APIRoute = ({ params }) =>
  new Response(JSON.stringify(getXrayScenes(params.locale as Locale).slice(1)), {
    headers: { 'Content-Type': 'application/json' },
  });
