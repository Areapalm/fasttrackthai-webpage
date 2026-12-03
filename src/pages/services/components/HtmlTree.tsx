import { createElement as ce, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { motion } from 'motion/react'
import {
  AlarmClock, Baby, BadgeCheck, Banknote, Bike, Briefcase, Building, Building2, Bus, Calendar, Car, ChefHat, CircleAlert, CircleCheck,
  CircleDollarSign, ClipboardList, Clock, Coins, CreditCard, Crown, File, Gem, Globe, GraduationCap, Hand, Handshake, HardHat, Heart,
  Hotel, House, KeyRound, Landmark, Lightbulb, Lock, Luggage, Martini, MessageCircle, Monitor, Moon, Package, PartyPopper, PawPrint,
  PenLine, Plane, PlaneLanding, PlaneTakeoff, Radio, RefreshCw, Sailboat, Scale, ScrollText, Search, ShieldCheck, Shirt, Smile,
  Sofa, Sparkles, Star, Target, Timer, TreePalm, TrendingUp, Truck, Umbrella, User, Users, Utensils, Waves, Wrench, Zap, BookUser, ChevronLeft, ChevronRight,
  type LucideIcon,
} from 'lucide-react'
import { AppLink } from '@/components/AppLink'
import { tr } from '@/i18n/tr'
import type { Lang } from '@/i18n/lang'

const ICONS: Record<string, LucideIcon> = {
  circleCheck: CircleCheck, users: Users, timer: Timer, clock: Clock, alarm: AlarmClock, plane: Plane, star: Star, car: Car,
  message: MessageCircle, briefcase: Briefcase, clipboard: ClipboardList, palm: TreePalm, coins: Coins, house: House, crown: Crown,
  shield: ShieldCheck, moon: Moon, handshake: Handshake, globe: Globe, building: Building2, dollar: CircleDollarSign, baby: Baby,
  utensils: Utensils, calendar: Calendar, refresh: RefreshCw, file: File, takeoff: PlaneTakeoff, zap: Zap, key: KeyRound,
  luggage: Luggage, scale: Scale, scroll: ScrollText, landmark: Landmark, package: Package, chef: ChefHat, sparkles: Sparkles,
  gradcap: GraduationCap, martini: Martini, wrench: Wrench, party: PartyPopper, heart: Heart, bus: Bus, umbrella: Umbrella,
  waves: Waves, hotel: Hotel, building2: Building, sailboat: Sailboat, hand: Hand, radio: Radio, bike: Bike, bulb: Lightbulb,
  shirt: Shirt, landing: PlaneLanding, target: Target, user: User, smile: Smile, alert: CircleAlert, pen: PenLine, search: Search,
  monitor: Monitor, banknote: Banknote, card: CreditCard, sofa: Sofa, hardhat: HardHat, truck: Truck, passport: BookUser,
  paw: PawPrint, lock: Lock, gem: Gem, trending: TrendingUp, badge: BadgeCheck,
}

export type TNode = string | { e: string } | { f: string } | { t: string; a?: Record<string, unknown>; c?: TNode[] }

const placeholder = (dark: boolean) => {
  const [a, b] = dark ? ['#64748b', '#334155'] : ['#e2e8f0', '#f1f5f9']
  const stroke = dark ? '#ffffff55' : '#94a3b8aa'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="300" fill="url(#g)"/><g fill="none" stroke="${stroke}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${dark ? '' : '<rect x="172" y="122" width="56" height="56" rx="8"/><circle cx="188" cy="138" r="5"/><path d="M172 170l16-14 14 12 10-8 16 14"/>'}</g></svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}
const PH_LIGHT = placeholder(false)
const PH_DARK = placeholder(true)

const ATTR: Record<string, string> = {
  colspan: 'colSpan', rowspan: 'rowSpan', maxlength: 'maxLength', autocomplete: 'autoComplete', tabindex: 'tabIndex',
  novalidate: 'noValidate', readonly: 'readOnly', inputmode: 'inputMode', enctype: 'encType', cellpadding: 'cellPadding',
}
const BOOL = new Set(['required', 'disabled', 'checked', 'multiple', 'readonly', 'hidden', 'open', 'novalidate', 'autofocus'])

function hasTok(cls: string | undefined, re: RegExp) { return !!cls && cls.split(/\s+/).some((c) => re.test(c)) }
const isGridLike = (cls?: string) => hasTok(cls, /(-|^)(grid|steps|timeline)(-new)?$/)
const isFaqItem = (cls?: string) => hasTok(cls, /(^|-)faq-item$/)
const isFaqQ = (cls?: string) => hasTok(cls, /(^|-)faq-question$/)
const isFaqA = (cls?: string) => hasTok(cls, /(^|-)faq-answer$/)

const gridParent = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } }
const gridChild = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.5 } } }

interface Env {
  hero?: boolean
  stagger?: boolean
  faq?: { active: boolean; toggle: () => void }
  inAnswer?: boolean
  heroSrc?: string
  lang?: Lang
}

