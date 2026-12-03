import { en } from '@/data/en'
import type { SiteContent } from '@/data/types'

// Russian translation.
const NAV_LABELS: Record<string, string> = {
  '/': 'Главная',
  '/phuket-visa-service': 'Визы',
  '/phuket-visa-service/multiple-entry-tourist-visa-metv': 'Туристическая Виза с Multiple-Entry (METV)',
  '/phuket-visa-service/dtv-visa-thailand': 'Destination Thailand Visa (DTV)',
  '/phuket-visa-service/education-visa-thailand': 'Учебная Виза (ED)',
  '/phuket-visa-service/visa-run-border-run': 'Визаран / Поездка на границу',
  '/phuket-visa-service/retirement-visa-thailand': 'Пенсионная Виза (Non-O)',
  '/services': 'Услуги',
  '/services/fast-track-bangkok': 'Фаст Трек Бангкок (BKK)',
  '/services/fast-track-don-mueang': 'Фаст Трек Дон Муанг (DMK)',
  '/services/fast-track-phuket': 'Фаст Трек Пхукет (HKT)',
  '/services/fast-track-krabi': 'Фаст Трек Краби (KBV)',
  '/services/fast-track-samui': 'Фаст Трек Самуи (USM)',
  '/services/visa-extension-phuket': 'Продление 30, 60, 90 Дней',
  '/services/driving-license-bangkok': 'Права Бангкок',
  '/reviews': 'Отзывы',
  '/blog': 'Блог',
}

const FOOTER_LINKS: Record<string, string> = {
  '/phuket-visa-service/visa-run-border-run': 'Визаран / Поездка на границу',
  '/': 'Главная',
  '/services': 'Услуги',
  '/services/visa-extension-phuket': 'Продление 30, 60, 90 Дней',
  '/phuket-visa-service/dtv-visa-thailand': 'DTV Виза',
  '/blog': 'Блог',
  '/faq': 'FAQ',
  '/services/fast-track-phuket': 'Фаст Трек Пхукет',
  '/phuket-visa-service': 'Визовые Услуги',
  '/about-us': 'О нас',
  '/services/driving-license-bangkok': 'Водительские права',
}

const label = (map: Record<string, string>, href: string, fallback: string) => map[href] ?? fallback

