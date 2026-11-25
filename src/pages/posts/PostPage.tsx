import { createElement, useEffect, useMemo, useRef, type CSSProperties, type ReactNode } from 'react'
import { AppLink } from '@/components/AppLink'
import { ContactSection } from '@/components/ContactSection'
import { Icon, type IconName } from '@/components/icons'
import { PostNav } from './components/PostNav'
import { motion } from 'motion/react'
import { Related } from './components/Related'
import { useSiteContent } from '@/hooks/useSiteContent'
import { blogPhotoFor } from '@/pages/blog/photos'
import { useLang } from '@/hooks/useLang'
import { tr } from '@/i18n/tr'

// Russian article bodies live in src/i18n/ru/posts/<slug>.json (metaTitle, description, html).
const ruPosts = import.meta.glob('../../i18n/ru/posts/*.json', { eager: true, import: 'default' }) as Record<string, { metaTitle: string; description: string; html: string }>
const ruPostFor = (path: string) => Object.entries(ruPosts).find(([f]) => f.split('/').pop() === `${path.replace(/^\//, '')}.json`)?.[1]

export interface PostData {
  path: string
  title: string
  metaTitle: string
  description: string
  category: string
  css: string
  html: string
  next?: { label: string; href: string }
  prev?: { label: string; href: string }
  related?: { title: string; alt: string; href: string }[]
}

