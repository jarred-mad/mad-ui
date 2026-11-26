import type { ReactNode } from 'react'

export type BadgeTone = 'neutral' | 'positive' | 'warning' | 'danger' | 'gold' | 'red'

/**
 * A status pill: "Verified", "Pending review", "Past due".
 *
 * positive / warning / danger are STATE colours, not brand. `gold` is a
 * hairline label (premium, featured). `red` is the one filled badge, for a
 * count that needs action ("6 new") — use it sparingly, it competes with
 * buttons. `dot={false}` drops the leading dot.
 */
export function Badge({
  children,
  tone = 'neutral',
  dot = true,
  className,
}: {
  children: ReactNode
  tone?: BadgeTone
  dot?: boolean
  className?: string
}) {
  return (
    <span
      className={['badge', tone !== 'neutral' && tone, !dot && 'plain', className]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </span>
  )
}
