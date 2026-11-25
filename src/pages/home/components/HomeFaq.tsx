import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AppLink } from '@/components/AppLink'
import { Icon } from '@/components/icons'
import { staggerChild, staggerParent } from '@/lib/motion'
import type { SiteContent } from '@/data/types'

export function HomeFaq({ home }: { home: SiteContent['home'] }) {
  const [active, setActive] = useState<number | null>(null)
  return (
    <section className="bg-[#f8f9fa] py-12 md:py-20">
      <div className="mx-auto max-w-[1200px] px-4">
        <h2 className="mb-8 text-center font-heading text-[2rem] font-bold leading-tight tracking-tight text-navy md:mb-12 md:text-[2.5rem]">{home.faqTitle}</h2>
        <motion.div variants={staggerParent} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} className="mx-auto flex max-w-[800px] flex-col gap-4">
          {home.faq.map((f, i) => {
            const isOpen = active === i
            return (
              <motion.div key={f.q} variants={staggerChild} className="overflow-hidden rounded-xl border border-[#e8e8e8] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.05)] transition-shadow hover:shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
                <button type="button" aria-expanded={isOpen} onClick={() => setActive(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-heading text-base font-semibold text-navy transition-colors hover:text-accent md:px-8 md:py-6 md:text-[1.1rem]">
                  <span>{f.q}</span>
                  <Icon name="chevronDown" className={`h-6 w-6 shrink-0 text-accent transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                      <p className="px-6 pb-5 leading-[1.7] text-[#555] md:px-8 md:pb-6">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </motion.div>
        <div className="mt-10 text-center">
          <AppLink href={home.faqMore.href} className="group inline-flex items-center gap-2 text-[1.1rem] font-semibold text-navy transition-colors hover:text-accent">
            {home.faqMore.label}
            <Icon name="arrowRight" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </AppLink>
        </div>
      </div>
    </section>
  )
}
