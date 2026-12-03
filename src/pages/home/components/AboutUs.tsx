import { Reveal } from '@/components/Reveal'
import { Icon } from '@/components/icons'
import { MAPS_EMBED_URL, MAPS_URL } from '@/data/location'
import type { SiteContent } from '@/data/types'

export function AboutUs({ about }: { about: SiteContent['home']['about'] }) {
  return (
    <section className="bg-white pb-20 pt-10 md:pb-24 md:pt-8">
      <div className="mx-auto max-w-[1200px] px-4">
        <Reveal className="relative flex min-h-[500px] flex-col items-stretch overflow-visible rounded-[30px] md:flex-row">
          <div className="relative z-[2] h-[360px] w-full overflow-hidden rounded-[30px] bg-slate-200 shadow-[0_4px_20px_rgba(0,0,0,0.1)] md:h-auto">
            <iframe src={MAPS_EMBED_URL} title={about.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="absolute inset-0 h-full w-full border-0" />
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer"
              className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-accent hover:text-navy">
              <Icon name="mapPin" className="h-4 w-4" />{about.mapCta}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
