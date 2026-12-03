import { useRouterState } from '@tanstack/react-router'
import { langOfPath, type Lang } from '@/i18n/lang'

/** Current language, derived from the URL (`/ru/...` = Russian). */
export function useLang(): Lang {
  return useRouterState({ select: (s) => langOfPath(s.location.pathname) })
}
