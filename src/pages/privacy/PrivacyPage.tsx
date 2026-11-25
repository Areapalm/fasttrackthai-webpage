import { useEffect } from 'react'
import { ContactSection } from '@/components/ContactSection'
import { privacyHtml, privacyTitle } from './privacy'
import { useSiteContent } from '@/hooks/useSiteContent'
import { useLang } from '@/hooks/useLang'
import { useTr } from '@/i18n/tr'
import ruPrivacy from '@/i18n/ru/privacy.json'

export function PrivacyPage() {
  const { data } = useSiteContent()
  const lang = useLang()
  const tx = useTr()
  const ru = lang === 'ru' && ruPrivacy.html ? ruPrivacy : null
  const title = ru?.metaTitle || privacyTitle
  const html = ru?.html || privacyHtml
  useEffect(() => { document.title = title }, [title])
  return (
    <div className="bg-[#f8fafc]">
      <div className="mx-auto max-w-[1200px] px-4 pb-16 pt-14 text-[#333] md:pt-20">
        <article className="mx-auto max-w-[860px] rounded-2xl bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.06)] md:p-10">
          <header className="mb-10 text-center"><h1 className="font-heading text-[2rem] font-bold leading-[1.2] text-navy md:text-[2.5rem]">{tx('Privacy Policy')}</h1></header>
          <div
            className="leading-[1.7] text-[#475569] [&_h3]:mb-2 [&_h3]:mt-8 [&_h3]:text-[1.3rem] [&_h3]:font-bold [&_h3]:text-navy [&_h3:first-child]:mt-0 [&_h4]:mb-1 [&_h4]:mt-5 [&_h4]:font-bold [&_h4]:text-navy [&_p]:mb-3 [&_ul]:mb-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_ul]:marker:text-navy"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </article>
      </div>
      <ContactSection contact={data.contact} />
    </div>
  )
}
