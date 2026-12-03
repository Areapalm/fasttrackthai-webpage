import type { IconName } from '@/components/icons'

const WA = 'https://wa.me/66955784906'

export const fastTrack = {
  hero: {
    badge: 'Official Airport VIP Service',
    title: 'Fast Track Thailand',
    text: 'VIP immigration service at Phuket International Airport (HKT) with priority lane access and meet & greet assistance for fast passport control. It is available for international arrivals and departures.',
    whatsapp: { label: 'Book on WhatsApp', href: `${WA}?text=Hi!%20I%20need%20Fast%20Track%20service%20at%20Phuket%20Airport` },
    call: { label: 'Call Us', href: 'tel:+66955784906' },
  },
  what: {
    title: 'What is Fast Track in Thailand?',
    text: 'Fast Track at Phuket Airport is a premium airport service that allows you to bypass long queues at immigration and passport control at Phuket International Airport (HKT). Our personal assistant meets you at the aircraft door or at the terminal entrance and guides you through all airport procedures via dedicated priority lanes.',
  },
  keyFacts: {
    title: 'Key Facts About Fast Track Phuket Airport (HKT)',
    items: [
      'Pass immigration in 5–10 minutes instead of 20–90 minutes',
      'Available for all international flights at HKT, 24/7',
      'Meet & greet at the gate or terminal entrance',
      'Priority immigration lane (no queues)',
      'From ฿3,900 per person for VIP service',
      'Trusted by 1,000+ clients',
      'Rated 5.0★ on Google',
      'Operating since 2021',
    ],
  },
  prices: {
    title: 'Fast Track Phuket Airport Price',
    subtitle: 'Choose the service that fits your needs',
    items: [
      { icon: 'plane', title: 'Arrival Fast Track', text: 'Personal meet at the gate, express immigration, baggage help and exit assistance.', price: 'Start from 3,900 ฿', features: 'Meet at gate • VIP immigration • Luggage help' },
      { icon: 'takeoff', title: 'Departure Fast Track', text: 'Meet at the terminal, check-in support, priority security and immigration.', price: 'Start from 3,900 ฿', features: 'Priority check-in • Fast security • VIP lane' },
      { icon: 'luggage', title: 'Buggy & Luggage Handling', text: 'Luggage handling and buggy service through the airport, available with or without Fast Track.', price: 'from 1,000 ฿', features: 'Buggy service • Luggage handling • Easy movement' },
    ] as { icon: IconName; title: string; text: string; price: string; features: string; popular?: boolean }[],
  },
  benefits: {
    title: 'Why choose Fast Track in Thailand?',
    items: [
      { icon: 'timer', title: 'Save Time', text: 'Skip queues that can take 30-60 minutes. Get through in under 10 minutes.' },
      { icon: 'user', title: 'Personal Assistant', text: 'English and Russian speaking staff to guide you through every step.' },
      { icon: 'star', title: 'VIP Treatment', text: 'Dedicated fast lanes for immigration and security checkpoints.' },
      { icon: 'luggage', title: 'Luggage Help', text: 'Porter service included. We handle your bags from start to finish.' },
      { icon: 'smile', title: 'Stress-Free', text: 'No confusion, no waiting. Start your vacation immediately.' },
      { icon: 'moon', title: '24/7 Available', text: 'Service available for all flights, any time of day or night.' },
    ] as { icon: IconName; title: string; text: string }[],
  },
  compare: {
    title: 'Fast Track vs Regular Immigration at Phuket Airport',
    subtitle: 'Compare waiting times, service, and overall experience',
    headers: ['Feature', 'Regular Immigration', 'Fast Track VIP'],
    rows: [
      ['Average Wait Time', '45–150 minutes', 'Under 5 minutes'],
      ['Immigration Lane', 'Standard Public Queue', 'Priority / Diplomatic Window'],
      ['Personal Greeting', 'None', 'Met at gate with name sign'],
      ['Baggage Assistance', 'Self-service', 'Porter Available'],
      ['Flight Monitoring', 'None', '24/7 Real-time Tracking'],
      ['Delay Rebooking', 'None', 'Free Rebooking'],
      ['Support Channel', 'None', 'WhatsApp Until Completion'],
      ['TDAC assistance', 'None', 'We fill it out for you'],
    ] as [string, string, string][],
  },
  worth: {
    title: 'When is Fast Track actually worth it?',
    yes: { title: 'When Fast Track is Worth It', items: ['Peak season (Nov–Mar)', 'Multiple flights arriving at the same time', 'Traveling with kids or older family members', 'Short transfer time with re-check-in and baggage pickup'] },
    no: { title: 'When You May Not Need It', items: ['Late night or very early morning arrivals', 'Low season (Sep–Oct)', 'Light passenger traffic'] },
  },
  ideal: {
    title: 'Who Needs it?',
    subtitle: 'Travelers who want to skip the queues at the airport',
    items: [
      { icon: 'briefcase', text: 'Business travelers' },
      { icon: 'users', text: 'Families with children' },
      { icon: 'accessibility', text: 'Elderly passengers' },
      { icon: 'globe', text: 'First-time visitors' },
      { icon: 'crown', text: 'VIP guests' },
      { icon: 'alarm', text: 'Anyone who values time' },
    ] as { icon: IconName; text: string }[],
  },
  form: {
    title: 'Book Fast Track',
    subtitle: "Send us your flight details and we'll arrange everything",
    services: ['Arrival Fast Track', 'Departure Fast Track', 'Arrival + Departure', 'Buggy & Luggage Handling'],
    submit: 'Book via WhatsApp',
    wa: WA,
  },
  faq: {
    title: 'Frequently Asked Questions',
    items: [
      { q: 'What is Fast Track at Phuket Airport?', a: 'Fast Track at Phuket Airport is a VIP service that lets you skip immigration and customs queues. A personal assistant meets you at the aircraft and guides you through dedicated fast lanes, reducing wait time from 30-60 minutes to under 10 minutes.' },
      { q: 'How much does Fast Track cost at Phuket Airport?', a: 'Arrival Fast Track and Departure Fast Track at Phuket Airport each start from 3,900 THB. Buggy service and luggage handling start from 1,000 THB. Prices include personal assistance.' },
      { q: 'Do I need to book Phuket Airport Fast Track in advance?', a: 'Yes, we recommend booking Phuket Airport Fast Track at least 24 hours before your flight. During peak season (December-January), book 2-3 days ahead to guarantee availability.' },
      { q: 'Is Fast Track available for all flights at Phuket Airport?', a: 'Yes, Fast Track service works for all airlines operating at Phuket International Airport — both domestic and international flights, 24/7. We track all flights in real-time and adjust for delays at no extra charge.' },
      { q: 'Can Fast Track help with visa on arrival at Phuket Airport?', a: 'Absolutely! Our Phuket Airport Fast Track assistant will guide you through the visa on arrival process using the VIP fast lane, saving you even more time. Perfect for first-time visitors to Thailand.' },
      { q: 'Can I buy Fast Track at Phuket Airport on the spot?', a: 'It is not available for walk-in purchase at the airport. Fast Track must be booked in advance so our assistant can be ready at the gate when your flight lands. Contact us via WhatsApp at least 24 hours before arrival.' },
      { q: 'How long are the queues at Phuket Airport without Fast Track?', a: 'During peak season (November–March), immigration queues at Phuket Airport can reach 30–60 minutes or more, especially for international arrivals. With Fast Track, you pass through in under 10 minutes.' },
      { q: 'What is the difference between Fast Track for arrival and departure?', a: 'Arrival Fast Track includes meet & greet at the aircraft, VIP immigration lane and luggage assistance. Departure Fast Track covers priority check-in, express security screening and fast immigration exit. Each starts from 3,900 THB.' },
      { q: 'Do you offer group discounts for Fast Track?', a: 'Yes. Our standard Fast Track starts from 3,900 THB, and for larger groups we can offer a lower per-person price depending on group size. Message us on WhatsApp with your group size for an exact quote.' },
    ],
  },
  guides: {
    title: 'Guides & tips',
    intro: 'Deeper reads on the airport, TDAC, and VIP options — useful context before you book.',
    items: [
      { label: 'Fast Track Phuket Airport: the ultimate guide (2026)', href: '/fast-track-phuket-airport-the-ultimate-guide-to-skipping-queues-in-2026' },
      { label: 'TDAC Thailand: how to fill the digital arrival card', href: '/tdac-thailand-2026-how-to-fill-digital-arrival-card' },
      { label: 'Is Fast Track at Phuket Airport worth it? (2026)', href: '/is-fast-track-at-phuket-airport-worth-it-2026-experience' },
      { label: 'Phuket Airport Green Channel — what it is vs Fast Track', href: '/phuket-airport-green-channel' },
      { label: 'Priority lane vs VIP immigration at Phuket Airport — explained', href: '/phuket-airport-priority-lane-vs-vip-immigration' },
    ],
  },
  cta: {
    title: 'Ready to Skip the Airport Queues?',
    text: 'Book your Fast Track at Phuket Airport now and start your trip stress-free',
    whatsapp: { label: 'Book on WhatsApp', href: `${WA}?text=Hi!%20I%20want%20to%20book%20Fast%20Track%20service` },
    call: { label: 'Call Us', href: 'tel:+66955784906' },
  },
}
