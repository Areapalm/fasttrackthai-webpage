import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { AppLink } from '@/components/AppLink'
import { ContactSection } from '@/components/ContactSection'
import { ImagePlaceholder } from '@/components/ImagePlaceholder'
import { useSiteContent } from '@/hooks/useSiteContent'
import { useT } from '@/hooks/useT'
import { useLang } from '@/hooks/useLang'
import { trDeep } from '@/i18n/tr'
import { staggerChild, staggerParent } from '@/lib/motion'
import { BlogHeader } from './components/BlogHeader'
import { blogPhotoFor } from './photos'
import type { BlogCard, BlogListing } from './types'

// Blog index and blog category archives (12 posts at a time, with a "Load more" button).
export function BlogPage({ d: dEn }: { d: BlogListing }) {
  const { data } = useSiteContent()
  const lang = useLang()
  const d = trDeep(dEn, lang)
  const t = useT()
  const [shown, setShown] = useState(12)
  useEffect(() => { if (d.metaTitle) document.title = d.metaTitle }, [d.metaTitle])
  return (
    <>
      <BlogHeader title={d.title} subtitle={d.subtitle} intro={d.intro}>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {d.filters.map((f, i) => (
            <AppLink key={f} href={d.filterHrefs[i] || '/blog'} className={`rounded-[25px] border-2 px-5 py-2 text-[0.95rem] font-semibold transition-colors ${d.active === f ? 'border-accent bg-accent text-white' : 'border-white/30 text-white hover:border-accent hover:text-accent'}`}>{f}</AppLink>
          ))}
        </div>
      </BlogHeader>
      <section className="bg-[#f8f9fa] py-12 md:py-16">
        <div className="mx-auto max-w-[1200px] px-4">
          <motion.div variants={staggerParent} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.05 }} className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {d.cards.slice(0, shown).map((c: BlogCard) => (
              <motion.article key={c.href} variants={staggerChild} whileHover={{ y: -6 }} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-shadow hover:shadow-[0_8px_30px_rgba(0,0,0,0.14)]">
                <AppLink href={c.href} className="relative block h-[250px] overflow-hidden" aria-label={c.title}>
                  <div className="h-full transition-transform duration-300 group-hover:scale-105">
                    {blogPhotoFor(c.href) ? <img src={blogPhotoFor(c.href)} alt={c.alt || c.title} loading="lazy" className="h-full w-full object-cover object-center" /> : <ImagePlaceholder alt={c.alt || c.title} className="h-full" />}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center bg-navy/80 opacity-0 transition-opacity group-hover:opacity-100"><span className="rounded-lg bg-accent px-5 py-2.5 font-semibold text-white">{t('readMore')}</span></div>
                </AppLink>
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-4 flex flex-wrap items-center gap-3">
                    {c.date && <time className="text-[0.9rem] font-semibold uppercase tracking-wide text-accent">{c.date}</time>}
                    {c.category && <span className="rounded-[15px] bg-accent/20 px-3 py-1 text-[0.8rem] font-semibold tracking-wide text-accent">{c.category}</span>}
                  </div>
                  <h3 className="mb-4"><AppLink href={c.href} className="font-heading text-[1.3rem] font-semibold leading-snug text-navy transition-colors hover:text-accent">{c.title}</AppLink></h3>
                  <p className="flex-1 leading-relaxed text-[#6c757d]">{c.excerpt}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
          {shown < d.cards.length && (
            <div className="mt-10 text-center">
              <motion.button whileHover={{ y: -2 }} type="button" onClick={() => setShown((n) => n + 12)} className="rounded-xl bg-gradient-to-br from-accent to-accent-dark px-10 py-3.5 font-semibold text-white">{t('loadMore')}</motion.button>
            </div>
          )}
        </div>
      </section>
      <ContactSection contact={data.contact} />
    </>
  )
}
