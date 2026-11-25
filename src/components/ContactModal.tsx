import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Icon } from '@/components/icons'
import { useTr } from '@/i18n/tr'
import type { SiteContent } from '@/data/types'

interface Props {
  open: boolean
  onClose: () => void
  modal: SiteContent['modal']
  socials: SiteContent['socials']
  contact: SiteContent['contact']
}

export function ContactModal({ open, onClose, modal, socials, contact }: Props) {
  const tx = useTr()
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  const handle = (href: string) => {
    const last = href.replace(/\/+$/, '').split('/').pop() ?? ''
    return /^\d+$/.test(last) ? `+${last}` : `@${last}`
  }
  const social = (icon: string) => socials.find((x) => x.icon === icon)
  const channels = [
    { key: 'phone', icon: 'phone' as const, label: modal.phonePlaceholder, value: contact.phone, href: `tel:${contact.phone.replace(/[^\d+]/g, '')}`, external: false },
    { key: 'email', icon: 'mail' as const, label: 'Email', value: contact.email, href: `mailto:${contact.email}`, external: false },
    ...(['whatsapp', 'instagram', 'facebook'] as const).flatMap((k) => {
      const x = social(k)
      return x ? [{ key: k, icon: x.icon, label: x.label, value: k === 'whatsapp' ? contact.phone : handle(x.href), href: x.href, external: true }] : []
    }),
  ]

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[10000] overflow-y-auto bg-black/80 backdrop-blur-[5px]"
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            role="dialog" aria-modal="true" aria-label={modal.title}
            initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            className="relative mx-auto my-[5%] w-[90%] max-w-[480px] overflow-hidden rounded-2xl bg-navy shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
          >
            <button type="button" onClick={onClose} aria-label={tx('Close')} className="absolute right-5 top-4 z-10 text-white transition-colors hover:text-accent">
              <Icon name="close" className="h-7 w-7" />
            </button>
            <div className="flex flex-col">
              <div className="flex flex-1 flex-col justify-center bg-gradient-to-br from-navy-mid to-navy p-8">
                <h3 className="mb-6 pr-8 text-2xl font-semibold text-white">{modal.title}</h3>
                <ul className="flex flex-col gap-3">
                  {channels.map((c) => (
                    <li key={c.key}>
                      <a href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="group flex items-center gap-4 rounded-xl bg-white/10 px-4 py-3 text-white transition-all hover:-translate-y-0.5 hover:bg-white/20">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors group-hover:bg-accent group-hover:text-navy"><Icon name={c.icon} className="h-5 w-5" /></span>
                        <span className="min-w-0">
                          <span className="block text-sm text-white/70">{c.label}</span>
                          <span className="block truncate font-semibold">{c.value}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
