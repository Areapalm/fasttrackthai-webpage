import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { en } from '@/data/en'
import { ru } from '@/data/ru'
import { DEFAULT_LANG } from '@/i18n/lang'
import { ui } from '@/i18n/ui'

void i18n.use(initReactI18next).init({
  resources: {
    en: { ui: ui.en, site: en as unknown as Record<string, unknown> },
    ru: { ui: ui.ru, site: ru as unknown as Record<string, unknown> },
  },
  lng: DEFAULT_LANG,
  fallbackLng: DEFAULT_LANG,
  ns: ['ui', 'site'],
  defaultNS: 'ui',
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
})

export default i18n
