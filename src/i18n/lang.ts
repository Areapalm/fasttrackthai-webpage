export const LANGS = ['en', 'ru'] as const
export type Lang = (typeof LANGS)[number]
export const DEFAULT_LANG: Lang = 'en'

/** Russian pages live under the `/ru` prefix. */
export function langOfPath(pathname: string): Lang {
  return pathname === '/ru' || pathname.startsWith('/ru/') ? 'ru' : 'en'
}

/** `/ru/about-us` -> `/about-us`, `/ru` -> `/` */
export function stripLang(pathname: string): string {
  if (pathname === '/ru') return '/'
  return pathname.startsWith('/ru/') ? pathname.slice(3) : pathname
}

/** Build the URL of an (unprefixed) path in the given language. */
export function localizePath(path: string, lang: Lang): string {
  if (lang === DEFAULT_LANG) return path
  if (!path.startsWith('/') || path.startsWith('//')) return path
  if (path === '/') return '/ru'
  return path === '/ru' || path.startsWith('/ru/') ? path : `/ru${path}`
}
