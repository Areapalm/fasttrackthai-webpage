import { motion } from 'motion/react'
import { Icon } from '@/components/icons'
import { Reveal } from '@/components/Reveal'
import { useContactModal } from '@/context/contactModal'
import type { SiteContent } from '@/data/types'

export function ContactSection({ contact }: { contact: SiteContent['contact'] }) {
  const modal = useContactModal()
  return (
    <section className="border-t border-[#e0e0e0] bg-white py-16">
      <Reveal className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-8 px-4 md:flex-row md:items-center">
        <div className="flex-1 md:pr-8">
          <h2 className="mb-4 font-heading text-[2rem] font-bold leading-tight tracking-tight text-navy md:text-[2.5rem]">{contact.title}</h2>
          <p className="text-[1.1rem] leading-relaxed text-body">{contact.text}</p>
        </div>
        <div className="flex flex-col items-start gap-4 md:items-end">
          <motion.button type="button" onClick={modal.open} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}
            className="rounded-xl bg-gradient-to-br from-accent to-accent-dark px-8 py-4 text-[1.1rem] font-semibold text-white shadow-[0_4px_12px_color-mix(in srgb, var(--color-accent) 30%, transparent)] hover:shadow-[0_8px_24px_color-mix(in srgb, var(--color-accent) 40%, transparent)]">
            {contact.button}
          </motion.button>
          <a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`} className="flex items-center gap-2 font-semibold text-navy hover:text-accent">
            <Icon name="phone" className="h-5 w-5" />{contact.phone}
          </a>
        </div>
      </Reveal>
    </section>
  )
}
