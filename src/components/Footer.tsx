import { AppLink } from '@/components/AppLink'
import { Icon } from '@/components/icons'
import logo from '@/assets/logo.png'
import type { SiteContent } from '@/data/types'

interface Props {
  footer: SiteContent['footer']
  socials: SiteContent['socials']
  contact: SiteContent['contact']
}

const ITEM = 'mb-4 flex items-center gap-3 text-mist [&_svg]:shrink-0 [&_svg]:text-accent'
const LINK = 'text-sm transition-colors hover:text-accent'

export function Footer({ footer, socials, contact }: Props) {
  const find = (icon: string) => socials.find((s) => s.icon === icon)?.href ?? '#'

  return (
    <footer className="bg-navy pt-12 text-white">
      <div className="mx-auto max-w-[1200px] px-4">
        <div className="mb-8 grid grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-8">
          <div>
            <h3 className="mb-4 text-xl font-semibold">{footer.infoTitle}</h3>
            <div className={ITEM}><Icon name="phone" /><a className={LINK} href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}>{contact.phone}</a></div>
            <div className={ITEM}><Icon name="whatsapp" /><a className={LINK} href={find('whatsapp')} target="_blank" rel="noopener noreferrer">WhatsApp</a></div>
            <div className={ITEM}><Icon name="mail" /><a className={LINK} href={`mailto:${contact.email}`}>{contact.email}</a></div>
            <div className={ITEM}><Icon name="mapPin" /><span className="text-sm">{contact.location}</span></div>
            <a href={find('whatsapp')} target="_blank" rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-2 rounded-full border border-gold/60 bg-gold/10 px-5 py-2 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-navy-deep">
              <Icon name="headphones" className="h-4 w-4" />{footer.freeConsult}
            </a>
            <div className="mt-7 max-w-[260px] border-t border-white/10 pt-6">
              <AppLink href="/" className="flex items-center gap-3" aria-label="Fast Track Service">
                <img src={logo} alt="" className="h-[50px] w-[50px] shrink-0 object-contain" />
                <span aria-hidden="true" className="h-10 w-px bg-white/30" />
                <span className="flex flex-col font-serif uppercase leading-none text-white">
                  <span className="text-[1.5rem] font-medium tracking-[0.04em]">Fast Track</span>
                  <span className="mt-1 text-[0.8rem] font-medium tracking-[0.5em] text-accent">Service</span>
                </span>
              </AppLink>
              <p className="mt-3.5 text-[0.85rem] leading-snug text-mist/90">{footer.tagline}</p>
              <a href={footer.dbd.href} target="_blank" rel="noopener noreferrer"
                className="mt-4 flex items-center gap-3 rounded-[10px] border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.03] px-4 py-[0.7rem] text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-accent">
                <Icon name="badgeCheck" className="h-6 w-6 shrink-0 text-accent" />{footer.dbd.label}
                <Icon name="externalLink" className="ml-auto h-3.5 w-3.5 shrink-0 text-mist/60" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-xl font-semibold">{footer.quickLinksTitle}</h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2">
              {footer.quickLinks.map((l) => (
                <AppLink key={l.label} href={l.href} className="py-1 text-sm text-mist transition-colors hover:text-accent">{l.label}</AppLink>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-xl font-semibold">{footer.followTitle}</h3>
            <div className="flex flex-wrap gap-4">
              {socials.map((s) => (
                <a key={s.label} href={s.href} title={s.label} aria-label={s.label} target="_blank" rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center text-mist transition-all hover:-translate-y-0.5 hover:text-accent">
                  <Icon name={s.icon} className="h-6 w-6" />
                </a>
              ))}
            </div>
            <h3 className="mb-2 mt-4 text-xl font-semibold">{footer.reviewsTitle}</h3>
            <a href={footer.reviews.href} target="_blank" rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2.5 rounded-[10px] border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.03] px-5 py-[0.7rem] transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-[0_4px_12px_color-mix(in srgb, var(--color-accent) 15%, transparent)]">
              <Icon name="google" className="h-[22px] w-[22px]" />
              <div className="flex flex-col items-start gap-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="text-[1.15rem] font-bold text-white">{footer.reviews.score}</span>
                  <span className="flex text-[#FFD700]">{Array.from({ length: 5 }, (_, i) => <Icon key={i} name="star" className="h-4 w-4 fill-current" />)}</span>
                </div>
                <span className="whitespace-nowrap text-xs text-gray-400">{footer.reviews.text}</span>
              </div>
            </a>
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-4 border-t border-gray-700 py-5">
          <span className="text-xs font-medium uppercase tracking-[1.5px] text-gray-500">{footer.acceptLabel}</span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {footer.payments.map((p) => (
              <span key={p} className="inline-flex h-[30px] items-center justify-center gap-1 whitespace-nowrap rounded-[5px] border border-white/10 bg-white/[0.07] px-3 text-xs font-bold tracking-wider text-[#c9d1d9] transition-all hover:border-accent/40 hover:text-accent">
                {p === 'Bank' && <Icon name="bank" className="h-4 w-4 opacity-80" />}
                {p === 'Crypto' && <Icon name="crypto" className="h-4 w-4 opacity-80" />}
                {p === 'QR Code' && <Icon name="qr" className="h-4 w-4 opacity-80" />}
                {p}
              </span>
            ))}
          </div>
          <span className="flex items-center gap-1 text-[0.7rem] italic text-gray-500"><Icon name="lock" className="h-3 w-3" />{footer.secure}</span>
        </div>

      </div>

      <div className="bg-brand-red py-3 text-center text-[0.9rem] text-white">
        <p className="mx-auto max-w-[1200px] px-4">
          {footer.copyright}
          {footer.legal.map((l) => (
            <span key={l.label}> | <AppLink href={l.href} className="hover:underline">{l.label}</AppLink></span>
          ))}
        </p>
      </div>
    </footer>
  )
}
