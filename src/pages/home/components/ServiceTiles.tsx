import { motion } from 'motion/react'
import { AppLink } from '@/components/AppLink'
import { Icon } from '@/components/icons'
import { useT } from '@/hooks/useT'
import { staggerChild, staggerParent } from '@/lib/motion'
import type { SiteContent } from '@/data/types'

// Drop photos into src/assets/images/services/ named after each tile's `image` key
// (fast-track, visa, driving-license, extension — .jpg/.jpeg/.png/.webp). Tiles without a photo fall back to a navy gradient.
const photos = import.meta.glob('../../../assets/images/services/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' }) as Record<string, string>
const photoFor = (key: string) => Object.entries(photos).find(([path]) => path.split('/').pop()?.replace(/\.\w+$/, '') === key)?.[1]

// Bento layout: one large tile + one wide + two small (desktop), large tile spans the row on tablet.
const LAYOUT = ['sm:col-span-2 lg:row-span-2', 'lg:col-span-2', '', '']
const TITLE = ['text-2xl lg:text-[2rem]', 'text-[1.35rem] lg:text-2xl', 'text-[1.35rem] lg:text-xl', 'text-[1.35rem] lg:text-xl']
const TINTS = ['from-sky-700 via-navy to-navy-mid', 'from-navy-mid via-navy to-[var(--color-navy-deep)]', 'from-[#1d4e89] via-navy to-[var(--color-navy-deep)]', 'from-[#2a4a7f] via-navy-mid to-navy']

export function ServiceTiles({ home }: { home: SiteContent['home'] }) {
  const t = useT()
  return (
    <section className="bg-white py-10 md:py-16">
      <div className="mx-auto max-w-[1200px] px-4">
        <h2 className="mb-8 text-center font-heading text-[2rem] font-bold leading-tight tracking-tight text-navy md:mb-12 md:text-[2.5rem]">{home.servicesTitle}</h2>
        <motion.div variants={staggerParent} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.05 }}
          className="grid auto-rows-[240px] grid-cols-1 gap-4 [grid-auto-flow:dense] sm:grid-cols-2 md:gap-5 lg:auto-rows-[250px] lg:grid-cols-4 lg:gap-6">
          {home.tiles.map((tile, i) => {
            const photo = photoFor(tile.image)
            return (
              <motion.div key={tile.title} variants={staggerChild} whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }} className={`relative ${LAYOUT[i] ?? ''}`}>
                <AppLink href={tile.href} aria-label={tile.title}
                  className="group relative block h-full overflow-hidden rounded-2xl shadow-[0_4px_18px_color-mix(in srgb, var(--color-navy-deep) 18%, transparent)] transition-shadow duration-300 hover:shadow-[0_16px_36px_color-mix(in srgb, var(--color-navy-deep) 38%, transparent)]">
                  {photo ? (
                    <img src={photo} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110" />
                  ) : (
                    <div className={`absolute inset-0 bg-gradient-to-br ${TINTS[i % TINTS.length]}`}>
                      <Icon name={tile.icon} className="absolute -bottom-6 -right-6 h-44 w-44 -rotate-12 text-white/[0.07] transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110 group-hover:text-accent/20" />
                    </div>
                  )}
                  {/* readability overlay: darker at the bottom, lifts on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/35 to-navy/10 transition-opacity duration-500 group-hover:opacity-80" />
                  {/* shine sweep */}
                  <div className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/15 opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100" />
                  <span className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl bg-navy/60 text-accent ring-1 ring-accent/40 backdrop-blur-sm transition-all duration-300 group-hover:bg-accent group-hover:text-navy group-hover:[transform:rotate(-6deg)_scale(1.08)]">
                    <Icon name={tile.icon} className="h-6 w-6" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
                    <h3 className={`mb-2 font-heading font-semibold leading-tight text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:-translate-y-1 ${TITLE[i] ?? TITLE[2]}`}>{tile.title}</h3>
                    <p className="text-[0.9rem] leading-normal text-white/90">{tile.text}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                      <span className="relative after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-300 group-hover:after:w-full">{t('learnMore')}</span>
                      <Icon name="chevronRight" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </AppLink>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
