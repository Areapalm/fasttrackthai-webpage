import i18n from '@/i18n/index'
import type { SiteContent } from '@/data/types'
import { useLang } from '@/hooks/useLang'

/** Site chrome + home content in the language of the current URL (EN / RU), served by i18next. */
export function useSiteContent() {
  const lang = useLang()
  const data = i18n.getResourceBundle(lang, 'site') as SiteContent
  return { data }
}
