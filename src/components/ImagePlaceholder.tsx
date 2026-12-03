import { Icon } from '@/components/icons'

interface Props {
  alt: string
  className?: string
  tone?: 'light' | 'dark'
  showLabel?: boolean
}

export function ImagePlaceholder({ alt, className = 'aspect-video', tone = 'light', showLabel = true }: Props) {
  const toneCls = tone === 'dark' ? 'bg-white/10 text-white/70' : 'bg-gradient-to-br from-slate-200 via-slate-100 to-slate-200 text-slate-500'
  return (
    <div role="img" aria-label={alt} className={`relative flex w-full items-center justify-center overflow-hidden ${toneCls} ${className}`}>
      <div className={`absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent ${tone === 'dark' ? 'via-white/15' : 'via-white/60'} to-transparent animate-[shimmer_2.6s_ease-in-out_infinite]`} />
      <div className="relative flex flex-col items-center gap-1 px-2 text-center">
        <Icon name="image" className={showLabel ? 'h-9 w-9 opacity-60' : 'h-5 w-5 opacity-60'} />
        {showLabel && <span className="text-xs font-medium">{alt}</span>}
      </div>
    </div>
  )
}
