import { Fragment, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AppLink } from '@/components/AppLink'
import { ContactSection } from '@/components/ContactSection'
import { Icon, type IconName } from '@/components/icons'
import { Reveal } from '@/components/Reveal'
import { useSiteContent } from '@/hooks/useSiteContent'
import { useLang } from '@/hooks/useLang'
import { trDeep, useTr } from '@/i18n/tr'
import faqEn from './faq.json'

const ICONS: Record<string, IconName> = {
  about: 'building', visa: 'passport', fast_track: 'takeoff', license: 'car',
}

function Answer({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
        const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
        return m
          ? <AppLink key={i} href={m[2]} className="font-semibold text-[var(--color-navy)] underline hover:text-[var(--color-accent-hover)]">{m[1]}</AppLink>
          : <Fragment key={i}>{part}</Fragment>
      })}
    </>
  )
}

function Item({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`overflow-hidden rounded-2xl border bg-white shadow-[0_2px_10px_rgba(0,0,0,0.05)] transition-all hover:border-accent ${open ? 'border-accent shadow-[0_4px_15px_color-mix(in srgb, var(--color-accent) 15%, transparent)]' : 'border-[#e8e8e8]'}`}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}
        className={`flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-4 text-left transition-colors hover:bg-[#faf8f5] md:px-[30px] md:py-[25px] ${open ? 'bg-[#faf8f5]' : 'bg-white'}`}>
        <span className="flex-1 text-[0.95rem] font-semibold text-[#1e293b] md:text-base">{q}</span>
        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${open ? 'rotate-180 bg-accent text-white' : 'bg-[#f5f5f5] text-[#64748b]'}`}><Icon name="chevronDown" className="h-4 w-4" /></span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
            <p className="px-4 pb-4 text-[0.9rem] leading-[1.7] text-[#555] md:px-[30px] md:pb-[25px] md:text-[0.95rem]"><Answer text={a} /></p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FaqPage() {
  const { data } = useSiteContent()
  const lang = useLang()
  const tx = useTr()
  const faq = trDeep(faqEn, lang)
  useEffect(() => { document.title = tx('FAQ | Airport Fast Track, Visa & Driving License Questions - Fast Track Service') }, [tx])
  return (
    <div className="bg-[#f8f9fa]">
      <section className="bg-gradient-to-br from-[#1a1a2e] to-[#16213e] pb-12 pt-16 text-center">
        <div className="mx-auto max-w-[1200px] px-4">
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-2 text-[1.75rem] font-bold text-white md:text-[2.5rem]">{tx('Frequently Asked Questions')}</motion.h1>
          <p className="text-[1.1rem] text-white/80">{tx('Find answers to common questions about our services')}</p>
        </div>
      </section>
      <section className="pb-16 pt-8">
        <div className="mx-auto max-w-[1200px] px-4">
          <div className="relative z-10 mx-auto -mt-6 mb-8 flex max-w-[900px] flex-wrap justify-center gap-3">
            {faq.map((c) => (
              <a key={c.id} href={`#${c.id}`} className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 font-medium text-[#333] shadow-[0_2px_10px_rgba(0,0,0,0.1)] transition-all hover:-translate-y-0.5 hover:bg-accent hover:text-white hover:shadow-[0_4px_15px_color-mix(in srgb, var(--color-accent) 30%, transparent)] md:px-5 md:py-3">
                <Icon name={ICONS[c.id]} className="h-5 w-5 text-accent [a:hover_&]:text-white" /><span className="hidden md:inline">{c.title}</span>
              </a>
            ))}
          </div>
          {faq.map((c) => (
            <Reveal key={c.id} id={c.id} className="mx-2 mb-6 scroll-mt-24 rounded-xl bg-white px-4 py-6 shadow-[0_2px_15px_rgba(0,0,0,0.05)] md:mx-0 md:mb-8 md:rounded-2xl md:p-8">
              <h2 className="mb-6 flex items-center gap-3 border-b-2 border-[#f0f0f0] pb-4 text-[1.25rem] font-bold text-[#1a1a2e] md:text-[1.5rem]">
                <Icon name={ICONS[c.id]} className="h-7 w-7 text-accent" />{c.title}
              </h2>
              <div className="mx-auto flex max-w-[800px] flex-col gap-3">
                {c.items.map((it) => <Item key={it.q} {...it} />)}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-gradient-to-br from-[#1a1a2e] to-[#16213e] py-16">
        <Reveal className="mx-auto max-w-[600px] px-4 text-center">
          <h2 className="mb-2 text-[1.5rem] font-bold text-white md:text-[2rem]">{tx('Still Have Questions?')}</h2>
          <p className="mb-6 text-white/80">{tx("Can't find what you're looking for? Contact us directly!")}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://wa.me/66955784906" target="_blank" rel="noopener" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-4 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#1da851] md:w-auto"><Icon name="whatsapp" className="h-5 w-5" />WhatsApp</a>
          </div>
        </Reveal>
      </section>
      <ContactSection contact={data.contact} />
    </div>
  )
}
