import { Fragment } from 'react'
import { AppLink } from '@/components/AppLink'

const TOKEN = /(\*\*[^*]+\*\*|\*[^*\n]+\*|\[[^\]]+\]\([^)]+\))/g

function Link({ label, href }: { label: string; href: string }) {
  const cls = 'font-semibold text-accent underline-offset-2 transition-colors hover:text-accent-hover hover:underline'
  if (href.startsWith('/')) return <AppLink href={href} className={cls}>{label}</AppLink>
  return <a href={href} className={cls} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{label}</a>
}

// Tiny inline markup: **bold**, *italic*, [text](href) and "\n" for line breaks.
export function RichText({ text }: { text: string }) {
  const lines = text.split('\n')
  return (
    <>
      {lines.map((line, li) => (
        <Fragment key={li}>
          {li > 0 && <br />}
          {line.split(TOKEN).map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**') && part.length > 4) return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>
            if (part.startsWith('*') && part.endsWith('*') && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>
            const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
            if (m) return <Link key={i} label={m[1]} href={m[2]} />
            return <Fragment key={i}>{part}</Fragment>
          })}
        </Fragment>
      ))}
    </>
  )
}
