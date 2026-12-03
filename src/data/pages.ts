import type { NavItem } from '@/data/types'

// Site URL scheme (without domain / trailing slash).
interface Group {
  label: string
  path: string
  children: { label: string; path: string }[]
}

const GROUPS: Group[] = [
  {
    label: 'Visa',
    path: '/phuket-visa-service',
    children: [
      { label: 'Multiple-Entry Tourist Visa (METV)', path: '/phuket-visa-service/multiple-entry-tourist-visa-metv' },
      { label: 'Destination Thailand Visa (DTV)', path: '/phuket-visa-service/dtv-visa-thailand' },
      { label: 'Non-Immigrant Education Visa (ED)', path: '/phuket-visa-service/education-visa-thailand' },
      { label: 'Retirement Visa (Non-O)', path: '/phuket-visa-service/retirement-visa-thailand' },
      { label: 'Visa Run / Border Run', path: '/phuket-visa-service/visa-run-border-run' },
    ],
  },
  {
    label: 'Services',
    path: '/services',
    children: [
      { label: 'Fast Track Bangkok (BKK)', path: '/services/fast-track-bangkok' },
      { label: 'Fast Track Don Mueang (DMK)', path: '/services/fast-track-don-mueang' },
      { label: 'Fast Track Phuket (HKT)', path: '/services/fast-track-phuket' },
      { label: 'Fast Track Krabi (KBV)', path: '/services/fast-track-krabi' },
      { label: 'Fast Track Samui (USM)', path: '/services/fast-track-samui' },
      { label: 'Extension 30, 60, 90 Days', path: '/services/visa-extension-phuket' },
      { label: 'Driving License Thailand', path: '/services/driving-license-bangkok' },
    ],
  },
  {
    label: 'Reviews',
    path: '/reviews',
    children: [],
  },
]

export const navGroups: NavItem[] = [
  { label: 'Home', href: '/' },
  ...GROUPS.slice(0, 3).map(toNav),
  { label: 'Blog', href: '/blog' },
]

function toNav(g: Group): NavItem {
  return {
    label: g.label,
    href: g.path,
    children: g.children.length ? g.children.map((c) => ({ label: c.label, href: c.path })) : undefined,
  }
}
