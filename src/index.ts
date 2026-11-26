/**
 * @mad/ui — the MAD design system.
 *
 * Primitives apply the component classes in system.css; they do not re-derive
 * the styling in Tailwind. madsportshub/docs/reference-landing-page.html stays
 * the single source of truth for what those classes are.
 */

export { Button } from './Button'
export { Logo } from './Logo'
export { EcosystemNav } from './EcosystemNav'
export { PROPERTIES } from './properties'
export type { Property, PropertyId } from './properties'
export { Eyebrow } from './Eyebrow'
export { SectionHeading } from './SectionHeading'
export { SurfaceCard } from './SurfaceCard'
export { ImageField } from './ImageField'
export type { FieldVariant } from './ImageField'

// Dashboard primitives (26 Nov 2026) — styles in dashboard.css
export { StatTile } from './StatTile'
export { Badge } from './Badge'
export type { BadgeTone } from './Badge'
export { Toggle } from './Toggle'
export { DataTable } from './DataTable'
export type { Column } from './DataTable'
export { QueueRow } from './QueueRow'
export { AssistPanel } from './AssistPanel'
