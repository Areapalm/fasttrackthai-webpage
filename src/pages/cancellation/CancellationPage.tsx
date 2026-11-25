import { useEffect } from 'react'
import { motion } from 'motion/react'
import { ContactSection } from '@/components/ContactSection'
import { Reveal } from '@/components/Reveal'
import { useSiteContent } from '@/hooks/useSiteContent'
import dataEn from './cancellation.json'
import { useLang } from '@/hooks/useLang'
import { trDeep, useTr } from '@/i18n/tr'

type Block = { t: string; cls?: string; x: string | string[] | string[][] }

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.t === 'h3') return <h3 key={i} className="mb-2 mt-6 text-base font-bold text-[var(--color-navy)]">{b.x as string}</h3>
        if (b.t === 'p') return <p key={i} className={`mb-3 ${b.cls === 'cp-note' ? 'italic text-[#475569]' : 'text-[#475569]'}`}>{b.x as string}</p>
        if (b.t === 'table')
          return (
            <div key={i} className="my-4 overflow-x-auto">
              <table className="w-full border-collapse border border-[#e2e8f0] text-[0.95rem]">
                <tbody>
                  {(b.x as string[][]).map((r, ri) => (
                    <tr key={ri}>
                      <td className="w-[35%] border border-[#e2e8f0] bg-[#f8fafc] px-3.5 py-2.5 font-semibold text-[var(--color-navy)]">{r[0]}</td>
                      <td className="border border-[#e2e8f0] px-3.5 py-2.5 text-[#334155]">{r[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        return <ul key={i} className="mb-3 list-disc space-y-2 pl-5 text-[#334155] marker:text-navy">{(b.x as string[]).map((l) => <li key={l}>{l}</li>)}</ul>
      })}
    </>
  )
}

export function CancellationPage() {
  const { data: site } = useSiteContent()
  const lang = useLang()
  const tx = useTr()
  const data = trDeep(dataEn, lang)
  useEffect(() => { document.title = data.title }, [data.title])
  return (
    <div className="bg-[#f8fafc]">
      <section className="bg-gradient-to-br from-[#1a1a2e] to-[#16213e] px-4 py-10 text-center text-white">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-[760px]">
          <h1 className="mb-3 font-heading text-[1.75rem] font-extrabold md:text-[2rem]">{tx('Cancellation & Refund Policy')}</h1>
          <p className="mb-3 text-[1.05rem] leading-relaxed">{data.lead}</p>
          <p className="text-[0.95rem] text-white/75">{data.meta}</p>
        </motion.div>
      </section>
      <div className="mx-auto max-w-[1200px] px-4 py-12">
        <nav className="mb-8 flex flex-wrap gap-2.5">
          {data.nav.map(([href, label]) => (
            <a key={href} href={href} className="rounded-full border border-[#e2e8f0] bg-white px-4 py-2.5 text-[0.9rem] font-semibold text-[var(--color-navy)] transition-all hover:border-accent hover:bg-[var(--color-accent-tint)]">{label}</a>
          ))}
        </nav>
        {data.sections.map((s) => (
          <Reveal key={s.id} id={s.id} className="mb-6 scroll-mt-24 rounded-2xl border border-[#e6ecf5] bg-white p-6 md:px-[34px] md:py-8">
            <h2 className="mb-4 text-[1.4rem] font-bold text-[var(--color-navy)]">{s.h}</h2>
            <Blocks blocks={s.b as Block[]} />
          </Reveal>
        ))}
        <Reveal className="py-10 text-center">
          <p className="mb-4 text-[1.05rem] text-[#334155]">{data.cta}</p>
          <a href="https://wa.me/66955784906?text=Hi%21%20I%20have%20a%20question%20about%20cancelling%20or%20refunding%20a%20booking." target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-6 py-4 font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#1da851]">{tx('Message on WhatsApp')}</a>
        </Reveal>
      </div>
      <ContactSection contact={site.contact} />
    </div>
  )
}
