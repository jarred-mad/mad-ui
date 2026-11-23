import type { ReactNode } from 'react'
import { Eyebrow } from './Eyebrow'

/**
 * Eyebrow + one statement + optional lead. `centered` is the mindd.ai move —
 * one centred statement per section, with real air around it.
 *
 * `as` exists because heading levels must stay sequential down the page; the
 * visual size comes from the .d2/.d3 class, not from the tag.
 */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  centered = false,
  as: Tag = 'h2',
  size = 'd2',
  className,
}: {
  eyebrow?: ReactNode
  title: ReactNode
  lead?: ReactNode
  centered?: boolean
  as?: 'h1' | 'h2' | 'h3'
  size?: 'd1' | 'd2' | 'd3'
  className?: string
}) {
  return (
    <div
      className={['sec-head', centered && 'mid', className].filter(Boolean).join(' ')}
    >
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <Tag className={size}>{title}</Tag>
      {lead ? <p className="lead">{lead}</p> : null}
    </div>
  )
}
