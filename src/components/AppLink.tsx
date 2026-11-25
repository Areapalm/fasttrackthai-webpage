import { Link } from '@tanstack/react-router'
import type { ComponentPropsWithoutRef } from 'react'
import { useLang } from '@/hooks/useLang'
import { localizePath } from '@/i18n/lang'

interface Props extends Omit<ComponentPropsWithoutRef<'a'>, 'href'> {
  href: string
}

// Internal navigation. Keeps the visitor in the current language (adds the /ru prefix on Russian pages).
export function AppLink({ href, children, ...rest }: Props) {
  const lang = useLang()
  if (/^https?:\/\//.test(href)) return <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>
  return (
    <Link to={localizePath(href, lang) as '/'} {...(rest as object)}>
      {children}
    </Link>
  )
}
