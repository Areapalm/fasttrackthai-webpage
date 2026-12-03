import { Reveal } from '@/components/Reveal'
import { useContactModal } from '@/context/contactModal'
import type { SiteContent } from '@/data/types'
import worryFree from '@/assets/images/worry-free.png'
import strictAirport from '@/assets/images/strict-airport.png'
import passportPhoto from '@/assets/images/passport-photo.png'

type Home = SiteContent['home']

function Photo({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[24px] shadow-[0_12px_36px_rgba(0,32,80,0.18)] ${className}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" className="aspect-[3/2] h-full w-full object-cover" />
    </div>
  )
}

/** Reassurance for worried travelers — right after the hero. */
export function IntroSection({ intro }: { intro: Home['intro'] }) {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-4 md:grid-cols-2 md:gap-14">
        <Reveal>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.14em] text-brand-red-dark">{intro.eyebrow}</p>
          <h2 className="mb-5 font-heading text-[1.9rem] font-bold leading-tight tracking-tight text-navy md:text-[2.4rem]">{intro.title}</h2>
          {intro.paragraphs.map((p) => <p key={p} className="text-lg leading-relaxed text-body">{p}</p>)}
        </Reveal>
        <Reveal delay={0.1}><Photo src={worryFree} alt={intro.imageAlt} /></Reveal>
      </div>
    </section>
  )
}

/** Price notice — after the services. */
export function NoticeSection({ notice }: { notice: Home['notice'] }) {
  return (
    <section className="bg-accent-tint py-16 md:py-20">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-4 md:grid-cols-2 md:gap-14">
        <Reveal className="md:order-2">
          <p className="mb-3 inline-block rounded-full bg-navy px-4 py-1 text-xs font-bold uppercase tracking-[0.14em] text-white">{notice.eyebrow}</p>
          <h2 className="mb-5 font-heading text-[1.9rem] font-bold leading-tight tracking-tight text-navy md:text-[2.4rem]">{notice.title}</h2>
          <div className="relative overflow-hidden rounded-2xl border-l-[6px] border-brand-red bg-white py-7 pl-7 pr-6 shadow-[0_12px_32px_rgba(0,32,80,0.14)] md:py-9 md:pl-10 md:pr-8">
            <span aria-hidden="true" className="pointer-events-none absolute -top-4 right-5 select-none font-serif text-[9rem] leading-none text-accent/25">”</span>
            {notice.paragraphs.map((p) => (
              <p key={p} className="relative font-heading text-xl font-medium italic leading-[1.6] text-navy md:text-[1.6rem]">
                {p.split('**').map((part, i) => i % 2
                  ? <strong key={i} className="rounded-md bg-gold/60 px-1.5 font-bold not-italic text-navy-deep [box-decoration-break:clone]">{part}</strong>
                  : part)}
              </p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1} className="md:order-1"><Photo src={strictAirport} alt={notice.imageAlt} /></Reveal>
      </div>
    </section>
  )
}

/** How to get a quote — before the FAQ, with a contact button. */
export function QuoteSection({ quote }: { quote: Home['quote'] }) {
  const modal = useContactModal()
  return (
    <section className="bg-navy py-16 text-white md:py-20">
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-4 md:grid-cols-2 md:gap-14">
        <Reveal>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.14em] text-accent">{quote.eyebrow}</p>
          <h2 className="mb-6 font-heading text-[1.9rem] font-bold leading-tight tracking-tight md:text-[2.4rem]">{quote.title}</h2>
          <ol className="mb-8 space-y-4">
            {quote.steps.map((s, i) => (
              <li key={s} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-red font-bold text-white">{i + 1}</span>
                <p className="pt-1 text-lg leading-relaxed text-mist">{s}</p>
              </li>
            ))}
          </ol>
          <button type="button" onClick={modal.open}
            className="rounded-[0.4rem] border-2 border-accent bg-accent px-6 py-3 text-[0.95rem] font-semibold text-on-accent transition-colors hover:bg-transparent hover:text-accent">
            {quote.cta}
          </button>
        </Reveal>
        <Reveal delay={0.1}><Photo src={passportPhoto} alt={quote.imageAlt} /></Reveal>
      </div>
    </section>
  )
}
