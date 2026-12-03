import { motion } from 'motion/react'

export function BlogHeader({ title, subtitle, intro, children }: { title: string; subtitle?: string; intro?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy to-navy-mid py-12 text-center text-white md:py-16">
      <motion.div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} />
      <div className="relative mx-auto max-w-[1200px] px-4">
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
          className="mb-4 font-heading text-[2rem] font-bold leading-tight tracking-tight md:text-5xl">{title}</motion.h1>
        {subtitle && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.9 }} transition={{ delay: 0.2 }} className="mx-auto max-w-3xl text-[1.1rem] md:text-[1.2rem]">{subtitle}</motion.p>}
        {intro && <p className="mx-auto mt-3 max-w-3xl opacity-80">{intro}</p>}
        {children}
      </div>
    </section>
  )
}
