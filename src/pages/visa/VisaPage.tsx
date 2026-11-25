import { createElement, useEffect, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowLeftRight, Ban, Banknote, Briefcase, Bus, CalendarDays, Camera, Car, CircleCheck, ClipboardList, Clock, Coins,
  Dumbbell, FileText, Flame, Gem, Globe, GraduationCap, Handshake, Heart, Hospital, Hourglass, House, IdCard, Key,
  Landmark, Laptop, Lightbulb, Link as LinkIcon, MapPin, MessageCircle, Plane, Presentation, ScrollText, Shirt, Shuffle,
  Sofa, ShieldCheck, Star, TreePalm, TrendingUp, Trophy, Users, Zap, type LucideIcon,
} from 'lucide-react'
import { AppLink } from '@/components/AppLink'
import { ContactSection } from '@/components/ContactSection'
import { ImagePlaceholder } from '@/components/ImagePlaceholder'
import { useSiteContent } from '@/hooks/useSiteContent'
import { useLang } from '@/hooks/useLang'
import { tr } from '@/i18n/tr'
import type { Lang } from '@/i18n/lang'
import './visa.css'
import './extras.css'

type Node = string | { i: string } | { f: string } | { img: string } | { t: string; c?: string; a?: Record<string, string>; k?: Node[] }
export interface VisaData { title: string; main: string; sections: Node[] }

const ICONS: Record<string, LucideIcon> = {
  ArrowLeftRight, Ban, Banknote, Briefcase, Bus, CalendarDays, Camera, Car, CircleCheck, ClipboardList, Clock, Coins,
  Dumbbell, FileText, Flame, Gem, Globe, GraduationCap, Handshake, Heart, Hospital, Hourglass, House, IdCard, Key,
  Landmark, Laptop, Lightbulb, Link: LinkIcon, MapPin, MessageCircle, Plane, Presentation, ScrollText, Shirt, Shuffle,
  Sofa, ShieldCheck, Star, TreePalm, TrendingUp, Trophy, Users, Zap,
}
// Hero photos live in src/assets/images/visa-pages/<key>-hero.png; the page route passes the key.
const heroPhotos = import.meta.glob('../../assets/images/visa-pages/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' }) as Record<string, string>
const heroFor = (key?: string) => Object.entries(heroPhotos).find(([path]) => path.split('/').pop()?.replace(/\.\w+$/, '') === `${key}-hero`)?.[1]
const ATTR_TEXT = new Set(['alt', 'title', 'aria-label', 'placeholder'])
const FLAG_COLORS: Record<string, string> = { MY: '#1e3a8a', MM: '#15803d' }

function propName(k: string) {
  if (k === 'viewbox') return 'viewBox'
  if (k === 'colspan') return 'colSpan'
  if (k === 'rowspan') return 'rowSpan'
  if (k.startsWith('aria-') || k.startsWith('data-')) return k
  return k.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())
}

const fadeUp = { initial: { opacity: 0, y: 22 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.12 } }

function renderNode(n: Node, key: number, idx: { sec: boolean; reduce: boolean; hero?: string; lang: Lang }): ReactNode {
  if (typeof n === 'string') return tr(n, idx.lang)
  if ('i' in n) {
    const I = ICONS[n.i]
    return <I key={key} className="inline-block h-[1em] w-[1em] align-[-0.125em]" strokeWidth={2} aria-hidden="true" />
  }
  if ('f' in n) {
    return (
      <span key={key} className="inline-flex items-center justify-center rounded-full font-bold text-white" style={{ width: '1em', height: '1em', background: FLAG_COLORS[n.f] ?? '#475569' }}>
        <span style={{ fontSize: '0.4em' }}>{n.f}</span>
      </span>
    )
  }
  if ('img' in n && idx.hero) return <img key={key} src={idx.hero} alt="" fetchPriority="high" className="h-full w-full object-cover object-center" />
  if ('img' in n) return <ImagePlaceholder key={key} alt={n.img} className="h-full w-full" showLabel={false} />
  const props: Record<string, unknown> = { key }
  if (n.c) props.className = n.c
  for (const [k, v] of Object.entries(n.a ?? {})) {
    if (k === 'style') continue
    props[propName(k)] = ATTR_TEXT.has(k) ? tr(v, idx.lang) : v
  }
  const kids = (n.k ?? []).map((c, i) => renderNode(c, i, { ...idx, sec: false }))
  if (n.t === 'a') {
    const href = (n.a?.href ?? '') as string
    if (href.startsWith('/')) {
      const { href: _h, target: _t, rel: _r, ...rest } = props as Record<string, unknown>
      void _h; void _t; void _r
      return <AppLink key={key} href={href} {...(rest as object)}>{kids}</AppLink>
    }
    if (/^https?:/.test(href)) { props.target = '_blank'; props.rel = 'noopener noreferrer' }
  }
  const isCard = !idx.reduce && n.c && /(^|\s)[\w]+-(card|step|item|block)(\s|$)/.test(n.c) && n.t === 'div'
  if (isCard) {
    return createElement(motion.div, { ...props, ...fadeUp, transition: { duration: 0.5, ease: [0.2, 0.7, 0.2, 1], delay: (key % 4) * 0.06 } }, ...kids)
  }
  return createElement(n.t, props, ...kids)
}

export function VisaPage({ data, heroKey }: { data: VisaData; heroKey?: string }) {
  const { data: site } = useSiteContent()
  const reduce = !!useReducedMotion()
  const lang = useLang()
  useEffect(() => {
    document.title = tr(data.title, lang)
  }, [data.title, lang])
  return (
    <div className={`vp ${data.main}`}>
      {data.sections.map((s, i) => {
        if (typeof s === 'string' || !('t' in s)) return null
        const props: Record<string, unknown> = { key: i, className: s.c }
        const kids = (s.k ?? []).map((c, j) => renderNode(c, j, { sec: false, reduce, hero: heroFor(heroKey), lang }))
        if (i === 0 || reduce) return createElement(s.t, props, ...kids)
        return createElement(motion[s.t as 'section'], { ...props, ...fadeUp, transition: { duration: 0.6, ease: [0.2, 0.7, 0.2, 1] } }, ...kids)
      })}
      <ContactSection contact={site.contact} />
    </div>
  )
}
