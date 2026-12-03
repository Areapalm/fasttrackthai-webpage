import type { TNode } from '../components/HtmlTree'
import { AIRPORTS, type Airport } from './airports'

const WA = 'https://wa.me/66955784906'
const wa = (text: string) => `${WA}?text=${encodeURIComponent(text)}`
const PRICE = 'Start from 3,900 ฿'

const waIcon = (size: string): TNode => ({
  t: 'svg', a: { width: size, height: size, viewBox: '0 0 24 24', fill: 'currentColor' },
  c: [{ t: 'path', a: { d: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z' } }],
})

const el = (t: string, className?: string, c?: TNode[]): TNode => ({ t, ...(className ? { a: { className } } : {}), ...(c ? { c } : {}) })
const text = (t: string, s: string, className?: string) => el(t, className, [s])
const container = (c: TNode[]) => el('div', 'container', c)

/** "Other airports" switcher shown on every Fast Track page. */
export function airportSwitcher(current: Airport['code']): TNode {
  return el('section', 'ft-airports', [container([
    text('h2', 'Fast Track at every major airport', 'section-title'),
    el('div', 'ft-airports-list', AIRPORTS.map((a): TNode => ({
      t: 'a',
      a: { href: a.path, className: `ft-airport-pill${a.code === current ? ' active' : ''}`, ...(a.code === current ? { 'aria-current': 'page' } : {}) },
      c: [el('strong', undefined, [a.code]), el('span', undefined, [`${a.name}`])],
    }))),
  ])])
}

const faqItem = (q: string, a: string): TNode => el('div', 'faq-item', [
  el('button', 'faq-question', [
    text('span', q),
    { t: 'svg', a: { width: '20', height: '20', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2' }, c: [{ t: 'path', a: { d: 'M6 9l6 6 6-6' } }] },
  ]),
  el('div', 'faq-answer', [text('p', a)]),
])

const bookCard = (icon: string, title: string, desc: string, features: string, label: string, message: string): TNode =>
  el('div', 'ft-service-card', [
    el('div', 'service-icon', [{ e: icon }]),
    text('h3', title),
    text('p', desc),
    text('div', PRICE, 'service-price'),
    text('div', features, 'service-features'),
    { t: 'a', a: { href: wa(message), className: 'ft-book-btn', target: '_blank' }, c: [waIcon('22'), label] },
  ])

/** Price section: Arrival and Departure Fast Track, same price at every airport. */
export function pricingSection(a: Airport): TNode {
  const hello = (service: string) => `Hi! I need ${service} at ${a.name} (${a.code})`
  return el('section', 'ft-services', [container([
    text('h2', `Fast Track ${a.name} Price`, 'section-title'),
    text('p', 'Choose the service that fits your needs', 'section-subtitle'),
    el('div', 'ft-services-grid ft-two', [
      bookCard('plane', 'Arrival Fast Track', 'Personal meet at the gate. Express immigration, baggage help, exit assistance.', 'Meet at gate • Priority lane • Baggage help', 'Book Arrival on WhatsApp', hello('Arrival Fast Track')),
      bookCard('takeoff', 'Departure Fast Track', 'Meet at terminal, check-in support, priority security & immigration.', 'Buggy Service • Luggage handling service • from 1,000 THB', 'Book Departure on WhatsApp', hello('Departure Fast Track')),
    ]),
  ])])
}

/** "Why choose" section, matching the services we offer: arrival, departure and buggy / luggage handling. */
export function benefitsSection(a: Airport): TNode {
  const benefit = (icon: string, h: string, p: string): TNode =>
    el('div', 'ft-benefit-card', [el('div', 'benefit-icon', [{ e: icon }]), text('h4', h), text('p', p)])
  return el('section', 'ft-benefits', [container([
    text('h2', a.code === 'HKT' ? 'Why choose Fast Track in Thailand?' : `Why choose Fast Track at ${a.name}?`, 'section-title'),
    el('div', 'ft-benefits-grid', [
      benefit('user', 'Personal Meet & Greet', 'An English and Russian speaking assistant meets you at the gate on arrival or at the terminal on departure.'),
      benefit('timer', 'Express Immigration', 'Priority lane assistance to skip the regular immigration queue.'),
      benefit('takeoff', 'Check-in & Priority Security', 'On departure: check-in support and priority security screening.'),
      benefit('luggage', 'Baggage & Buggy Service', 'Baggage help on arrival, plus luggage handling and buggy service from 1,000 THB.'),
      benefit('landing', 'Exit Assistance', 'We guide you through to the exit so you can start your trip right away.'),
      benefit('message', 'WhatsApp Support', 'Reach our team on WhatsApp before and during your journey.'),
    ]),
  ])])
}

/** Fast Track page for one airport (used for BKK, DMK, KBV and USM). */
export function buildAirportTree(a: Airport): TNode[] {
  const short = `${a.name} (${a.code})`
  const hello = (service: string) => `Hi! I need ${service} at ${a.name} (${a.code})`

  return [el('main', 'fast-track-page', [
    el('section', 'ft-hero', [
      el('div', 'ft-hero-bg'),
      el('div', 'ft-hero-image', [{ t: 'img', a: { alt: `Fast Track ${a.name}` } }]),
      container([el('div', 'ft-hero-content', [
        el('span', 'hero-badge', [{ e: 'star' }, ' Airport VIP Service']),
        text('h1', `Fast Track ${a.city} Airport (${a.code})`),
        text('p', `VIP immigration service at ${short} with priority lane access and meet & greet assistance for fast passport control, for international arrivals and departures.`),
        el('div', 'hero-buttons', [{ t: 'a', a: { href: wa(hello('Fast Track service')), className: 'btn-primary', target: '_blank' }, c: [waIcon('20'), 'Book on WhatsApp'] }]),
      ])]),
    ]),

    el('section', 'ft-what', [container([el('div', 'ft-what-content', [
      text('h2', `What is Fast Track at ${a.name}?`),
      text('p', `Fast Track at ${short} is a premium airport service that helps you move through immigration and passport control faster. A personal assistant meets you, guides you to the priority lane and supports you through the airport so your trip starts without the wait. ${a.about}`),
    ])])]),

    el('section', 'ft-key-facts', [container([
      el('h2', 'ft-key-facts-title', [el('span', 'ft-key-facts-icon', [{ e: 'key' }]), ` Key Facts About Fast Track ${a.name} (${a.code})`]),
      el('ul', 'ft-key-facts-list', [
        `Personal meet & greet with a dedicated assistant`,
        `Priority lane assistance at immigration`,
        `Arrival and departure services at ${a.code}`,
        `Fast Track from ฿3,900`,
        `English and Russian speaking assistants`,
        `Booking and support via WhatsApp`,
        `20 verified 5.0★ Google reviews`,
        `Operating since 2021`,
      ].map((s) => text('li', s))),
    ])]),

    pricingSection(a),

    benefitsSection(a),

    airportSwitcher(a.code),

    el('section', 'ft-faq', [container([
      text('h2', 'Frequently Asked Questions', 'section-title'),
      el('div', 'faq-list', [
        faqItem(`What is Fast Track at ${a.name}?`, `Fast Track is a VIP service where a personal assistant meets you at ${short} and guides you through the priority lane at immigration, with support for arrival or departure.`),
        faqItem(`How much does Fast Track cost at ${a.name}?`, `Arrival Fast Track and Departure Fast Track each start from 3,900 THB. Contact us on WhatsApp with your flight details to confirm your booking.`),
        faqItem(`What is included in Arrival Fast Track?`, 'A personal meet at the gate, express immigration, baggage help and exit assistance.'),
        faqItem(`What is included in Departure Fast Track?`, 'A meeting at the terminal, check-in support, and priority security and immigration.'),
        faqItem(`How do I book Fast Track at ${a.code}?`, 'Send us a WhatsApp message with your name, flight number, date and whether you need arrival or departure service. We recommend booking in advance so we can arrange your assistant.'),
        faqItem('Do you offer Fast Track at other airports?', `Yes. We also provide Fast Track at Bangkok Suvarnabhumi (BKK), Bangkok Don Mueang (DMK), Phuket (HKT), Krabi (KBV) and Samui (USM).`),
      ]),
    ])]),

    el('section', 'ft-cta', [container([el('div', 'cta-content', [
      text('h2', 'Ready to Skip the Airport Queues?'),
      text('p', `Book your Fast Track at ${a.name} now and start your trip stress-free`),
      el('div', 'cta-buttons', [{ t: 'a', a: { href: wa(hello('Fast Track service')), className: 'btn-whatsapp', target: '_blank' }, c: [waIcon('24'), 'Book on WhatsApp'] }]),
    ])])]),
  ])]
}
