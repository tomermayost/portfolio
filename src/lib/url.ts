import type { Locale } from '@/lib/schema';

export function normalizeBase(rawBase?: string): string {
  const value = (rawBase ?? import.meta.env?.BASE_URL ?? '/').trim();
  if (!value || value === '/') {
    return '/';
  }
  const withLeading = value.startsWith('/') ? value : `/${value}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function withBase(path: string, rawBase?: string): string {
  if (/^(https?:|mailto:|tel:|#)/i.test(path)) {
    return path;
  }
  const base = normalizeBase(rawBase);
  const cleaned = path.replace(/^\/+/, '');
  if (!cleaned) {
    return base;
  }
  return `${base}${cleaned}`;
}

export function stripBase(pathname: string, rawBase?: string): string {
  const base = normalizeBase(rawBase);
  if (base === '/') {
    return pathname.startsWith('/') ? pathname : `/${pathname}`;
  }
  const baseNoTrailing = base.slice(0, -1);
  if (pathname === baseNoTrailing || pathname === base) {
    return '/';
  }
  if (pathname.startsWith(base)) {
    return `/${pathname.slice(base.length)}`;
  }
  return pathname.startsWith('/') ? pathname : `/${pathname}`;
}

/**
 * Link to a page in a locale. Always ends with a slash: GitHub Pages answers the slash-less form
 * with a 301 redirect, which costs a round trip on every tap (and is where iPhones misbehaved).
 */
export function localizePath(locale: Locale, subPath = '', rawBase?: string): string {
  const cleanSub = subPath.replace(/^\/+/, '').replace(/\/+$/, '');
  const route = cleanSub ? `/${locale}/${cleanSub}/` : `/${locale}/`;
  return withBase(route, rawBase);
}

/** Same page in the other locale, as a link (with base and trailing slash). */
export function switchLocalePath(currentPathname: string, targetLocale: Locale, rawBase?: string): string {
  const relative = stripBase(currentPathname, rawBase).replace(/\/+$/, '') || '/';
  if (relative === '/' || relative === '/he' || relative === '/en') {
    return localizePath(targetLocale, '', rawBase);
  }
  const match = relative.match(/^\/(he|en)(\/.*)$/);
  if (match) {
    return withBase(`/${targetLocale}${match[2]}/`, rawBase);
  }
  return localizePath(targetLocale, relative.replace(/^\/+/, ''), rawBase);
}

/**
 * Base-free path that search engines should treat as the page's canonical URL.
 * Always ends with a slash (GitHub Pages serves directories that way), and the
 * root page, which renders the English landing page, points at /en/.
 */
export function canonicalPath(currentPathname: string, rawBase?: string): string {
  const relative = stripBase(currentPathname, rawBase).replace(/\/+$/, '');
  if (!relative) {
    return '/en/';
  }
  return `${relative}/`;
}

/** Same page in the other locale, as a base-free path with a trailing slash. */
export function alternateCanonicalPath(
  currentPathname: string,
  targetLocale: Locale,
  rawBase?: string,
): string {
  const path = canonicalPath(currentPathname, rawBase);
  return path.replace(/^\/(he|en)\//, `/${targetLocale}/`);
}
