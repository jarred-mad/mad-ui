import type { ReactNode } from 'react'

/**
 * 12px Archivo 600, uppercase, 0.18em tracking, gold, preceded by a 28×1px gold
 * rule. Opens every section. On a light ground it switches to --gold-dim via
 * the .on-light class — plain --gold on --bone is ~2.3:1 and fails.
 */
export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={['eyebrow', className].filter(Boolean).join(' ')}>{children}</div>
}
