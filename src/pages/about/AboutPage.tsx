import { useEffect } from 'react'
import { motion } from 'motion/react'
import { AppLink } from '@/components/AppLink'
import { ContactSection } from '@/components/ContactSection'
import { Icon, type IconName } from '@/components/icons'
import aboutHero from '@/assets/images/pages/about-hero.png'
import { Reveal } from '@/components/Reveal'
import { useContactModal } from '@/context/contactModal'
import { MAPS_URL } from '@/data/location'
import { useSiteContent } from '@/hooks/useSiteContent'
import { useTr } from '@/i18n/tr'
import { staggerChild, staggerParent } from '@/lib/motion'

const WRAP = 'mx-auto max-w-[1200px] px-4'
const TITLE = 'mb-6 border-b-2 border-accent pb-3 font-heading text-[1.75rem] font-bold text-navy'
const vp = { once: true, amount: 0.1 } as const

const SERVICES: [string, string][] = [
  ['Fast Track Bangkok (BKK)', '/services/fast-track-bangkok'],
  ['Fast Track Don Mueang (DMK)', '/services/fast-track-don-mueang'],
  ['Fast Track Phuket (HKT)', '/services/fast-track-phuket'],
  ['Fast Track Krabi (KBV)', '/services/fast-track-krabi'],
  ['Fast Track Samui (USM)', '/services/fast-track-samui'],
  ['Visa Thailand', '/phuket-visa-service'],
  ['Driving License Thailand', '/services/driving-license-bangkok'],
  ['Extension 30, 60, 90 Days', '/services/visa-extension-phuket'],
]

const WHY: { icon: IconName; h: string; p: string }[] = [
  { icon: 'crown', h: 'Professional Service', p: 'VIP airport Fast Track and personal assistance.' },
  { icon: 'headset', h: 'Personal Assistance', p: 'A dedicated assistant, 7 days a week.' },
  { icon: 'star', h: '5-Star Google Reviews', p: 'Recognized by our clients for attentive service.' },
  { icon: 'shieldCheck', h: 'Trusted Since 2021', p: 'Reliable support and memorable experiences.' },
  { icon: 'users', h: '1,000+ Clients', p: 'Helping clients feel at home in Thailand.' },
]

