import { useCallback, useEffect, useMemo, useState } from 'react'
import { Outlet } from '@tanstack/react-router'
import { ContactModal } from '@/components/ContactModal'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { ContactModalContext } from '@/context/contactModal'
import { useLang } from '@/hooks/useLang'
import { useSiteContent } from '@/hooks/useSiteContent'
import i18n from '@/i18n/index'

export function Layout() {
  const { data } = useSiteContent()
  const lang = useLang()
  const [modalOpen, setModalOpen] = useState(false)
  const close = useCallback(() => setModalOpen(false), [])
  const ctx = useMemo(() => ({ open: () => setModalOpen(true) }), [])

  useEffect(() => {
    void i18n.changeLanguage(lang)
    document.documentElement.lang = lang
  }, [lang])


  return (
    <ContactModalContext.Provider value={ctx}>
      <Header topBar={data.topBar} socials={data.socials} nav={data.nav} contact={data.contact} />
      {/* keyed by language: switching EN/RU re-mounts the page so scroll-triggered animations start fresh */}
      <main key={lang}><Outlet /></main>
      <Footer footer={data.footer} socials={data.socials} contact={data.contact} />
      <ContactModal open={modalOpen} onClose={close} modal={data.modal} socials={data.socials} contact={data.contact} />
    </ContactModalContext.Provider>
  )
}
