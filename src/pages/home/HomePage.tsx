import { useEffect } from 'react'
import { ContactSection } from '@/components/ContactSection'
import { Advantages } from './components/Advantages'
import { AboutUs } from './components/AboutUs'
import { HomeFaq } from './components/HomeFaq'
import { HomeHero } from './components/HomeHero'
import { IntroSection, NoticeSection, QuoteSection } from './components/InfoSections'
import { ServiceTiles } from './components/ServiceTiles'
import { useSiteContent } from '@/hooks/useSiteContent'
import { useTr } from '@/i18n/tr'

export function HomePage() {
  const { data } = useSiteContent()
  const { home } = data
  const tx = useTr()
  useEffect(() => { document.title = tx('Fast Track Service — Airport Fast Track & Visa Assistance in Thailand') }, [tx])
  return (
    <>
      <HomeHero hero={home.hero} />
      <IntroSection intro={home.intro} />
      <Advantages home={home} />
      <ServiceTiles home={home} />
      <NoticeSection notice={home.notice} />
      <AboutUs about={home.about} />
      <QuoteSection quote={home.quote} />
      <HomeFaq home={home} />
      <ContactSection contact={data.contact} />
    </>
  )
}
