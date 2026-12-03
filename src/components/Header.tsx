import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AppLink } from '@/components/AppLink'
import { Link, useRouterState } from '@tanstack/react-router'
import { Icon } from '@/components/icons'
import logo from '@/assets/logo.png'
import { useContactModal } from '@/context/contactModal'
import type { SiteContent } from '@/data/types'
import { useLang } from '@/hooks/useLang'
import { useT } from '@/hooks/useT'
import { LANGS, localizePath, stripLang } from '@/i18n/lang'

interface Props {
  topBar: SiteContent['topBar']
  socials: SiteContent['socials']
  nav: SiteContent['nav']
  contact: SiteContent['contact']
}

const tel = (p: string) => `tel:${p.replace(/[^+\d]/g, '')}`

export function Header({ topBar, socials, nav, contact }: Props) {
  const [open, setOpen] = useState(false)
  const [sub, setSub] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const modal = useContactModal()
  const lang = useLang()
  const t = useT()
  const pathname = useRouterState({ select: (st) => st.location.pathname })
  const basePath = stripLang(pathname)

  useEffect(() => {
    // Hysteresis: collapsing the top bar shifts layout by ~50px, so using one threshold makes it flicker.
    const onScroll = () => setScrolled((prev) => (prev ? window.scrollY > 20 : window.scrollY > 120))
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-[1000] shadow-[0_2px_10px_rgba(0,0,0,0.1)]">
      {/* Top bar */}
      <div className={`overflow-hidden border-b border-brand-red-dark bg-brand-red transition-all duration-300 ${scrolled ? 'max-h-0 border-b-0 py-0' : 'max-h-[60px] py-2'}`}>
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4">
          <div className="hidden items-center gap-2 text-sm font-medium text-white md:flex">
            <a href={tel(topBar.phone)}>{topBar.phone}</a>
            <span>|</span>
            <a href={`mailto:${topBar.email}`}>{topBar.email}</a>
          </div>
          <div className="flex w-full items-center justify-between gap-6 md:w-auto md:justify-end">
            <div className="flex items-center gap-3">
              {socials.filter((s) => s.icon !== 'telegram' && s.icon !== 'youtube').map((s) => (
                <a key={s.label} href={s.href} title={s.label} aria-label={s.label} target="_blank" rel="noopener noreferrer"
                  className="flex h-8 w-8 items-center justify-center text-white transition-colors hover:text-white/75">
                  <Icon name={s.icon} className="h-5 w-5" />
                </a>
              ))}
            </div>
            <div className="flex items-center gap-2" aria-label={t('language')}>
              {LANGS.map((l) => (
                <Link key={l} to={localizePath(basePath, l) as '/'} hrefLang={l}
                  className={`rounded px-2 py-1 text-sm font-semibold transition-colors ${l === lang ? 'bg-white text-brand-red' : 'text-white hover:bg-white/15'}`}>
                  {l.toUpperCase()}
                </Link>
              ))}
            </div>
            {topBar.links.map((l) => (
              <AppLink key={l.label} href={l.href} className="hidden text-sm font-medium uppercase text-white transition-colors hover:text-white/75 md:block">{l.label}</AppLink>
            ))}
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="relative bg-navy py-4" aria-label={t('mainNav')}>
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4">
          <AppLink href="/" className="flex items-center gap-3" aria-label="Fast Track Service">
            <img src={logo} alt="" className="h-[50px] w-[50px] shrink-0 object-contain" />
            <span aria-hidden="true" className="h-10 w-px bg-white/30" />
            <span className="flex flex-col font-serif uppercase leading-none text-white">
              <span className="text-[1.5rem] font-medium tracking-[0.04em]">Fast Track</span>
              <span className="mt-1 text-[0.8rem] font-medium tracking-[0.5em] text-accent">Service</span>
            </span>
          </AppLink>

          <ul className="hidden items-center gap-8 lg:flex">
            {nav.map((item) => (
              <li key={item.label} className="group relative">
                <AppLink href={item.href} className="block py-2 font-heading text-base font-medium text-mist transition-colors hover:text-white">{item.label}</AppLink>
                {item.children && (
                  <ul className="invisible absolute left-0 top-full min-w-[200px] -translate-y-2.5 rounded-b-lg bg-navy opacity-0 shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {item.children.map((c) => (
                      <li key={c.label} className="border-b border-white/10 last:border-0">
                        <AppLink href={c.href} className="block whitespace-nowrap px-4 py-3 font-heading text-sm text-mist transition-all hover:bg-accent/10 hover:text-accent">{c.label}</AppLink>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 lg:hidden">
            <button type="button" onClick={modal.open} aria-label={t('contact')} className="p-2 text-mist hover:text-accent">
              <Icon name="phone" className="h-6 w-6" />
            </button>
            <button type="button" onClick={() => setOpen(true)} aria-label={t('openMenu')} className="p-2 text-mist hover:text-white">
              <Icon name="menu" className="h-7 w-7" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile off-canvas */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} className="fixed inset-0 z-[1001] bg-black/60 lg:hidden" />
            <motion.aside
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 right-0 z-[1002] w-[85%] max-w-sm overflow-y-auto bg-navy pb-8 lg:hidden"
            >
              <button type="button" onClick={close} aria-label={t('closeMenu')} className="absolute right-4 top-3 p-2 text-white hover:text-accent">
                <Icon name="close" className="h-7 w-7" />
              </button>
              <ul className="px-4 pt-16">
                {nav.map((item) => (
                  <li key={item.label} className="border-b border-white/10">
                    <div className="flex items-center justify-between">
                      <AppLink href={item.href} onClick={close} className="flex-1 py-3 font-heading font-medium text-mist hover:text-white">{item.label}</AppLink>
                      {item.children && (
                        <button type="button" aria-label={`Toggle ${item.label}`} onClick={() => setSub(sub === item.label ? null : item.label)} className="p-2 text-mist">
                          <Icon name="chevronDown" className={`h-4 w-4 transition-transform ${sub === item.label ? 'rotate-180' : ''}`} />
                        </button>
                      )}
                    </div>
                    <AnimatePresence>
                      {item.children && sub === item.label && (
                        <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pl-4">
                          {item.children.map((c) => (
                            <li key={c.label}><AppLink href={c.href} onClick={close} className="block py-2 text-sm text-mist hover:text-accent">{c.label}</AppLink></li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                ))}
                {topBar.links.map((l) => (
                  <li key={l.label} className="border-b border-white/10">
                    <AppLink href={l.href} onClick={close} className="block py-3 font-heading font-medium uppercase text-mist hover:text-white">{l.label}</AppLink>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex gap-2 px-4">
                {LANGS.map((l) => (
                  <Link key={l} to={localizePath(basePath, l) as '/'} onClick={close} hrefLang={l}
                    className={`rounded px-3 py-1.5 text-sm font-semibold ${l === lang ? 'bg-accent text-white' : 'text-mist hover:text-accent'}`}>{l.toUpperCase()}</Link>
                ))}
              </div>
              <div className="mt-4 space-y-1 px-2 text-white">
                <a href={tel(contact.phone)} className="flex items-center gap-4 px-4 py-3 hover:text-accent"><Icon name="phone" className="h-6 w-6" />{contact.phone}</a>
                <a href={`mailto:${contact.email}`} className="flex items-center gap-4 px-4 py-3 hover:text-accent"><Icon name="mail" className="h-6 w-6" />{contact.email}</a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
