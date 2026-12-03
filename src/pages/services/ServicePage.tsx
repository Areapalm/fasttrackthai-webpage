import { useEffect } from 'react'
import { ContactSection } from '@/components/ContactSection'
import { useSiteContent } from '@/hooks/useSiteContent'
import { useLang } from '@/hooks/useLang'
import { tr } from '@/i18n/tr'
import { HtmlTree, type TNode } from './components/HtmlTree'
import './service.css'

// Hero photos live in src/assets/images/service-pages/<key>-hero.png; the page route passes the key.
const heroPhotos = import.meta.glob('../../assets/images/service-pages/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' }) as Record<string, string>
const heroFor = (key?: string) => Object.entries(heroPhotos).find(([path]) => path.split('/').pop()?.replace(/\.\w+$/, '') === `${key}-hero`)?.[1]

export function ServicePage({ tree, title, accent = 'var(--color-accent)', heroKey }: { tree: TNode[]; title: string; accent?: string; heroKey?: string }) {
  const { data: site } = useSiteContent()
  const lang = useLang()
  useEffect(() => { document.title = tr(title, lang) }, [title, lang])
  return (
    <>
      <div className="svc-root" style={{ ['--svc-accent' as string]: accent }}>
        <HtmlTree nodes={tree} heroSrc={heroFor(heroKey)} lang={lang} />
      </div>
      <ContactSection contact={site.contact} />
    </>
  )
}
