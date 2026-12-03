import { motion } from 'motion/react'
import { Icon } from '@/components/icons'
import { staggerChild, staggerParent } from '@/lib/motion'
import type { SiteContent } from '@/data/types'

export function Advantages({ home }: { home: SiteContent['home'] }) {
  return (
    <section className="bg-navy py-16 text-white">
      <div className="mx-auto max-w-[1200px] px-4">
        <h2 className="sr-only">{home.advantagesTitle}</h2>
        <motion.div variants={staggerParent} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}
          className="mx-auto grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-8 lg:grid-cols-5 lg:gap-4">
          {home.advantages.map((a) => (
            <motion.div key={a.title} variants={staggerChild} whileHover={{ y: -5 }}
              className="rounded-xl bg-white/5 p-8 text-center lg:px-[0.65rem] lg:py-6">
              <div className="mb-6 flex justify-center text-accent"><Icon name={a.icon} className="h-12 w-12" /></div>
              <h3 className="mb-4 font-heading text-2xl font-semibold text-white lg:text-[1.1rem]">{a.title}</h3>
              <p className="leading-relaxed text-mist lg:text-[0.9rem] lg:leading-[1.45]">{a.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
