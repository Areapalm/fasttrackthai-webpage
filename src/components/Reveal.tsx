import { createElement, type ElementType, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

interface RevealProps {
  as?: 'div' | 'h2' | 'h3' | 'ul' | 'ol' | 'p' | 'section'
  delay?: number
  y?: number
  className?: string
  id?: string
  children?: ReactNode
}

export function Reveal({ as = 'div', delay = 0, y = 24, className, id, children }: RevealProps) {
  const reduce = useReducedMotion()
  const Tag = motion[as] as ElementType
  return createElement(
    Tag,
    {
      className,
      id,
      initial: reduce ? false : { opacity: 0, y },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, amount: 0.15 },
      transition: { duration: 0.65, delay, ease: [0.2, 0.7, 0.2, 1] },
    },
    children,
  )
}
