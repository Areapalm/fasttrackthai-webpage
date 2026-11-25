import { MAPS_URL } from '@/data/location'
import { navGroups } from '@/data/pages'
import type { SiteContent } from '@/data/types'

const PHONE_TEXT = '+66 955784906'

export const en: SiteContent = {
  topBar: {
    phone: PHONE_TEXT,
    email: 'airportfasttrack.visathai@gmail.com',
    links: [
      { label: 'FAQ', href: '/faq' },
      { label: 'About Us', href: '/about-us' },
    ],
  },
  socials: [
    { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/fasttrackthai' },
    { icon: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/66955784906' },
    { icon: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/fasttrackthai5665' },
  ],
  nav: navGroups,
  home: {
    hero: {
      title: "Fast Track Service",
      subtitle: "Airport Fast Track and Visa Assistance in Thailand",
      primary: 'Contact Us',
      secondary: { label: 'Airport Fast Track', href: '/services/fast-track-phuket' },
    },
    advantagesTitle: 'Why Choose Fast Track Service',
    advantages: [
      { icon: 'crown', title: 'Premium Service', text: 'VIP airport fast track and personal assistance throughout the airport.' },
      { icon: 'headset', title: 'Personal Assistance, 7 Days a Week', text: 'Your dedicated assistant is here to help whenever you need us.' },
      { icon: 'star', title: '5-Star Google Reviews and Facebook page', text: 'Recognized by our clients for attentive service and consistent quality.' },
      { icon: 'shieldCheck', title: 'Trusted Since 2021', text: 'Providing reliable support and memorable experiences.' },
      { icon: 'users', title: 'Trusted by 1,000+ Clients', text: 'We’re grateful to have helped more than 1,000 clients feel at home in Thailand.' },
    ],
    servicesTitle: 'Our Services',
    tiles: [
      { image: 'fast-track', icon: 'plane', title: 'Airport Fast Track', text: 'Fast and comfortable passage of all formalities at the airport.', href: '/services/fast-track-phuket', size: 'small' },
      { image: 'visa', icon: 'passport', title: 'Visa Thailand', text: 'Professional visa assistance for tourists, expats, and digital nomads.', href: '/phuket-visa-service', size: 'small' },
      { image: 'driving-license', icon: 'car', title: 'Driving License Thailand', text: "Assistance in obtaining a driver's license for bike and car.", href: '/services/driving-license-phuket', size: 'small' },
      { image: 'extension', icon: 'calendarDays', title: 'Extension 30 Days', text: 'Extend your stay in Thailand by 30 days with our help.', href: '/services/visa-extension-phuket', size: 'small' },
    ],
    about: {
      title: 'About Us',
      paragraphs: [
        'Fast Track Service — airport Fast Track and visa assistance in Thailand.',
        'Since 2021, we have helped travelers and expats with airport Fast Track, Thailand visas including the DTV, driving licenses and 30-day stamp extensions. From your arrival to your paperwork, one team takes care of the details so you can skip the queues and the stress.',
        'Our team values transparency, speed and trust: clear communication, a personal assistant by your side and reliable service you can count on — trusted by 1,000+ clients and rated 5 stars on Google.',
        'Arrive with ease — with Fast Track Service.',
      ],
      mapTitle: 'Airport Fast Track & DTV Visa Service on Google Maps',
      mapCta: 'Open in Google Maps',
    },
    faqTitle: "Frequently Asked Questions",
    faq: [
      { q: "What is Fast Track Service?", a: "Fast Track Service provides airport Fast Track, Thailand visa assistance, driving licenses and 30-day stamp extensions. Since 2021, a dedicated assistant has helped our clients, with support in English and Russian." },
      { q: "What is airport Fast Track?", a: "Fast Track is a VIP service: an assistant meets you at the gate on arrival or at the terminal on departure and guides you through the priority lane for faster immigration, with baggage help and exit assistance." },
      { q: "Which airports do you cover?", a: "We provide Fast Track at Bangkok Suvarnabhumi (BKK), Bangkok Don Mueang (DMK), Phuket (HKT) and Krabi (KBV)." },
      { q: "How much does Fast Track cost?", a: "Arrival Fast Track and Departure Fast Track are each 3,900 THB. Buggy service and luggage handling start from 1,000 THB." },
      { q: "How do I book?", a: "Contact us via WhatsApp with your flight details, or use the Contact Us button to see all the ways to reach us, and we will confirm your booking. We recommend booking in advance." },
      { q: "What other services do you offer?", a: "We assist with Thailand visas including the DTV, Thai driving licenses and 30-day stamp extensions." },
      { q: "Can I book before arriving in Thailand?", a: "Yes. We recommend booking before your trip so that everything is ready when you land." },
    ],
    faqMore: { label: 'All questions', href: '/faq' },
  },
  related: {
    title: 'Related Posts',
    items: [
    ],
  },
  contact: {
    title: 'Get in touch or visit our office',
    text: 'Please contact us to arrange a consultation, or visit our office in Phuket Town by appointment.',
    button: 'Contact Us',
    phone: PHONE_TEXT,
    email: 'airportfasttrack.visathai@gmail.com',
    location: 'Thailand, Phuket',
  },
  footer: {
    infoTitle: 'Contact Info',
    tagline: 'Fast Track Service in Thailand — Airport Fast Track, 30-Day Extension, Visas and Driving License.',
    quickLinksTitle: 'Quick Links',
    quickLinks: [
      { label: 'Home', href: '/' },
      { label: 'Services', href: '/services' },
      { label: 'Fast Track Phuket', href: '/services/fast-track-phuket' },
      { label: 'Extension 30 Days', href: '/services/visa-extension-phuket' },
      { label: 'Driving License', href: '/services/driving-license-phuket' },
      { label: 'Visa Service', href: '/phuket-visa-service' },
      { label: 'DTV Visa', href: '/phuket-visa-service/dtv-visa-thailand' },
      { label: 'Visa Run / Border Run', href: '/phuket-visa-service/visa-run-border-run' },
      { label: 'Blog', href: '/blog' },
      { label: 'FAQ', href: '/faq' },
      { label: 'About Us', href: '/about-us' },
    ],
    followTitle: 'Follow Us',
    reviewsTitle: 'Reviews',
    reviews: { score: '5.0', text: '20 reviews on Google', href: MAPS_URL },
    acceptLabel: 'We accept',
    payments: ['VISA', 'Mastercard', 'Wise', 'PayPal', 'Bank', 'Crypto'],
    secure: 'Secure payments',
    copyright: '© 2026 Fast Track Service. All rights reserved.',
    legal: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Cancellation & Refunds', href: '/cancellation-policy' },
    ],
  },
  modal: {
    title: 'If You Have Any Questions, Please Contact Us!',
    phonePlaceholder: 'Phone',
  },
}
