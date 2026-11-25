import i18n from '@/i18n/index'
import { useLang } from '@/hooks/useLang'

/** Translate a UI string for the language of the current URL. */
export function useT() {
  const lang = useLang()
  return i18n.getFixedT(lang, 'ui')
}
