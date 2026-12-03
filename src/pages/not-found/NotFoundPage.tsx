import { useEffect } from 'react'
import { AppLink } from '@/components/AppLink'
import { useTr } from '@/i18n/tr'

export function NotFoundPage() {
  const tx = useTr()
  useEffect(() => { document.title = tx('Page not found') }, [tx])
  return (
    <section className="mx-auto max-w-xl px-4 py-32 text-center">
      <p className="font-heading text-6xl font-bold text-accent">404</p>
      <h1 className="mt-4 text-2xl font-bold">{tx("Page not found")}</h1>
      <AppLink href="/" className="mt-8 inline-block rounded-full bg-navy px-7 py-3 text-sm font-semibold text-white hover:bg-navy-dark">{tx("Back to home")}</AppLink>
    </section>
  )
}
