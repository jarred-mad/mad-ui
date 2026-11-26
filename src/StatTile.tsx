import type { ReactNode } from 'react'

/**
 * One number with its label: "Booked demos · 12 · +3 this week".
 *
 * The value is set in the serif numeral face (the system's "large numerals"
 * use); the label is the gold small-caps label. `delta` is the change, and
 * `trend` says whether that change is good, bad or neither — a rising refund
 * count is `down` even though the number went up, so the colour is not
 * inferred from the sign. Lay several out with <div className="stat-grid">.
 */
export function StatTile({
  label,
  value,
  delta,
  trend = 'flat',
  hint,
}: {
  label: string
  value: ReactNode
  delta?: string
  trend?: 'up' | 'down' | 'flat'
  hint?: ReactNode
}) {
  return (
    <div className="stat">
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}</span>
      {delta || hint ? (
        <span className="stat-foot">
          {delta ? <span className={`stat-delta ${trend}`}>{delta}</span> : null}
          {hint ? <span>{hint}</span> : null}
        </span>
      ) : null}
    </div>
  )
}
