export type Lang = 'en' | 'ms';

export function getLang(pathname: string): Lang {
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return path === '/bm' || path === '/bm/' || path.startsWith('/bm/') ? 'ms' : 'en';
}

export function stripLangPrefix(pathname: string): string {
  let path = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (path === '/bm' || path === '/bm/') return '/';
  if (path.startsWith('/bm/')) path = path.slice(3);
  if (!path.endsWith('/')) path += '/';
  return path;
}

/** Prefix an English site path for the requested language. External URLs are left alone. */
export function localizePath(path: string, lang: Lang): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  const base = stripLangPrefix(path);
  if (lang === 'en') return base;
  return base === '/' ? '/bm/' : `/bm${base}`;
}

export function alternatePath(pathname: string, target: Lang): string {
  return localizePath(pathname, target);
}

export function htmlLang(lang: Lang): string {
  return lang === 'ms' ? 'ms' : 'en';
}

export function dateLocale(lang: Lang): string {
  return lang === 'ms' ? 'ms-MY' : 'en-GB';
}
