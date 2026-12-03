import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AppLink } from '@/components/AppLink'
import { ContactSection } from '@/components/ContactSection'
import { Icon } from '@/components/icons'
import { Reveal } from '@/components/Reveal'
import { RichText } from '@/components/RichText'
import services from './data/services.json'
import visa from './data/phuket-visa-service.json'
import { useSiteContent } from '@/hooks/useSiteContent'
import { useLang } from '@/hooks/useLang'
import { trDeep, useTr } from '@/i18n/tr'
import { staggerChild, staggerParent } from '@/lib/motion'

// Card photos live in src/assets/images/visa-hub/ and services-hub/, named by the map below. Cards without a photo keep the grey gradient.
const cardPhotos = import.meta.glob('../../assets/images/{visa-hub,services-hub}/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' }) as Record<string, string>
const PHOTO_KEY: Record<string, string> = {
  'dtv-visa-thailand': 'dtv',
  'retirement-visa-thailand': 'retirement',
  'education-visa-thailand': 'education',
  'multiple-entry-tourist-visa-metv': 'metv',
  'visa-run-border-run': 'visa-run',
  'driving-license-bangkok': 'driving-license',
  'visa-extension-phuket': 'extension',
  'fast-track-bangkok': 'fast-track-bangkok',
  'fast-track-don-mueang': 'fast-track-don-mueang',
  'fast-track-phuket': 'fast-track-phuket',
  'fast-track-krabi': 'fast-track-krabi',
  'fast-track-samui': 'fast-track-samui',
}
const photoFor = (href: string) => {
  const key = PHOTO_KEY[href.split('/').pop() ?? '']
  return Object.entries(cardPhotos).find(([path]) => path.split('/').pop()?.replace(/\.\w+$/, '') === key)?.[1]
}

interface Hub {
  path: string
  metaTitle: string
  title: string
  subtitle?: string
  intro?: string
  cards: { title: string; text: string; features: string[]; button: string; href: string }[]
  faq?: { title: string; items: { q: string; a: string }[] }
}

const hubs = [services, visa] as unknown as Hub[]

function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [active, setActive] = useState<number | null>(null)
  return (
    <div className="mx-auto flex max-w-[800px] flex-col gap-4">
      {items.map((f, i) => {
        const open = active === i
        return (
          <div key={f.q} className="overflow-hidden rounded-xl border border-[#e8e8e8] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.05)] transition-shadow hover:shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
            <button type="button" aria-expanded={open} onClick={() => setActive(open ? null : i)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left font-heading text-base font-semibold text-navy transition-colors hover:text-accent md:px-8 md:py-6 md:text-[1.1rem]">
              <span>{f.q}</span>
              <Icon name="chevronDown" className={`h-5 w-5 shrink-0 text-accent transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                  <p className="px-5 pb-5 leading-[1.7] text-[#555] md:px-8 md:pb-6"><RichText text={f.a} /></p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

function HubPage({ path }: { path: string }) {
  const lang = useLang()
  const tx = useTr()
  const d = trDeep(hubs.find((l) => l.path === path) as Hub, lang)
  const { data } = useSiteContent()
  const visa = path === '/phuket-visa-service'
  useEffect(() => { document.title = d.metaTitle }, [d.metaTitle])
  return (
    <div className="bg-[#f8fafc]">
      <div className="mx-auto max-w-[1200px] px-4 pb-4 pt-12">
        <header className="mb-12 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="mb-4 font-heading text-[2rem] font-bold leading-[1.2] tracking-[-0.01em] text-navy md:text-5xl">{d.title}</motion.h1>
          {d.subtitle && <p className="mx-auto max-w-[1100px] text-[1.1rem] text-[#1a1a2e] md:text-[1.2rem]">{d.subtitle}</p>}
        </header>
        <motion.div variants={staggerParent} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.05 }}
          className="my-8 grid gap-6 md:my-12 md:gap-8 lg:grid-cols-2">
          {d.cards.map((c) => {
            const photo = photoFor(c.href)
            return (
              <motion.div key={c.href} variants={staggerChild} whileHover={{ y: -6 }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-[0_2px_6px_rgba(0,48,104,0.06),0_12px_32px_rgba(0,48,104,0.14)] transition-shadow duration-300 hover:shadow-[0_4px_10px_rgba(0,48,104,0.08),0_22px_48px_rgba(0,48,104,0.22)] sm:min-h-[260px] sm:flex-row">
                <div className="relative aspect-[3/2] w-full shrink-0 overflow-hidden bg-gradient-to-br from-slate-500 to-slate-700 sm:aspect-auto sm:w-[45%]">
                  {photo ? (
                    <img src={photo} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[350ms] group-hover:scale-[1.04]" />
                  ) : (
                    <div role="img" aria-label={c.title} className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.12),transparent_55%)] transition-transform duration-[350ms] group-hover:scale-[1.04]" />
                  )}
                </div>
                <AppLink href={c.href} aria-label={c.title} className="absolute inset-0 z-[5]" />
                <div className="flex flex-1 flex-col justify-center gap-4 p-5 md:p-6">
                  <h3 className="font-heading text-[1.25rem] font-extrabold leading-tight tracking-[0.01em] text-navy md:text-[1.4rem]">{c.title}</h3>
                  {c.text && <p className="text-[#555]">{c.text}</p>}
                  <div className="flex flex-col gap-2.5">
                    {c.features.map((f) => (
                      <div key={f} className="flex items-center gap-3 text-[0.95rem] text-[#333]"><Icon name="checkCircle" className="h-4 w-4 shrink-0 text-accent" />{f}</div>
                    ))}
                  </div>
                  <div className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-accent to-accent-dark px-5 py-3 text-center font-bold text-white shadow-[0_6px_20px_color-mix(in_srgb,var(--color-accent)_30%,transparent)] sm:w-fit">
                    {c.button}<Icon name="arrowRight" className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
      {d.faq && (
        <section className="py-12 md:py-20">
          <div className="mx-auto max-w-[1200px] px-4">
            <Reveal as="h2" className={`mb-12 text-center font-heading font-bold leading-[1.2] tracking-[-0.01em] text-navy ${visa ? 'text-[1.5rem] md:text-[1.75rem]' : 'text-[1.75rem] md:text-[2.5rem]'}`}>{d.faq.title}</Reveal>
            <Faq items={d.faq.items} />
          </div>
        </section>
      )}
      {visa && (
        <section className="bg-gradient-to-br from-navy to-[var(--color-navy-mid)] py-16 text-center text-white">
          <Reveal className="mx-auto max-w-[600px] px-4">
            <h2 className="mb-2 font-heading text-[1.5rem] font-bold md:text-[2rem]">{tx('Need Visa Help in Thailand?')}</h2>
            <p className="mb-6 text-white/90">{tx("Contact us for a free consultation — we'll find the best visa solution for you")}</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="https://wa.me/66955784906" target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-6 py-3.5 font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#1da851]"><Icon name="whatsapp" className="h-5 w-5" />{tx('Ask via WhatsApp')}</a>
            </div>
          </Reveal>
        </section>
      )}
      <ContactSection contact={data.contact} />
    </div>
  )
}

export const ServicesHubPage = () => <HubPage path="/services" />
export const VisaHubPage = () => <HubPage path="/phuket-visa-service" />