export const ru: SiteContent = {
  ...en,
  topBar: {
    ...en.topBar,
    links: [
      { label: 'FAQ', href: '/faq' },
      { label: 'О НАС', href: '/about-us' },
    ],
  },
  nav: en.nav.map((n) => ({
    label: label(NAV_LABELS, n.href, n.label),
    href: n.href,
    children: n.children?.map((c) => ({ label: label(NAV_LABELS, c.href, c.label), href: c.href })),
  })),
  related: { title: 'Похожие записи', items: en.related.items },
  contact: {
    ...en.contact,
    title: 'Свяжитесь с нами или приходите в офис',
    text: 'Свяжитесь с нами для консультации или посетите наш офис в Пхукет-Тауне по предварительной записи.',
    button: 'Связаться с нами',
    location: 'Таиланд, Пхукет',
  },
  footer: {
    ...en.footer,
    infoTitle: 'Контактная информация',
    tagline: 'Fast Track Service в Таиланде — Fast Track в аэропорту, продление на 30, 60, 90 дней, визы и водительские права.',
    freeConsult: 'Бесплатная консультация',
    dbd: { label: 'Зарегистрировано в DBD', href: 'https://www.dataforthai.com/business/search/0835569013655' },
    quickLinksTitle: 'Быстрые ссылки',
    quickLinks: en.footer.quickLinks.map((l) => ({ href: l.href, label: label(FOOTER_LINKS, l.href, l.label) })),
    followTitle: 'Мы в соцсетях',
    reviewsTitle: 'Отзывы',
    reviews: { ...en.footer.reviews, text: '20 отзывов на Google' },
    acceptLabel: 'Принимаем к оплате',
    secure: 'Безопасные платежи',
    copyright: '© 2026 Fast Track Service. Все права защищены.',
    legal: [
      { label: 'Политика конфиденциальности', href: '/privacy-policy' },
      { label: 'Отмена и возврат', href: '/cancellation-policy' },
    ],
  },
  modal: {
    title: 'Если у вас есть вопросы, свяжитесь с нами!',
    phonePlaceholder: 'Телефон',
  },
  home: {
    hero: {
      title: "Fast Track Service",
      subtitle: "Фаст Трек в аэропорту и визовая поддержка в Таиланде",
      detail: { heading: 'Безопасный въезд и Зелёный коридор', quote: '«Гарантированный безопасный въезд»' },
      primary: "Связаться с нами",
      secondary: { label: "Фаст Трек в аэропорту", href: '/services/fast-track-bangkok' },
    },
    advantagesTitle: "Почему выбирают Fast Track Service",
    advantages: [
      { icon: 'crown', title: "Профессиональный сервис", text: "VIP fast track в аэропорту и личное сопровождение на всей территории аэропорта." },
      { icon: 'headset', title: "Личный ассистент 7 дней в неделю", text: "Ваш персональный ассистент готов помочь, когда бы вы в нём ни нуждались." },
      { icon: 'star', title: "Отзывы 5 звёзд в Google и страница в Facebook", text: "Клиенты ценят нас за внимательный сервис и стабильное качество." },
      { icon: 'shieldCheck', title: "Нам доверяют с 2021 года", text: "Надёжная поддержка и яркие впечатления." },
      { icon: 'users', title: "Нам доверяют 1000+ клиентов", text: "Мы благодарны, что помогли более чем 1000 клиентам почувствовать себя в Таиланде как дома." },
    ],
    servicesTitle: "Наши услуги",
    tiles: [
      { image: 'fast-track', icon: 'plane', title: "Фаст Трек в аэропорту", text: "Быстрое и комфортное прохождение всех формальностей в аэропорту.", href: '/services/fast-track-phuket', size: 'small' },
      { image: 'visa', icon: 'passport', title: "Виза в Таиланд", text: "Профессиональная помощь с визами для туристов, экспатов и цифровых кочевников.", href: '/phuket-visa-service', size: 'small' },
      { image: 'driving-license', icon: 'car', title: "Водительские права в Таиланде", text: "Поможем получить права на байк и автомобиль.", href: '/services/driving-license-bangkok', size: 'small' },
      { image: 'extension', icon: 'calendarDays', title: "Продление на 30, 60, 90 дней", text: "Продлим ваше пребывание в Таиланде на 30, 60 или 90 дней.", href: '/services/visa-extension-phuket', size: 'small' },
    ],
    about: {
      title: "О нас",
      paragraphs: [
        "Fast Track Service — Фаст Трек в аэропорту и визовая поддержка в Таиланде.",
        "С 2021 года мы помогаем путешественникам и экспатам с Фаст Треком в аэропорту, визами в Таиланд, включая DTV, водительскими правами и продлением штампа на 30 дней. От прилёта до оформления документов — одна команда берёт все детали на себя, чтобы вы забыли об очередях и стрессе.",
        "Мы ценим прозрачность, скорость и доверие: понятная коммуникация, персональный ассистент рядом и надёжный сервис — нам доверяют более 1000 клиентов, а рейтинг в Google — 5 звёзд.",
        "Прилетайте без забот — с Fast Track Service.",
      ],
      mapTitle: "Airport Fast Track & DTV Visa Service на Google Картах",
      mapCta: "Открыть в Google Картах",
    },
    intro: {
      eyebrow: 'Fast Track Service и Зелёный коридор',
      title: 'Въезд в Таиланд с уверенностью — без стресса и безопасно',
      paragraphs: [
        'Наш Fast Track Service, или «Зелёный коридор», создан специально для путешественников, которые по любой причине переживают или не уверены в иммиграционных процедурах. Мы рядом, чтобы всё прошло гладко и комфортно — от начала до конца. 🛬🛬🛬 😊😊',
      ],
      imageAlt: 'Ассистент в аэропорту провожает успокоенного путешественника к приоритетной линии',
    },
    notice: {
      eyebrow: 'Обратите внимание',
      title: 'Ужесточение правил в аэропортах',
      paragraphs: [
        'Чтобы вы избежали неожиданных проблем при общении с иммиграционными офицерами, наш сервис обеспечит вам **полное спокойствие**.',
      ],
      imageAlt: 'Путешественники разных национальностей в очереди с паспортами у иммиграционной стойки',
    },
    quote: {
      eyebrow: 'Узнайте цену',
      title: 'Как узнать итоговую цену',
      steps: [
        'Для начала пришлите мне, пожалуйста, все страницы вашего паспорта — если это возможно, или только страницу с данными и последнюю страницу со штампом.',
        'Пожалуйста, сфотографируйте каждую страницу чётко и отправьте мне.',
        'Когда я всё проверю, я смогу подтвердить, чем могу вам помочь, и назвать итоговую цену. 😊😊😊👮‍♂️👮👮',
      ],
      cta: 'Отправить фото паспорта',
      imageAlt: 'Фотографирование страницы паспорта на смартфон',
    },
    faqTitle: "Часто задаваемые вопросы",
    faq: [
      { q: "Что такое Fast Track Service?", a: "Fast Track Service предлагает Фаст Трек в аэропортах, помощь с визами в Таиланд, водительские права и продление штампа на 30 дней. С 2021 года наш персональный ассистент помогает клиентам на английском и русском языках." },
      { q: "Что такое Фаст Трек в аэропорту?", a: "Фаст Трек — это VIP-сервис: ассистент встречает вас у гейта при прилёте или в терминале при вылете и проводит через приоритетную линию для быстрого прохождения иммиграции, помогает с багажом и выходом." },
      { q: "В каких аэропортах вы работаете?", a: "Мы предоставляем Фаст Трек в Бангкоке (Суварнабхуми, BKK, и Дон Муанг, DMK), на Пхукете (HKT), в Краби (KBV) и на Самуи (USM)." },
      { q: "Сколько стоит Фаст Трек?", a: "Фаст Трек на прилёт и на вылет стоит от 3 900 THB каждый. Услуга багги и помощь с багажом — от 1 000 THB." },
      { q: "Как заказать?", a: "Напишите нам в WhatsApp с данными рейса или нажмите «Связаться с нами», чтобы увидеть все способы связи, — мы подтвердим заказ. Рекомендуем бронировать заранее." },
      { q: "Какие ещё услуги вы предлагаете?", a: "Мы помогаем с визами в Таиланд, включая DTV, водительскими правами и продлением штампа на 30 дней." },
      { q: "Можно ли заказать услугу до приезда в Таиланд?", a: "Да. Рекомендуем бронировать заранее, чтобы всё было готово к вашему прилёту." },
    ],
    faqMore: { label: "Все вопросы", href: '/faq' },
  },
}
