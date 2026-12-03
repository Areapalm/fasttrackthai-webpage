import type { IconName } from '@/components/icons'

export interface NavItem {
  label: string
  href: string
  children?: { label: string; href: string }[]
}

export interface SiteContent {
  topBar: { phone: string; email: string; links: { label: string; href: string }[] }
  socials: { icon: IconName; label: string; href: string }[]
  nav: NavItem[]
  home: {
    hero: { title: string; subtitle: string; detail: { heading: string; quote: string }; primary: string; secondary: { label: string; href: string } }
    advantagesTitle: string
    advantages: { icon: IconName; title: string; text: string }[]
    servicesTitle: string
    tiles: { icon: IconName; image: string; title: string; text: string; href: string; size: 'small' | 'wide' | 'tall' | 'large' }[]
    about: { title: string; paragraphs: string[]; mapTitle: string; mapCta: string }
    intro: { eyebrow: string; title: string; paragraphs: string[]; imageAlt: string }
    notice: { eyebrow: string; title: string; paragraphs: string[]; imageAlt: string }
    quote: { eyebrow: string; title: string; steps: string[]; cta: string; imageAlt: string }
    faqTitle: string
    faq: { q: string; a: string }[]
    faqMore: { label: string; href: string }
  }
  related: { title: string; items: { title: string; alt: string; href: string }[] }
  contact: {
    title: string
    text: string
    button: string
    phone: string
    email: string
    location: string
  }
  footer: {
    infoTitle: string
    tagline: string
    freeConsult: string
    dbd: { label: string; href: string }
    quickLinksTitle: string
    quickLinks: { label: string; href: string }[]
    followTitle: string
    reviewsTitle: string
    reviews: { score: string; text: string; href: string }
    acceptLabel: string
    payments: string[]
    secure: string
    copyright: string
    legal: { label: string; href: string }[]
  }
  modal: {
    title: string
    phonePlaceholder: string
  }
}
