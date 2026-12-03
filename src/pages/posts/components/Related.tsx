import { motion } from 'motion/react'
import { AppLink } from '@/components/AppLink'
import { ImagePlaceholder } from '@/components/ImagePlaceholder'
import { blogPhotoFor } from '@/pages/blog/photos'
import { staggerChild, staggerParent } from '@/lib/motion'
import type { SiteContent } from '@/data/types'

export function Related({ related }: { related: SiteContent['related'] }) {
  return (
    <section className="bg-[#f8f9fa] py-16">
      <div className="mx-auto max-w-[1200px] px-4">
        <h3 className="mb-12 text-center font-heading text-[2rem] font-bold text-navy">{related.title}</h3>
        <motion.div variants={staggerParent} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-8">
          {related.items.map((it) => (
            <motion.article key={it.href} variants={staggerChild} whileHover={{ y: -5 }}
              className="group overflow-hidden rounded-xl bg-white shadow-[0_4px_15px_rgba(0,0,0,0.08)] transition-shadow hover:shadow-[0_8px_25px_rgba(0,0,0,0.15)]">
              <AppLink href={it.href} className="block h-[200px] overflow-hidden" aria-label={it.title}>
                <div className="h-full transition-transform duration-500 group-hover:scale-105">{blogPhotoFor(it.href) ? <img src={blogPhotoFor(it.href)} alt={it.alt} loading="lazy" className="h-full w-full object-cover object-center" /> : <ImagePlaceholder alt={it.alt} className="h-full" />}</div>
              </AppLink>
              <div className="p-6">
                <h4 className="mb-2">
                  <AppLink href={it.href} className="font-heading text-[1.1rem] font-semibold text-navy transition-colors hover:text-accent">{it.title}</AppLink>
                </h4>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
