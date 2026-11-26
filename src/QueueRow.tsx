import type { ReactNode } from 'react'

/**
 * One item waiting on someone: a film to review, a coach to verify, an order
 * to ship. Put rows inside <ul className="queue">.
 *
 * `isNew` adds a small red dot after the title — the only colour a queue gets
 * by default; status goes in a <Badge> in `meta` or `actions`.
 */
export function QueueRow({
  title,
  meta,
  media,
  actions,
  isNew = false,
}: {
  title: ReactNode
  meta?: ReactNode
  /** A thumbnail: <img> or an initials block. 44px square. */
  media?: ReactNode
  actions?: ReactNode
  isNew?: boolean
}) {
  return (
    <li className={isNew ? 'qrow is-new' : 'qrow'}>
      {media ? <div className="qrow-media">{media}</div> : null}
      <div className="qrow-body">
        <div className="qrow-title">{title}</div>
        {meta ? <div className="qrow-meta">{meta}</div> : null}
      </div>
      {actions ? <div className="qrow-actions">{actions}</div> : null}
    </li>
  )
}
