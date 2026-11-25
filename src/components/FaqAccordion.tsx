import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Icon } from '@/components/icons'
import { RichText } from '@/components/RichText'
import { staggerChild, staggerParent } from '@/lib/motion'

export function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [active, setActive] = useState<number | null>(null)
  return (
    <motion.div variants={staggerParent} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.05 }} className="mx-auto max-w-[800px]">
      {items.map((f, i) => {
        const open = active === i
        return (
          <motion.div key={f.q + i} variants={staggerChild} className="mb-[15px] overflow-hidden rounded-xl border border-[#e2e8f0] bg-white">
            <button type="button" aria-expanded={open} onClick={() => setActive(open ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-[25px] py-5 text-left font-heading text-base font-semibold text-navy">
              <span>{f.q}</span>
              <Icon name="chevronDown" className={`h-5 w-5 shrink-0 text-accent transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                  <p className="whitespace-pre-line px-[25px] pb-5 leading-relaxed text-[#64748b]"><RichText text={f.a} /></p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )
      })}
    </motion.div>
  )
}
