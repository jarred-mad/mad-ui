import type { CSSProperties, ReactNode } from 'react'

/**
 * --onyx fill, 1px --graphite border, 16px radius, generous padding. Pricing
 * tiers and content blocks.
 *
 * `featured` adds a gold hairline border and nothing else — no ribbon, no scale
 * transform, no glow. Not everything needs to be a card either: in a spacious
 * dark layout whitespace does most of the separating, so spend border and fill
 * on the few things that need lifting.
 */
export function SurfaceCard({
  children,
  featured = false,
  as: Tag = 'div',
  className,
  style,
}: {
  children: ReactNode
  featured?: boolean
  as?: 'div' | 'article' | 'li' | 'section'
  className?: string
  style?: CSSProperties
}) {
  return (
    <Tag
      className={['surface', featured && 'surface-featured', className]
        .filter(Boolean)
        .join(' ')}
      style={style}
    >
      {children}
    </Tag>
  )
}
