export interface Airport {
  code: 'BKK' | 'DMK' | 'HKT' | 'KBV'
  path: string
  /** short city label used in nav / switcher */
  city: string
  /** official airport name */
  name: string
  /** one-sentence description of the airport (facts only) */
  about: string
}

export const AIRPORTS: Airport[] = [
  {
    code: 'BKK', path: '/services/fast-track-bangkok', city: 'Bangkok', name: 'Suvarnabhumi Airport',
    about: "Suvarnabhumi is Thailand's largest international airport and the main gateway to Bangkok, so immigration halls can get busy when several flights land at the same time.",
  },
  {
    code: 'DMK', path: '/services/fast-track-don-mueang', city: 'Bangkok', name: 'Don Mueang International Airport',
    about: 'Don Mueang is Bangkok’s second international airport, in the north of the city, and a major hub for low-cost carriers on regional and domestic routes.',
  },
  {
    code: 'HKT', path: '/services/fast-track-phuket', city: 'Phuket', name: 'Phuket International Airport',
    about: 'Phuket International Airport is the main gateway to Phuket and the Andaman coast.',
  },
  {
    code: 'KBV', path: '/services/fast-track-krabi', city: 'Krabi', name: 'Krabi International Airport',
    about: 'Krabi International Airport serves Krabi and nearby destinations such as Ao Nang, Railay and the islands of the Andaman Sea.',
  },
]

export const airportLabel = (a: Airport) => `Fast Track ${a.city} (${a.code})`
