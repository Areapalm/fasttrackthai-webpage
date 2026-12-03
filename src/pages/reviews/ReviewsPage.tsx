import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { ContactSection } from '@/components/ContactSection'
import { Icon } from '@/components/icons'
import { Reveal } from '@/components/Reveal'
import { useSiteContent } from '@/hooks/useSiteContent'
import { useTr } from '@/i18n/tr'
import { useLang } from '@/hooks/useLang'
import { staggerChild, staggerParent } from '@/lib/motion'
import data from './reviews.json'

interface Review {
  name?: string
  rating: number
  date?: string
  text: string
  /** Original language name; set together with `translation` (English) when `text` is not English. */
  lang?: string
  translation?: string
}

const reviews = data.reviews as Review[]
const fmtDate = (d: string | undefined, lang: string) => (d ? new Date(`${d}-01`).toLocaleDateString(lang, { month: 'short', year: 'numeric' }) : undefined)
const vp = { once: true, amount: 0.1 } as const

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5 text-accent" role="img" aria-label={`${n} / 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < n ? '' : 'opacity-25'}>★</span>
      ))}
    </div>
  )
}

function ReviewCard({ r }: { r: Review }) {
  const [translated, setTranslated] = useState(false)
  const tx = useTr()
  const lang = useLang()
  return (
    <motion.article variants={staggerChild} className="flex flex-col rounded-2xl bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
      <div className="mb-3 flex items-center justify-between gap-3">
        <Stars n={r.rating} />
        <span className="text-xs text-[#64748b]">{[r.name, fmtDate(r.date, lang)].filter(Boolean).join(' · ') || tx('Google review')}</span>
      </div>
      <p lang={translated ? 'en' : undefined} className="whitespace-pre-line text-[0.95rem] leading-[1.7] text-[#444]">{translated ? r.translation : r.text}</p>
      {r.translation && (
        <button type="button" onClick={() => setTranslated(!translated)} aria-pressed={translated}
          className="mt-4 inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-full border border-[#e2e8f0] px-3 py-1.5 text-xs font-medium text-[#64748b] transition-colors hover:border-accent hover:text-navy">
          <Icon name="languages" className="h-4 w-4" />{translated ? `${tx('Show original')} (${r.lang})` : tx('Translate to English')}
        </button>
      )}
    </motion.article>
  )
}

export function ReviewsPage() {
  const { data: site } = useSiteContent()
  const tx = useTr()
  useEffect(() => { document.title = tx('Customer Reviews | Airport Fast Track & DTV Visa Service') }, [tx])
  return (
    <div className="bg-[#f8f9fa]">
      <section className="bg-gradient-to-br from-navy to-navy-mid pb-14 pt-16 text-center">
        <div className="mx-auto max-w-[1200px] px-4">
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-3 font-heading text-[1.75rem] font-bold text-white md:text-[2.5rem]">{tx("Customer Reviews")}</motion.h1>
          <p className="mb-6 text-[1.1rem] text-white/80">{tx("What our guests say about us on Google")}</p>
          <div className="inline-flex items-center gap-3 rounded-full bg-white/10 px-6 py-3 text-white">
            <span className="text-[1.75rem] font-bold">{data.rating.toFixed(1)}</span>
            <Stars n={Math.round(data.rating)} />
            <span className="text-sm text-white/80">{data.totalLabel} {tx('reviews on Google')}</span>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-[1200px] px-4">
          {reviews.length > 0 ? (
            <motion.div variants={staggerParent} initial="hidden" whileInView="show" viewport={vp} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((r) => <ReviewCard key={r.text} r={r} />)}
            </motion.div>
          ) : (
            <p className="text-center text-[#64748b]">{tx("Read all of our reviews on Google.")}</p>
          )}
          <Reveal className="mt-10 text-center">
            <a href={data.googleUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-[var(--color-accent)]">
              <Icon name="star" className="h-5 w-5" />{tx("See all reviews on Google")}</a>
          </Reveal>
        </div>
      </section>
      <ContactSection contact={site.contact} />
    </div>
  )
}
