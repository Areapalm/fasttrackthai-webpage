import type { PageRoute } from '../types'
import type { TNode } from './components/HtmlTree'
import fastTrackPhuket from './data/fast-track-phuket.json'
import { ServicePage } from './ServicePage'
import drivingLicenseBangkok from './data/driving-license-bangkok.json'
import visaExtensionPhuket from './data/visa-extension-phuket.json'
import { AIRPORTS } from './fast-track/airports'
import { airportSwitcher, benefitsSection, buildAirportTree, pricingSection } from './fast-track/buildTree'

/** Phuket page: WhatsApp is the only contact method, same two-option pricing as the other airports, and a link to them. */
export function phuketTree(): TNode[] {
  const isCall = (n: TNode): boolean => typeof n !== 'string' && 't' in n && n.t === 'a' && String(n.a?.href ?? '').startsWith('tel:')
  const strip = (nodes: TNode[]): TNode[] =>
    nodes.filter((n) => !isCall(n)).flatMap((n): TNode[] => {
      if (typeof n === 'string' || !('t' in n)) return [n]
      const kids = n.c ? strip(n.c) : n.c
      const out = { ...n, ...(kids ? { c: kids } : {}) }
      if (out.a?.className === 'ft-benefits') return [benefitsSection(AIRPORTS.find((x) => x.code === 'HKT')!)]
      if (out.a?.className === 'ft-services') return [pricingSection(AIRPORTS.find((x) => x.code === 'HKT')!)]
      // add the airport switcher right before the FAQ
      if (out.a?.className === 'fast-track-page' && out.c) {
        const i = out.c.findIndex((c) => typeof c !== 'string' && 't' in c && c.a?.className === 'ft-faq')
        out.c = [...out.c.slice(0, i), airportSwitcher('HKT'), ...out.c.slice(i)]
      }
      return [out]
    })
  return strip(fastTrackPhuket as TNode[])
}

const TITLES: Record<string, string> = {
  BKK: 'Fast Track Bangkok Airport (BKK) — VIP Immigration & Priority Lane - Fast Track Service',
  DMK: 'Fast Track Don Mueang Airport (DMK) — VIP Immigration & Priority Lane - Fast Track Service',
  KBV: 'Fast Track Krabi Airport (KBV) — VIP Immigration & Priority Lane - Fast Track Service',
  USM: 'Fast Track Samui Airport (USM) — VIP Immigration & Priority Lane - Fast Track Service',
}

export const serviceRoutes: PageRoute[] = [
  { path: '/services/driving-license-bangkok', Component: () => <ServicePage tree={drivingLicenseBangkok as TNode[]} title="Thai Driving License in Bangkok — Get Your License - Fast Track Service" accent="var(--color-accent)" heroKey="driving-license" /> },
  { path: '/services/visa-extension-phuket', Component: () => <ServicePage tree={visaExtensionPhuket as TNode[]} title="Visa Extension in Thailand \u2014 Stay Longer in Thailand (30, 60, 90 Days) - Fast Track Service" heroKey="visa-extension" /> },
  { path: '/services/fast-track-phuket', Component: () => <ServicePage tree={phuketTree()} title="Fast Track Phuket Airport (HKT) — VIP Immigration & Priority Lane - Fast Track Service" heroKey="fast-track-phuket" /> },
  ...AIRPORTS.filter((a) => a.code !== 'HKT').map((a): PageRoute => ({
    path: a.path,
    Component: () => <ServicePage tree={buildAirportTree(a)} title={TITLES[a.code]} heroKey={a.path.split('/').pop()} />,
  })),
]
