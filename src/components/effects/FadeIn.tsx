// src/components/effects/FadeIn.tsx
import { motion, useReducedMotion } from 'framer-motion'
import type { Variants, HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'

type Tag = 'div' | 'section' | 'header' | 'footer'
type Trigger = 'view' | 'mount'

type Props<T extends Tag> = {
  as?: T
  trigger?: Trigger
  children: ReactNode
  className?: string
  distance?: number
  blur?: number
  scaleFrom?: number
  duration?: number
  ease?: [number, number, number, number]
  delay?: number
  order?: number
  orderStep?: number
  amount?: number
  margin?: string
  staggerChildren?: number
  delayChildren?: number
} & HTMLMotionProps<T>

export default function FadeIn<T extends Tag = 'div'>({
  as,
  trigger = 'view',
  children,
  className,
  distance = 48,
  blur = 4,
  scaleFrom = 0.985,
  duration = 1.4,
  ease = [0.16, 1, 0.3, 1],
  delay = 0,
  order = 0,
  orderStep = 0.15,
  amount = 0.3,
  margin = '0px 0px -10% 0px',
  staggerChildren,
  delayChildren,
  style,
  ...rest
}: Props<T>) {
  const reduce = useReducedMotion()
  const isMobile =
    typeof window !== 'undefined' &&
    window.matchMedia('(max-width: 960px)').matches
  const skipInitialHiddenState = reduce || isMobile
  const totalDelay = trigger === 'mount' ? delay + order * orderStep : delay
  const mobileViewAmount = 0.12
  const finalAmount = trigger === 'view' && isMobile ? Math.min(amount, mobileViewAmount) : amount
  const finalMargin =
    trigger === 'view' && isMobile && margin === '0px 0px -10% 0px'
      ? '0px 0px -4% 0px'
      : margin

  // --- MODE HEADER : opacity-only (pas de transform/blur) ---
  const isHeader = as === 'header'
  const _distance = (reduce || isHeader) ? 0 : (trigger === 'view' && isMobile ? Math.min(distance, 24) : distance)
  const _scaleFrom = (reduce || isHeader) ? 1 : scaleFrom
  const _filterHidden = (reduce || isHeader) ? 'none' : `blur(${blur}px)`

  const variants: Variants = {
    hidden: { opacity: 0, y: _distance, scale: _scaleFrom, filter: _filterHidden },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      transition: {
        duration: reduce ? 0 : (trigger === 'view' && isMobile ? Math.min(duration, 0.9) : duration),
        ease,
        delay: totalDelay,
        ...(staggerChildren || delayChildren
          ? { staggerChildren, delayChildren }
          : {}),
      },
    },
  }

  const tagMap = {
    section: motion.section,
    header: motion.header,
    footer: motion.footer,
    div: motion.div,
  } as const
  const Comp = (tagMap[(as ?? 'div') as Tag]) as any

  const baseProps =
    trigger === 'view'
      ? {
          initial: skipInitialHiddenState ? false : 'hidden',
          whileInView: 'show',
          viewport: { once: true, amount: finalAmount, margin: finalMargin },
        }
      : {
          initial: skipInitialHiddenState ? false : 'hidden',
          animate: 'show',
        }

  // Important : ne pas annoncer `will-change: transform` pour le header
  const willChange = isHeader ? 'opacity' : 'transform, opacity'

  return (
    <Comp
      className={className}
      variants={variants}
      style={{ willChange, ...(style as any) }}
      {...baseProps}
      {...rest}
    >
      {children}
    </Comp>
  )
}
