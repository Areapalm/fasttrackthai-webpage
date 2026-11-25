import { motion } from 'motion/react'
import { AppLink } from '@/components/AppLink'
import { useContactModal } from '@/context/contactModal'
import type { SiteContent } from '@/data/types'
import heroImage from '@/assets/images/home-hero.png'

const ITEM = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] as const } },
}

export function HomeHero({ hero }: { hero: SiteContent['home']['hero'] }) {
  const modal = useContactModal()
  return (
    <section className="relative h-[85vh] max-h-[85vh] min-h-[500px] overflow-hidden">
      <img src={heroImage} alt="" fetchPriority="high" className="absolute inset-0 z-[1] h-full w-full object-cover object-center" />
      <div className="absolute inset-0 z-[2] flex items-center bg-gradient-to-br from-navy/70 to-navy/40">
        <motion.div variants={{ show: { transition: { staggerChildren: 0.15 } } }} initial="hidden" animate="show"
          className="w-full px-4 text-center text-white md:px-16 md:text-left">
          <div className="mx-auto max-w-[700px] md:mx-0">
            <motion.span variants={ITEM} className="mb-4 block font-heading text-[2.75rem] font-bold leading-[1.1] tracking-[-0.02em] md:text-[4.5rem]">{hero.title}</motion.span>
            <motion.h1 variants={ITEM} className="mb-8 text-xl font-normal opacity-90">{hero.subtitle}</motion.h1>
            <motion.div variants={ITEM} className="flex flex-col items-center gap-4 md:flex-row md:items-start">
              <motion.button type="button" onClick={modal.open} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}
                className="w-full max-w-[300px] rounded-[0.4rem] border-2 border-accent bg-accent px-[1.2rem] py-[0.6rem] text-[0.9rem] font-semibold text-white transition-colors hover:bg-transparent hover:text-accent md:w-auto">
                {hero.primary}
              </motion.button>
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className="w-full max-w-[300px] md:w-auto">
                <AppLink href={hero.secondary.href} className="inline-flex w-full items-center justify-center rounded-[0.4rem] border-2 border-white px-[1.2rem] py-[0.6rem] text-[0.9rem] font-semibold text-white transition-colors hover:bg-white hover:text-navy">
                  {hero.secondary.label}
                </AppLink>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