const ATTR: Record<string, string> = { class: 'className', colspan: 'colSpan', rowspan: 'rowSpan', for: 'htmlFor' }
const VOID = new Set(['br', 'hr', 'wbr'])
const SVG = new Set(['svg', 'rect', 'path', 'circle', 'g', 'line', 'polyline', 'polygon', 'ellipse', 'defs', 'lineargradient', 'stop', 'text'])
const ALLOWED = new Set(['nav', 'a', 'abbr', 'b', 'blockquote', 'br', 'caption', 'center', 'code', 'col', 'colgroup', 'dd', 'details', 'div', 'dl', 'dt', 'em', 'figcaption', 'figure', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hr', 'i', 'li', 'mark', 'ol', 'p', 'pre', 'section', 'small', 'span', 'strong', 'sub', 'summary', 'sup', 'table', 'tbody', 'td', 'tfoot', 'th', 'thead', 'tr', 'u', 'ul', 'article', 'aside', 'header', 'footer', 'button', 'label', 'time', 's', 'del'])

function styleObj(s: string): CSSProperties {
  const o: Record<string, string> = {}
  for (const part of s.split(';')) {
    const i = part.indexOf(':')
    if (i < 0) continue
    const k = part.slice(0, i).trim()
    const v = part.slice(i + 1).trim()
    if (!k || /url\(/i.test(v)) continue
    o[k.startsWith('--') ? k : k.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())] = v
  }
  return o as CSSProperties
}

function convert(node: Node, key: string, photo?: string): ReactNode {
  if (node.nodeType === 3) return node.textContent
  if (node.nodeType !== 1) return null
  const el = node as Element
  const tag = el.tagName.toLowerCase()
  const kids = Array.from(el.childNodes).map((c, i) => convert(c, `${key}.${i}`, photo))
  if (tag === 'i' && el.hasAttribute('data-icon')) {
    return <Icon key={key} name={el.getAttribute('data-icon') as IconName} className={`pc-icon pc-i-${el.getAttribute('data-icon')}`} />
  }
  if (tag === 'span' && el.hasAttribute('data-ph')) {
    const alt = el.getAttribute('data-ph') || 'image'
    if (photo) return <img key={key} src={photo} alt={alt} className="pc-photo" />
    return (
      <span key={key} role="img" aria-label={alt} className={`pc-ph ${el.getAttribute('class') ?? ''}`} style={styleObj(el.getAttribute('style') ?? '')}>
        <Icon name="image" className="pc-ph-icon" />
        <span className="pc-ph-label">{alt}</span>
      </span>
    )
  }
  if (SVG.has(tag)) {
    const sp: Record<string, unknown> = { key }
    for (const a of Array.from(el.attributes)) {
      if (a.name === 'style') sp.style = styleObj(a.value)
      else if (a.name === 'class') sp.className = a.value
      else if (a.name === 'viewbox') sp.viewBox = a.value
      else if (a.name.startsWith('aria-') || a.name === 'role' || a.name === 'xmlns') sp[a.name] = a.value
      else sp[a.name.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())] = a.value
    }
    return createElement(tag === 'lineargradient' ? 'linearGradient' : tag, sp, ...kids)
  }
  if (!ALLOWED.has(tag)) return <>{kids}</>
  const props: Record<string, unknown> = { key }
  for (const a of Array.from(el.attributes)) {
    if (a.name === 'style') props.style = styleObj(a.value)
    else if (a.name.startsWith('on') || a.name === 'href') continue
    else if (a.name.startsWith('data-') || a.name.startsWith('aria-')) props[a.name] = a.value
    else props[ATTR[a.name] ?? a.name] = a.value
  }
  if (tag === 'a') {
    const href = el.getAttribute('href') ?? ''
    if (href.startsWith('/') && !href.startsWith('//')) {
      return <AppLink {...(props as object)} href={href}>{kids}</AppLink>
    }
    return createElement('a', { ...props, href, target: '_blank', rel: 'noopener noreferrer' }, ...kids)
  }
  if (VOID.has(tag)) return createElement(tag, props)
  return createElement(tag, props, ...kids)
}

const BASE_CSS = `
.pc-wrap{max-width:800px;margin:0 auto;font-size:1.1rem;line-height:1.8;color:#333;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif}
.pc-wrap *{box-sizing:border-box}
.pc-wrap h2,.pc-wrap h3,.pc-wrap h4{color:var(--color-navy-deep);font-family:Montserrat,sans-serif;margin-top:2rem;margin-bottom:1rem;font-weight:700}
.pc-wrap h2{font-size:1.5em}.pc-wrap h3{font-size:1.17em}.pc-wrap h4{font-size:1em}
.pc-wrap p{margin-bottom:1.5rem}
.pc-wrap ul{list-style:disc;margin:1em 0}
.pc-wrap ol{list-style:decimal;margin:1em 0}
.pc-wrap li{display:list-item}
.pc-wrap table{border-collapse:separate;border-spacing:2px;display:table;line-height:normal}
.pc-wrap th{font-weight:700;text-align:center}
.pc-wrap a{color:#0000EE;text-decoration:underline;cursor:pointer}
.pc-wrap strong,.pc-wrap b{font-weight:700}
.pc-wrap em,.pc-wrap i{font-style:italic}
.pc-wrap hr{margin:.5em 0;border:1px inset #888;border-width:1px 0 0}
.pc-wrap blockquote{margin:1em 40px}
.pc-icon{display:inline-block;width:1em;height:1em;vertical-align:-0.14em;margin-right:.15em;stroke-width:2.2}
.pc-i-warning,.pc-i-lightbulb,.pc-i-star,.pc-i-sparkles{color:#f5b50a}.pc-i-alert,.pc-i-siren{color:#e11d48}.pc-i-check{color:#22a447}.pc-i-close{color:#e11d48}
.pc-ph{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.25rem;width:100%;aspect-ratio:16/9;border-radius:8px;margin:2rem 0;color:#64748b;font-size:.8rem;line-height:1.3;text-align:center;overflow:hidden;position:relative;background:linear-gradient(135deg,#e2e8f0,#f1f5f9 50%,#e2e8f0)}
.pc-photo{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;object-position:center;border-radius:12px;margin:2rem 0}
.pc-ph::after{content:'';position:absolute;inset:0;transform:translateX(-100%);background:linear-gradient(90deg,transparent,rgba(255,255,255,.6),transparent);animation:shimmer 2.6s ease-in-out infinite}
.pc-ph-icon{width:2.25rem;height:2.25rem;opacity:.6}
.pc-ph-label{display:inline-block;padding:0 .5rem;position:relative;text-decoration:none;color:#64748b}
.pc-wrap .pc-rv{opacity:0;transform:translateY(18px);transition:opacity .6s ease,transform .6s ease}
.pc-wrap .pc-rv.pc-in{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.pc-wrap .pc-rv{opacity:1;transform:none;transition:none}.pc-ph::after{animation:none}}
@media (max-width:768px){.pc-wrap{font-size:1rem}.pc-wrap table{max-width:100%}}
`

export function PostPage({ post: postEn }: { post: PostData }) {
  const { data } = useSiteContent()
  const lang = useLang()
  const ruPost = lang === 'ru' ? ruPostFor(postEn.path) : undefined
  const post: PostData = lang === 'ru'
    ? {
        ...postEn,
        title: tr(postEn.title, lang),
        category: tr(postEn.category, lang),
        metaTitle: ruPost?.metaTitle ?? postEn.metaTitle,
        description: ruPost?.description ?? postEn.description,
        html: ruPost?.html ?? postEn.html,
        next: postEn.next && { ...postEn.next, label: tr(postEn.next.label, lang) },
        prev: postEn.prev && { ...postEn.prev, label: tr(postEn.prev.label, lang) },
        related: postEn.related?.map((r) => ({ ...r, title: tr(r.title, lang), alt: tr(r.alt, lang) })),
      }
    : postEn
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { document.title = post.metaTitle || post.title }, [post.metaTitle, post.title])
  const content = useMemo(() => {
    const doc = new DOMParser().parseFromString(`<body>${post.html}</body>`, 'text/html')
    return Array.from(doc.body.childNodes).map((c, i) => convert(c, String(i), blogPhotoFor(post.path)))
  }, [post.html, post.path])
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const targets = Array.from(root.querySelectorAll<HTMLElement>('h2, table, .pc-ph')).filter((e) => !e.closest('table table'))
    targets.forEach((t) => t.classList.add('pc-rv'))
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('pc-in'); io.unobserve(e.target) } }), { threshold: 0.05 })
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [content])
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-navy to-navy-mid py-12 text-center text-white md:py-16">
        <div className="relative mx-auto max-w-[1200px] px-4">
          {post.category && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 flex justify-center">
              <span className="rounded-full bg-accent/20 px-4 py-2 text-[0.9rem] font-semibold text-accent">{post.category}</span>
            </motion.div>
          )}
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
            className="font-heading text-[2.5rem] font-bold leading-[1.2] md:text-[3rem]">{post.title}</motion.h1>
        </div>
      </section>
      <section className="bg-white py-16">
        <style>{BASE_CSS}</style>
        <style>{post.css}</style>
        <div className="mx-auto max-w-[1200px] px-4">
          <div ref={ref} className="pc-wrap post-content">{content}</div>
          <PostNav prev={post.prev} next={post.next} />
        </div>
      </section>
      {post.related && post.related.length > 0 && <Related related={{ title: data.related.title, items: post.related }} />}
      <ContactSection contact={data.contact} />
    </>
  )
}
