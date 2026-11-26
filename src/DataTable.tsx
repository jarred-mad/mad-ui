import type { ReactNode } from 'react'

export interface Column<Row> {
  key: string
  header: string
  /** What the cell shows. Defaults to row[key]. */
  render?: (row: Row) => ReactNode
  /** Right-aligned, tabular figures. */
  numeric?: boolean
}

/**
 * A plain table on an onyx surface. On phones each row turns into a stacked
 * card with the column name beside each value (via data-label), so a
 * six-column admin table never needs sideways scrolling.
 *
 * Deliberately no sorting, paging or selection built in: those are page
 * decisions. Render the rows you want, in the order you want.
 */
export function DataTable<Row>({
  columns,
  rows,
  rowKey,
  empty = 'Nothing here yet.',
  caption,
}: {
  columns: Column<Row>[]
  rows: Row[]
  rowKey: (row: Row) => string
  empty?: ReactNode
  /** Read by screen readers; not shown. */
  caption?: string
}) {
  return (
    <div className="dtable-wrap">
      {rows.length === 0 ? (
        <div className="dtable-empty">{empty}</div>
      ) : (
        <table className="dtable">
          {caption ? (
            <caption style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>
              {caption}
            </caption>
          ) : null}
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} scope="col" className={c.numeric ? 'num-cell' : undefined}>
                  {c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={rowKey(row)}>
                {columns.map((c) => (
                  <td key={c.key} data-label={c.header} className={c.numeric ? 'num-cell' : undefined}>
                    {c.render ? c.render(row) : String((row as Record<string, unknown>)[c.key] ?? '')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
