import { AppLink } from '@/components/AppLink'
import { Icon } from '@/components/icons'

export function PostNav({ prev, next }: { prev?: { label: string; href: string }; next?: { label: string; href: string } }) {
  return (
    <div className="mx-auto mt-12 flex max-w-[800px] justify-between gap-4 border-t border-[#e9ecef] pt-8">
      <div>{prev && <AppLink href={prev.href} className="inline-flex items-center gap-2 rounded-lg border-2 border-[#e9ecef] px-6 py-3 font-semibold text-navy transition-all hover:border-navy hover:bg-navy hover:text-white"><Icon name="chevronLeft" className="h-4 w-4" />{prev.label}</AppLink>}</div>
      <div>{next && <AppLink href={next.href} className="inline-flex items-center gap-2 rounded-lg border-2 border-[#e9ecef] px-6 py-3 font-semibold text-navy transition-all hover:border-navy hover:bg-navy hover:text-white">{next.label}<Icon name="arrowRight" className="h-4 w-4" /></AppLink>}</div>
    </div>
  )
}