function createElement(tag: unknown, props: Record<string, unknown>, kids?: ReactNode) {
  return Array.isArray(kids) ? (kids.length > 0 ? ce(tag as string, props, kids) : ce(tag as string, props)) : kids == null ? ce(tag as string, props) : ce(tag as string, props, kids)
}

function Emoji({ name }: { name: string }) {
  const I = ICONS[name] ?? CircleCheck
  return <I className="svc-ico" strokeWidth={1.9} aria-hidden="true" />
}

function FaqGroup({ node, env }: { node: Extract<TNode, { t: string }>; env: Env }) {
  const [active, setActive] = useState<number | null>(null)
  const nodes = node.c ?? []
  const order = nodes.map((c) => typeof c !== 'string' && 't' in c && isFaqItem(c.a?.className as string))
  const kids = nodes.map((c, i) => {
    if (order[i]) {
      const my = order.slice(0, i).filter(Boolean).length
      return renderNode(c as TNode, i, { ...env, stagger: false, faq: { active: active === my, toggle: () => setActive(active === my ? null : my) } })
    }
    return renderNode(c, i, env)
  })
  return createElement(node.t, { className: node.a?.className as string }, kids)
}


/** Horizontally scrolling row of cards with left/right buttons; cards keep their 4-per-row width. */
function Carousel({ className, children }: { className: string; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })
  const update = () => {
    const el = track.current
    if (!el) return
    setEdge({ start: el.scrollLeft <= 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 })
  }
  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  const step = (dir: number) => {
    const el = track.current
    if (!el) return
    const card = el.firstElementChild as HTMLElement | null
    const w = (card?.offsetWidth ?? 280) + 20
    el.scrollBy({ left: dir * w, behavior: 'smooth' })
  }
  return (
    <div className="ve-carousel">
      <button type="button" className="ve-carousel-btn ve-carousel-prev" aria-label="Previous" disabled={edge.start} onClick={() => step(-1)}><ChevronLeft strokeWidth={2.2} /></button>
      <div ref={track} className={className} onScroll={update}>{children}</div>
      <button type="button" className="ve-carousel-btn ve-carousel-next" aria-label="Next" disabled={edge.end} onClick={() => step(1)}><ChevronRight strokeWidth={2.2} /></button>
    </div>
  )
}

function Answer({ props, children, tag, open }: { props: Record<string, unknown>; children: ReactNode; tag: string; open: boolean }) {
  const style: CSSProperties = { ...(props.style as CSSProperties) }
  if (open && /(^|\s)faq-answer(\s|$)/.test(String(props.className))) style.maxHeight = '1200px'
  return createElement(tag, { ...props, style }, children)
}

function waMessage(form: HTMLFormElement) {
  const sec = form.closest('section')
  const h = sec?.querySelector('h2')?.textContent?.trim() || 'Booking request'
  const lines = [`*${h}*`, '']
  const seen = new Set<string>()
  Array.from(form.elements).forEach((el) => {
    const f = el as HTMLInputElement
    if (!f.name && !f.id) return
    if (f.type === 'submit' || f.type === 'button' || f.type === 'hidden') return
    const key = f.name || f.id
    if (seen.has(key)) return
    let label = ''
    if (f.id) label = form.querySelector(`label[for="${f.id}"]`)?.textContent ?? ''
    if (!label) label = f.closest('label,.form-group')?.querySelector('label')?.textContent ?? ''
    if (!label) label = f.placeholder || key
    label = label.replace(/[*:]/g, '').trim()
    let v = f.value
    if (f.type === 'checkbox') { v = f.checked ? 'Yes' : 'No' }
    if (f.type === 'radio' && !f.checked) return
    seen.add(key)
    if (v) lines.push(`*${label}:* ${v}`)
  })
  return lines.join('\n')
}

const TEXT_ATTRS = new Set(['alt', 'title', 'aria-label', 'placeholder', 'ariaLabel'])

