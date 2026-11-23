import type { ReactNode } from 'react'
import { PROPERTIES, type PropertyId } from './properties'

/**
 * The thin bar above the masthead carrying all five MAD properties — the strip
 * every mockup in the 23 Nov 2026 set opens with.
 *
 * It is **wayfinding, not navigation**. 13px, --fg-faint, no weight, sitting on
 * --onyx above the site's own masthead. If it reads as loudly as the nav
 * beneath it, it is wrong: a visitor who came for one property should notice it
 * only when they want to leave.
 *
 * The property you are on renders as plain text, not a link — a link to the
 * page you are already on is a dead control, and `aria-current` on an anchor
 * still invites the click. Gold and 600 weight mark it instead, which is the
 * label use the system allows.
 *
 * `aside` is for whatever the property puts on the right: a Login link, an
 * account control, nothing at all.
 */
export function EcosystemNav({
  current,
  aside,
}: {
  /** Which property is rendering this. Omit on a page that belongs to none. */
  current?: PropertyId
  aside?: ReactNode
}) {
  return (
    <nav className="eco" aria-label="MAD properties">
      <div className="eco-in wrap">
        <ul className="eco-list">
          {PROPERTIES.map((property) => {
            const isCurrent = property.id === current
            return (
              <li key={property.id}>
                {isCurrent ? (
                  <span className="eco-link" aria-current="page">
                    {property.label}
                  </span>
                ) : (
                  <a className="eco-link" href={property.url}>
                    {property.label}
                  </a>
                )}
              </li>
            )
          })}
        </ul>
        {aside ? <div className="eco-aside">{aside}</div> : null}
      </div>
    </nav>
  )
}
