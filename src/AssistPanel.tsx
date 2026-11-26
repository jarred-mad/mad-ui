import type { ReactNode } from 'react'

/**
 * Where an AI suggestion is shown for a person to approve: a drafted reply, a
 * feedback card, a recap.
 *
 * The note line is not optional decoration. Every MAD system drafts and a
 * person sends (Growth OS hard rule 1), so the panel always says the text is a
 * draft and nothing has gone out. Override the wording, not the fact. Put the
 * approve / edit / discard buttons in `actions`; the panel never sends.
 */
export function AssistPanel({
  title = 'AI draft',
  children,
  actions,
  aside,
  note = 'Draft only. Nothing is sent until you approve it.',
  loading = false,
}: {
  title?: string
  children: ReactNode
  actions?: ReactNode
  /** Top-right slot: a model name, a regenerate button. */
  aside?: ReactNode
  note?: ReactNode
  loading?: boolean
}) {
  return (
    <section className={loading ? 'assist is-loading' : 'assist'} aria-busy={loading || undefined}>
      <div className="assist-head">
        <span className="assist-title">{title}</span>
        {aside}
      </div>
      <div className="assist-body">{loading ? 'Drafting…' : children}</div>
      <span className="assist-note">{note}</span>
      {actions ? <div className="assist-actions">{actions}</div> : null}
    </section>
  )
}
