import { useCallback } from 'react'
import dict from '@/i18n/ru/dict.json'
import { useLang } from '@/hooks/useLang'
import type { Lang } from '@/i18n/lang'

const RU = dict as Record<string, string>
const collapse = (s: string) => s.replace(/\s+/g, ' ').trim()

/** Russian text for an English string (exact match after whitespace normalisation). Falls back to the English text. */
export function tr(text: string, lang: Lang): string {
  if (lang !== 'ru' || !text) return text
  const hit = RU[collapse(text)]
  if (!hit) return text
  const lead = text.match(/^\s*/)?.[0] ?? ''
  const tail = text.match(/\s*$/)?.[0] ?? ''
  return lead + hit + tail
}

/** Deep-translate every string inside plain data (arrays / objects). Strings with no translation are left as they are. */
export function trDeep<T>(data: T, lang: Lang): T {
  if (lang !== 'ru') return data
  if (typeof data === 'string') return tr(data, lang) as T
  if (Array.isArray(data)) return data.map((x) => trDeep(x, lang)) as T
  if (data && typeof data === 'object') return Object.fromEntries(Object.entries(data).map(([k, v]) => [k, trDeep(v, lang)])) as T
  return data
}

/** `const t = useTr(); t('English text')` -> text in the language of the current URL. */
export function useTr() {
  const lang = useLang()
  return useCallback((text: string) => tr(text, lang), [lang])
}