export function AboutPage() {
  const { data } = useSiteContent()
  const tx = useTr()
  const modal = useContactModal()
  useEffect(() => { document.title = tx('About Fast Track Service | Airport Fast Track & Visa Assistance in Thailand Since 2021') }, [tx])
  return (
    <div className="bg-[#f8f9fa]">
      <section className="relative flex min-h-[660px] items-center overflow-hidden px-0 py-16 text-center md:min-h-[580px]">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-500 to-slate-700"><img src={aboutHero} alt="" fetchPriority="high" className="h-full w-full object-cover object-center" /></div>
        <div className="absolute inset-0 bg-[linear-gradient(135deg,color-mix(in_srgb,var(--color-navy-deep)_75%,transparent),rgba(26,58,92,0.65))]" />
        <div className={`${WRAP} relative w-full`}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="mb-2 font-heading text-[2.5rem] font-bold text-white">{tx("About Fast Track Service")}</h1>
            <p className="mx-auto max-w-[640px] text-[1.15rem] text-white/90">{tx("Airport Fast Track and visa assistance in Thailand. One team to take care of your arrival, your paperwork and your stay.")}</p>
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className={WRAP}>
          <h2 className={TITLE}>{tx("Who We Are")}</h2>
          <Reveal>
            <p className="mb-4 text-[1.1rem] leading-[1.7] text-[#333]">{tx("Fast Track Service helps travelers and expats move through Thailand with less waiting and less stress. Since 2021, we have provided airport Fast Track at Bangkok, Phuket and Krabi airports, assistance with Thailand visas including the DTV, driving licenses and 30-day stamp extensions.")}</p>
            <p className="mb-4 text-[1.1rem] leading-[1.7] text-[#333]">{tx("From the moment you land to the day your documents are ready, a dedicated assistant is by your side. We value transparency, speed and trust, and we keep communication simple through WhatsApp.")}</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#f8fafc] py-12">
        <div className={WRAP}>
          <h2 className={TITLE}>{tx("Our Services")}</h2>
          <motion.div variants={staggerParent} initial="hidden" whileInView="show" viewport={vp} className="flex flex-wrap gap-3">
            {SERVICES.map(([label, h]) => (
              <motion.div key={h} variants={staggerChild}>
                <AppLink href={h} className="inline-block rounded-full border-2 border-[#e2e8f0] bg-white px-[1.2rem] py-[0.6rem] font-medium text-navy transition-all hover:border-accent hover:bg-[var(--color-accent-tint)]">{tx(label)}</AppLink>
              </motion.div>
            ))}
            <motion.div variants={staggerChild}>
              <AppLink href="/services" className="inline-block rounded-full border-2 border-accent bg-accent px-[1.2rem] py-[0.6rem] font-medium text-navy transition-all hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)]">{tx("All Services")}</AppLink>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className={WRAP}>
          <h2 className={TITLE}>{tx("Why Choose Us")}</h2>
          <motion.div variants={staggerParent} initial="hidden" whileInView="show" viewport={vp} className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-6">
            {WHY.map((w) => (
              <motion.div key={w.h} variants={staggerChild} whileHover={{ y: -4 }} className="rounded-2xl bg-[#f8fafc] p-6 text-center shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
                <div className="mb-3 flex justify-center text-accent"><Icon name={w.icon} className="h-8 w-8" /></div>
                <h3 className="mb-2 text-base font-semibold text-navy">{tx(w.h)}</h3>
                <p className="text-[0.9rem] leading-normal text-[#64748b]">{tx(w.p)}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="bg-[#f8fafc] py-12">
        <div className={WRAP}>
          <h2 className={TITLE}>{tx("Where We Are")}</h2>
          <p className="mb-5 max-w-[640px] text-[1.1rem] leading-[1.7] text-[#333]">{tx("Our office is on Thep Krasattri Rd, Ratsada, Phuket Town. We assist travelers at airports across Thailand and stay in touch via WhatsApp or email.")}</p>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 font-semibold text-white transition-colors hover:bg-accent hover:text-navy"><Icon name="mapPin" className="h-4 w-4" />{tx("Open in Google Maps")}</a>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className={WRAP}>
          <h2 className={TITLE}>{tx("Contacts")}</h2>
          <div className="flex flex-col items-start gap-4 md:flex-row md:flex-wrap md:items-center">
            <a href="tel:+66955784906" className="inline-block px-4 py-2 font-medium text-navy transition-colors hover:text-accent">+66 955784906</a>
            <a href="mailto:airportfasttrack.visathai@gmail.com" className="inline-block px-4 py-2 font-medium text-navy transition-colors hover:text-accent">airportfasttrack.visathai@gmail.com</a>
            <div className="flex gap-4">
              <a href="https://wa.me/66955784906" target="_blank" rel="noopener noreferrer" className="rounded-lg bg-accent px-4 py-2 font-semibold text-navy transition-colors hover:bg-[var(--color-accent)]">{tx("WhatsApp")}</a>
            </div>
            <button type="button" onClick={modal.open} className="cursor-pointer rounded-full bg-navy px-6 py-3 font-semibold text-white transition-colors hover:bg-accent hover:text-navy">{tx("Contact Us")}</button>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-navy to-navy-mid py-16 text-center">
        <div className={WRAP}>
          <Reveal>
            <h2 className="mb-2 font-heading text-[2rem] font-bold text-white">{tx("Have Questions?")}</h2>
            <p className="mb-6 text-white/90">{tx("Write to us — we are happy to help with any consultation.")}</p>
            <button type="button" onClick={modal.open} className="cursor-pointer rounded-full bg-accent px-10 py-4 font-heading text-[1.1rem] font-semibold text-navy transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_4px_15px_rgba(255,255,255,0.3)]">{tx("Contact Us")}</button>
          </Reveal>
        </div>
      </section>
      <ContactSection contact={data.contact} />
    </div>
  )
}