function renderNode(n: TNode, key: number | string, env: Env): ReactNode {
  if (typeof n === 'string') return tr(n, env.lang ?? 'en')
  if ('e' in n) return <Emoji key={key} name={n.e} />
  if ('f' in n) return <span key={key} className="svc-flag">{n.f}</span>
  const a = n.a ?? {}
  const cls = a.className as string | undefined
  const props: Record<string, unknown> = { key }
  for (const [k, v] of Object.entries(a)) {
    const nk = ATTR[k] ?? k
    props[nk] = BOOL.has(k) && v === '' ? true : typeof v === 'string' && TEXT_ATTRS.has(k) ? tr(v, env.lang ?? 'en') : v
  }
  let tag = n.t
  const childEnv: Env = { ...env, faq: undefined, stagger: false }
  if (hasTok(cls, /(^|-)hero$/) || tag === 'section' && hasTok(cls, /hero$/)) childEnv.hero = true
  if (isGridLike(cls)) childEnv.stagger = true
  if (env.inAnswer) childEnv.inAnswer = true

  if (tag === 'img') {
    props.src = env.hero ? (env.heroSrc ?? PH_DARK) : PH_LIGHT
    props.draggable = false
    props.alt = props.alt ?? ''
    return createElement(env.stagger ? ((motion as never)['img'] as string) : 'img', props)
  }
  if (tag === 'svg' || ['path', 'circle', 'rect', 'line', 'polyline', 'polygon', 'g', 'ellipse'].includes(tag)) {
    return createElement(tag, props, (n.c ?? []).map((c, i) => renderNode(c, i, childEnv)))
  }
  if (tag === 'a') {
    const href = String(a.href ?? '')
    const kids = (n.c ?? []).map((c, i) => renderNode(c, i, childEnv))
    if (href.startsWith('/') && !href.startsWith('//')) {
      delete props.key
      return <AppLink key={key} {...(props as object)} href={href}>{kids}</AppLink>
    }
    if (a.target === '_blank') props.rel = 'noopener noreferrer'
    return createElement(env.stagger ? motion.a : 'a', { ...props, ...(env.stagger ? { variants: gridChild } : {}) }, kids)
  }
  if (tag === 'select') {
    const sel = (n.c ?? []).find((o) => typeof o !== 'string' && 't' in o && o.a?.selected !== undefined) as { a?: Record<string, unknown> } | undefined
    if (sel) props.defaultValue = sel.a?.value ?? ''
    const kids = (n.c ?? []).map((o) => {
      if (typeof o !== 'string' && 't' in o && o.a?.selected !== undefined) {
        const { selected: _s, ...rest } = o.a
        void _s
        return { ...o, a: rest }
      }
      return o
    })
    return createElement('select', props, kids.map((c, i) => renderNode(c as TNode, i, childEnv)))
  }
  if (tag === 'option') {
    delete props.selected
    return createElement('option', props, (n.c ?? []).map((c, i) => renderNode(c, i, childEnv)))
  }
  if (hasTok(cls, /^ve-services-carousel$/)) {
    return <Carousel key={key} className={cls as string}>{(n.c ?? []).map((c, i) => renderNode(c, i, { ...childEnv, stagger: false }))}</Carousel>
  }
  if (tag === 'form') {
    props.onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      window.open('https://wa.me/66955784906?text=' + encodeURIComponent(waMessage(e.currentTarget)), '_blank', 'noopener')
    }
    props.noValidate = undefined
    return createElement('form', props, (n.c ?? []).map((c, i) => renderNode(c, i, childEnv)))
  }
  if (tag === 'section') {
    const hero = childEnv.hero
    const kids = (n.c ?? []).map((c, i) => renderNode(c, i, childEnv))
    return createElement(
      motion.section,
      {
        ...props,
        initial: { opacity: 0, y: hero ? 0 : 28 },
        ...(hero ? { animate: { opacity: 1 } } : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.05 } }),
        transition: { duration: 0.6, ease: [0.2, 0.7, 0.2, 1] },
      },
      kids,
    )
  }
  // FAQ handling
  if ((n.c ?? []).some((c) => typeof c !== 'string' && 't' in c && isFaqItem(c.a?.className as string)) && !env.faq) {
    return <FaqGroup key={key} node={n as never} env={childEnv} />
  }
  if (env.faq && isFaqItem(cls)) {
    props.className = `${cls}${env.faq.active ? ' active' : ''}`
  }
  if (env.faq && isFaqQ(cls)) {
    props.onClick = env.faq.toggle
    props.role = 'button'
    props.tabIndex = 0
    props['aria-expanded'] = env.faq.active
    props.onKeyDown = (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); env.faq!.toggle() } }
  }
  if (env.faq && isFaqItem(cls)) {
    const kids = (n.c ?? []).map((c, i) => {
      if (typeof c !== 'string' && 't' in c && isFaqA(c.a?.className as string)) {
        const p: Record<string, unknown> = { key: i, ...(c.a ?? {}) }
        return <Answer key={i} props={p} tag={c.t} open={env.faq!.active}>{(c.c ?? []).map((x, j) => renderNode(x, j, childEnv))}</Answer>
      }
      if (typeof c !== 'string' && 't' in c && isFaqQ(c.a?.className as string)) {
        return renderNode(c, i, { ...childEnv, faq: env.faq })
      }
      return renderNode(c, i, childEnv)
    })
    return createElement(tag, props, kids)
  }
  const kids = (n.c ?? []).map((c, i) => renderNode(c, i, childEnv))
  const grid = isGridLike(cls)
  if (grid || env.stagger) {
    const M = (motion as unknown as Record<string, string>)[tag]
    if (M) {
      const extra: Record<string, unknown> = {}
      if (grid) Object.assign(extra, { variants: gridParent, initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.05 } })
      else Object.assign(extra, { variants: gridChild })
      return createElement(M, { ...props, ...extra }, kids)
    }
  }
  return createElement(tag, props, kids)
}

export function HtmlTree({ nodes, heroSrc, lang }: { nodes: TNode[]; heroSrc?: string; lang?: Lang }) {
  return <>{nodes.map((n, i) => renderNode(n, i, { heroSrc, lang }))}</>
}
