import { useEffect } from 'react'
import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AppLink } from '@/components/AppLink'
import { ContactSection } from '@/components/ContactSection'
import { Icon } from '@/components/icons'
import greenHero from '@/assets/images/pages/green-channel-hero.png'
import { Reveal } from '@/components/Reveal'
import { fastTrack as dEn } from './data'
import { useLang } from '@/hooks/useLang'
import { trDeep, useTr } from '@/i18n/tr'
import { useSiteContent } from '@/hooks/useSiteContent'
import { staggerChild, staggerParent } from '@/lib/motion'

function useD() {
  const lang = useLang()
  return trDeep(dEn, lang)
}

const TITLE = 'mb-4 text-center font-display text-[1.8rem] font-bold text-navy md:text-[2.5rem]'
const SUB = 'mb-12 text-center text-[1.1rem] text-[#64748b]'
const viewport = { once: true, amount: 0.15 } as const

function Hero() {
  const d = useD()
  return (
    <section className="relative flex min-h-[660px] items-center overflow-hidden md:min-h-[580px]">
      <div className="absolute inset-0 z-[1] bg-gradient-to-br from-navy to-[var(--color-navy-mid)]" />
      <div className="absolute inset-0 z-[2]">
        <img src={greenHero} alt="" fetchPriority="high" className="h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-br from-navy/85 to-[var(--color-navy-mid)]/70" />
      </div>
      <div className="relative z-[3] mx-auto w-full max-w-[1200px] px-4">
        <motion.div variants={staggerParent} initial="hidden" animate="show" className="max-w-[700px] py-[60px] text-white">
          <motion.span variants={staggerChild} className="mb-5 inline-flex items-center gap-2 rounded-[30px] bg-gradient-to-br from-accent to-accent-dark px-6 py-2.5 text-[0.9rem] font-semibold text-white">
            <Icon name="star" className="h-4 w-4 fill-current" />{d.hero.badge}
          </motion.span>
          <motion.h1 variants={staggerChild} className="mb-5 font-display text-[2.2rem] font-bold leading-tight md:text-5xl">{d.hero.title}</motion.h1>
          <motion.p variants={staggerChild} className="mb-[30px] text-[1.1rem] leading-relaxed opacity-90 md:text-[1.25rem]">{d.hero.text}</motion.p>
          <motion.div variants={staggerChild} className="flex flex-col gap-[15px] sm:flex-row sm:flex-wrap">
            <motion.a whileHover={{ y: -2 }} href={d.hero.whatsapp.href} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-[30px] bg-gradient-to-br from-[#25D366] to-[#128C7E] px-7 py-3.5 font-semibold text-white hover:shadow-[0_6px_20px_rgba(37,211,102,0.4)]">
              <Icon name="whatsapp" className="h-5 w-5" />{d.hero.whatsapp.label}
            </motion.a>
            <motion.a whileHover={{ y: -2 }} href={d.hero.call.href}
              className="inline-flex items-center justify-center gap-2.5 rounded-[30px] border-2 border-white/30 bg-white/10 px-7 py-3.5 font-semibold text-white hover:border-white/50 hover:bg-white/20">
              <Icon name="phone" className="h-5 w-5" />{d.hero.call.label}
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function What() {
  const d = useD()
  return (
    <section className="bg-gradient-to-br from-accent to-accent-dark py-[60px]">
      <Reveal className="mx-auto max-w-[900px] px-4 text-center">
        <h2 className="mb-5 font-display text-[1.6rem] font-bold text-white md:text-[2rem]">{d.what.title}</h2>
        <p className="text-[1.15rem] leading-[1.7] text-white/95">{d.what.text}</p>
      </Reveal>
    </section>
  )
}

function KeyFacts() {
  const d = useD()
  return (
    <section aria-labelledby="ft-key-facts" className="border-y border-[#e2e8f0] bg-white py-14">
      <div className="mx-auto max-w-[1200px] px-4">
        <Reveal as="h2" className="mb-8 flex items-center justify-center gap-2 text-center font-display text-[1.75rem] font-bold leading-snug text-navy">
          <Icon name="key" className="h-7 w-7 shrink-0 text-accent" /><span id="ft-key-facts">{d.keyFacts.title}</span>
        </Reveal>
        <motion.ul variants={staggerParent} initial="hidden" whileInView="show" viewport={viewport}
          className="mx-auto grid max-w-[920px] list-none gap-x-6 gap-y-[0.85rem] p-0 md:grid-cols-2">
          {d.keyFacts.items.map((t) => (
            <motion.li key={t} variants={staggerChild} className="relative pl-[1.65rem] text-[1.05rem] font-medium leading-[1.55] text-[#334155]">
              <span className="absolute left-0 top-[0.55em] h-2 w-2 rounded-full bg-gradient-to-br from-accent to-accent-dark shadow-[0_0_0_2px_color-mix(in srgb, var(--color-accent) 25%, transparent)]" />{t}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}

function Prices() {
  const d = useD()
  const tx = useTr()
  return (
    <section className="bg-page py-20">
      <div className="mx-auto max-w-[1200px] px-4">
        <h2 className={TITLE}>{d.prices.title}</h2>
        <p className={SUB}>{d.prices.subtitle}</p>
        <motion.div variants={staggerParent} initial="hidden" whileInView="show" viewport={viewport}
          className="grid grid-cols-1 gap-[25px] md:grid-cols-3">
          {d.prices.items.map((p) => (
            <motion.div key={p.title} variants={staggerChild} whileHover={{ y: -5 }}
              className={`relative rounded-2xl border-2 px-[25px] py-[35px] text-center shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-colors hover:border-accent hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] ${p.popular ? 'border-accent bg-gradient-to-b from-[var(--color-accent-tint)] to-white' : 'border-[#e2e8f0] bg-white'}`}>
              {p.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-[20px] bg-gradient-to-br from-accent to-accent-dark px-5 py-[5px] text-[0.8rem] font-semibold text-white">{tx('Popular')}</div>}
              <div className="mb-5 flex justify-center text-accent"><Icon name={p.icon} className="h-12 w-12" /></div>
              <h3 className="mb-3 text-[1.2rem] font-semibold text-navy">{p.title}</h3>
              <p className="mb-5 text-[0.9rem] leading-relaxed text-[#64748b] md:min-h-[70px]">{p.text}</p>
              <div className="mb-[15px] text-[1.5rem] font-bold text-accent">{p.price}</div>
              <div className="border-t border-[#e2e8f0] pt-[15px] text-[0.8rem] font-medium text-[#64748b]">{p.features}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Benefits() {
  const d = useD()
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-[1200px] px-4">
        <h2 className={TITLE}>{d.benefits.title}</h2>
        <motion.div variants={staggerParent} initial="hidden" whileInView="show" viewport={viewport}
          className="mt-[50px] grid grid-cols-1 gap-[25px] md:grid-cols-3">
          {d.benefits.items.map((b) => (
            <motion.div key={b.title} variants={staggerChild}
              className="group rounded-xl bg-page p-[30px] text-center transition-colors duration-300 hover:bg-gradient-to-br hover:from-navy hover:to-[var(--color-navy-mid)]">
              <div className="mb-[15px] flex justify-center text-accent"><Icon name={b.icon} className="h-10 w-10" /></div>
              <h4 className="mb-2.5 text-[1.1rem] font-semibold text-navy transition-colors group-hover:text-white">{b.title}</h4>
              <p className="text-[0.9rem] leading-normal text-[#64748b] transition-colors group-hover:text-white">{b.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Compare() {
  const d = useD()
  return (
    <section className="border-t border-navy/[0.06] bg-page pb-20 pt-[72px]">
      <div className="mx-auto max-w-[1200px] px-4">
        <h2 className={TITLE}>{d.compare.title}</h2>
        <p className="mb-10 text-center text-[1.1rem] text-[#64748b]">{d.compare.subtitle}</p>
        <Reveal className="overflow-x-auto rounded-xl bg-white shadow-[0_4px_24px_color-mix(in srgb, var(--color-navy-deep) 8%, transparent)]">
          <table className="w-full min-w-[640px] border-collapse text-[0.95rem]">
            <thead>
              <tr>
                {d.compare.headers.map((h, i) => (
                  <th key={h} scope="col" className={`px-[18px] py-4 text-left font-display font-semibold ${i === 0 ? 'rounded-tl-xl' : ''} ${i === 2 ? 'rounded-tr-xl bg-gradient-to-b from-navy to-[var(--color-navy-deep)] text-accent' : 'bg-navy text-white'}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {d.compare.rows.map(([f, reg, vip], i) => {
                const last = i === d.compare.rows.length - 1
                const border = last ? '' : 'border-b border-[#e2e8f0]'
                return (
                  <tr key={f}>
                    <th scope="row" className={`w-[28%] bg-white px-[18px] py-3.5 text-left font-semibold text-navy ${border}`}>{f}</th>
                    <td className={`w-[36%] px-[18px] py-3.5 align-middle text-[#64748b] ${border}`}>
                      <span className="inline-flex items-center gap-1.5">{reg === 'None' || reg === 'Self-service' ? <Icon name="close" className="h-4 w-4 text-red-400" /> : null}{reg}</span>
                    </td>
                    <td className={`w-[36%] bg-gradient-to-r from-accent/[0.08] to-transparent px-[18px] py-3.5 align-middle font-semibold text-accent-dark ${border}`}>
                      <span className="inline-flex items-center gap-1.5">{vip}<Icon name="check" className="h-4 w-4 [stroke-width:3]" /></span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  )
}

function WorthCard({ data, yes }: { data: { title: string; items: string[] }; yes?: boolean }) {
  return (
    <motion.div variants={staggerChild} className={`rounded-2xl border border-[#e2e8f0] bg-page px-7 py-8 shadow-[0_4px_20px_color-mix(in srgb, var(--color-navy-deep) 6%, transparent)] ${yes ? 'border-t-[3px] border-t-accent' : 'border-t-[3px] border-t-slate-400'}`}>
      <h3 className="mb-5 flex items-start gap-2 font-display text-[1.2rem] font-bold leading-snug text-navy">
        <Icon name={yes ? 'scale' : 'alert'} className={`mt-0.5 h-6 w-6 shrink-0 ${yes ? 'text-accent' : 'text-slate-400'}`} />{data.title}
      </h3>
      <ul className="flex list-none flex-col gap-3 p-0">
        {data.items.map((t) => (
          <li key={t} className="relative pl-[1.35rem] leading-normal text-[#334155]">
            <span className={`absolute left-0 top-[0.55em] h-1.5 w-1.5 rounded-full ${yes ? 'bg-gradient-to-br from-accent to-accent-dark' : 'bg-slate-400'}`} />{t}
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

function Worth() {
  const d = useD()
  return (
    <section className="border-t border-navy/[0.06] bg-white py-[72px]">
      <div className="mx-auto max-w-[1200px] px-4">
        <h2 className={`${TITLE} mx-auto max-w-[800px] !mb-10`}>{d.worth.title}</h2>
        <motion.div variants={staggerParent} initial="hidden" whileInView="show" viewport={viewport} className="mx-auto grid max-w-[1000px] gap-7 md:grid-cols-2">
          <WorthCard data={d.worth.yes} yes />
          <WorthCard data={d.worth.no} />
        </motion.div>
      </div>
    </section>
  )
}

function Ideal() {
  const d = useD()
  return (
    <section className="bg-page py-[60px]">
      <div className="mx-auto max-w-[1200px] px-4 text-center">
        <h2 className="mb-[0.65rem] font-display text-[2rem] font-bold text-navy">{d.ideal.title}</h2>
        <p className="mx-auto mb-9 max-w-[640px] text-[1.1rem] leading-[1.55] text-[#64748b]">{d.ideal.subtitle}</p>
        <motion.div variants={staggerParent} initial="hidden" whileInView="show" viewport={viewport} className="grid grid-cols-2 gap-[15px] md:grid-cols-3 lg:grid-cols-6">
          {d.ideal.items.map((it) => (
            <motion.div key={it.text} variants={staggerChild} whileHover={{ y: -3 }}
              className="flex flex-col items-center gap-2 rounded-xl border border-[#e2e8f0] bg-white px-[15px] py-5 text-[0.9rem] font-medium text-[#334155] shadow-[0_2px_10px_rgba(0,0,0,0.05)] transition-colors hover:border-accent hover:shadow-[0_4px_15px_rgba(0,0,0,0.1)]">
              <Icon name={it.icon} className="h-6 w-6 text-accent" />{it.text}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

const FIELD = 'rounded-[10px] border-2 border-[#e2e8f0] bg-white px-4 py-3.5 text-base text-[#334155] outline-none transition placeholder:text-[#64748b] focus:border-accent focus:shadow-[0_0_0_3px_color-mix(in srgb, var(--color-accent) 20%, transparent)] font-heading'

function BookingForm() {
  const d = useD()
  const tx = useTr()
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    const msg = [
      'Hi! I want to book Fast Track at Phuket Airport.',
      `Name: ${f.name}`, `Phone: ${f.phone}`, `Flight: ${f.flight}`, `Service: ${f.service}`,
      `Date: ${f.date}`, `Time: ${f.time}`, `Passengers: ${f.pax}`, f.notes ? `Notes: ${f.notes}` : '',
    ].filter(Boolean).join('\n')
    window.open(`${d.form.wa}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
  }
  const asDate = (type: 'date' | 'time') => ({
    onFocus: (e: React.FocusEvent<HTMLInputElement>) => { e.currentTarget.type = type },
    onBlur: (e: React.FocusEvent<HTMLInputElement>) => { if (!e.currentTarget.value) e.currentTarget.type = 'text' },
  })
  const L = 'mb-2 text-[0.95rem] font-semibold text-[#334155]'
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-[1200px] px-4">
        <Reveal className="mx-auto max-w-[800px] rounded-[20px] bg-page px-5 py-[30px] shadow-[0_10px_40px_rgba(0,0,0,0.1)] md:p-[50px]">
          <div className="mb-10 text-center">
            <h2 className="mb-2.5 flex items-center justify-center gap-2 font-display text-[2rem] font-bold text-navy"><Icon name="clipboard" className="h-7 w-7 text-accent" />{d.form.title}</h2>
            <p className="text-[#64748b]">{d.form.subtitle}</p>
          </div>
          <form onSubmit={submit} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div className="flex flex-col"><label htmlFor="ft-name" className={L}>{tx('Full Name *')}</label><input id="ft-name" name="name" required placeholder={tx('John Smith')} className={FIELD} /></div>
              <div className="flex flex-col"><label htmlFor="ft-phone" className={L}>{tx('Phone / WhatsApp *')}</label><input id="ft-phone" name="phone" type="tel" required placeholder={tx('+66 XXX XXX XXXX')} className={FIELD} /></div>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="flex flex-col"><label htmlFor="ft-flight" className={L}>{tx('Flight Number *')}</label><input id="ft-flight" name="flight" required placeholder="TG 123" className={FIELD} /></div>
              <div className="flex flex-col">
                <label htmlFor="ft-service" className={L}>{tx('Service Type *')}</label>
                <select id="ft-service" name="service" required defaultValue="" className={FIELD}>
                  <option value="">{tx('-- Select --')}</option>
                  {d.form.services.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              <div className="flex flex-col"><label htmlFor="ft-date" className={L}>{tx('Date *')}</label><input id="ft-date" name="date" type="text" required placeholder={tx('Select date')} {...asDate('date')} className={FIELD} /></div>
              <div className="flex flex-col"><label htmlFor="ft-time" className={L}>{tx('Time *')}</label><input id="ft-time" name="time" type="text" required placeholder={tx('Select time')} {...asDate('time')} className={FIELD} /></div>
              <div className="flex flex-col">
                <label htmlFor="ft-pax" className={L}>{tx('Passengers *')}</label>
                <select id="ft-pax" name="pax" required className={FIELD}>{['1', '2', '3', '4', '5', '6+'].map((n) => <option key={n}>{n}</option>)}</select>
              </div>
            </div>
            <div className="flex flex-col"><label htmlFor="ft-notes" className={L}>{tx('Notes (optional)')}</label><textarea id="ft-notes" name="notes" rows={3} placeholder={tx('Special requests, wheelchair, child seats, etc.')} className={`${FIELD} min-h-[80px] resize-y`} /></div>
            <div className="pt-2.5 text-center">
              <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} type="submit"
                className="inline-flex items-center gap-2.5 rounded-[30px] bg-gradient-to-br from-[#25D366] to-[#128C7E] px-10 py-4 text-[1.1rem] font-semibold text-white hover:shadow-[0_6px_20px_rgba(37,211,102,0.4)]">
                <Icon name="whatsapp" className="h-5 w-5" />{d.form.submit}
              </motion.button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function Faq() {
  const d = useD()
  const [active, setActive] = useState<number | null>(null)
  return (
    <section className="bg-page py-20">
      <div className="mx-auto max-w-[1200px] px-4">
        <h2 className={TITLE}>{d.faq.title}</h2>
        <motion.div variants={staggerParent} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.05 }} className="mx-auto mt-[50px] max-w-[800px]">
          {d.faq.items.map((f, i) => {
            const open = active === i
            return (
              <motion.div key={f.q} variants={staggerChild} className="mb-[15px] overflow-hidden rounded-xl border border-[#e2e8f0] bg-white">
                <button type="button" aria-expanded={open} onClick={() => setActive(open ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-[25px] py-5 text-left font-heading text-base font-semibold text-navy">
                  <span>{f.q}</span>
                  <Icon name="chevronDown" className={`h-5 w-5 shrink-0 text-accent transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                      <p className="px-[25px] pb-5 leading-relaxed text-[#64748b]">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

function Guides() {
  const d = useD()
  return (
    <section aria-labelledby="ft-related" className="border-t border-navy/[0.08] bg-white pb-[52px] pt-11 md:pb-16 md:pt-14">
      <div className="mx-auto max-w-[1200px] px-4">
        <h2 id="ft-related" className={TITLE}>{d.guides.title}</h2>
        <p className="mx-auto -mt-2 mb-8 max-w-[640px] text-center leading-relaxed text-[#64748b]">{d.guides.intro}</p>
        <ul className="mx-auto max-w-[800px] list-none p-0">
          {d.guides.items.map((g) => (
            <li key={g.href} className="border-b border-[#e2e8f0] first:border-t">
              <AppLink href={g.href} className="group flex items-center justify-between gap-4 rounded-lg py-4 pl-1 pr-1 font-heading text-[0.94rem] font-semibold leading-snug text-navy transition-colors hover:bg-accent/[0.06] hover:text-[var(--color-accent-hover)] md:py-[18px] md:pr-2 md:text-base">
                <span>{g.label}</span>
                <Icon name="arrowRight" className="h-[18px] w-[18px] shrink-0 text-accent transition-transform group-hover:translate-x-1" />
              </AppLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Cta() {
  const d = useD()
  return (
    <section className="bg-gradient-to-br from-navy to-[var(--color-navy-mid)] py-20">
      <Reveal className="mx-auto max-w-[600px] px-4 text-center">
        <h2 className="mb-[15px] font-display text-[1.8rem] font-bold text-white md:text-[2.5rem]">{d.cta.title}</h2>
        <p className="mb-[30px] text-[1.15rem] text-white/80">{d.cta.text}</p>
        <div className="flex flex-col items-center justify-center gap-[15px] sm:flex-row">
          <motion.a whileHover={{ y: -3 }} href={d.cta.whatsapp.href} target="_blank" rel="noopener noreferrer"
            className="inline-flex w-full max-w-[280px] items-center justify-center gap-2.5 rounded-[30px] bg-gradient-to-br from-[#25D366] to-[#128C7E] px-8 py-4 text-[1.1rem] font-semibold text-white hover:shadow-[0_8px_25px_rgba(37,211,102,0.4)] sm:w-auto sm:max-w-none">
            <Icon name="whatsapp" className="h-6 w-6" />{d.cta.whatsapp.label}
          </motion.a>
          <motion.a whileHover={{ y: -3 }} href={d.cta.call.href}
            className="inline-flex w-full max-w-[280px] items-center justify-center gap-2.5 rounded-[30px] bg-gradient-to-br from-accent to-accent-dark px-8 py-4 text-[1.1rem] font-semibold text-white hover:shadow-[0_8px_25px_color-mix(in srgb, var(--color-accent) 40%, transparent)] sm:w-auto sm:max-w-none">
            <Icon name="phone" className="h-6 w-6" />{d.cta.call.label}
          </motion.a>
        </div>
      </Reveal>
    </section>
  )
}

export function GreenChannelPage() {
  const { data } = useSiteContent()
  const tx = useTr()
  useEffect(() => { document.title = tx('Phuket Airport Green Channel & Fast Track — VIP Immigration Service - Fast Track Service') }, [tx])
  return (
    <>
      <Hero />
      <What />
      <KeyFacts />
      <Prices />
      <Benefits />
      <Compare />
      <Worth />
      <Ideal />
      <BookingForm />
      <Faq />
      <Guides />
      <Cta />
      <ContactSection contact={data.contact} />
    </>
  )
}
