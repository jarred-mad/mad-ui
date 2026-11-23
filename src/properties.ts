/**
 * The five public MAD properties, in the order every mockup shows them.
 *
 * Collectives sits first because it is the parent brand and the Megaplex hub
 * that links the rest; Merch sits last because it is where the other four send
 * people, not somewhere people start.
 *
 * Absolute URLs on purpose. These are separate deployments on separate domains,
 * so a root-relative href would resolve against whichever property is rendering
 * the bar and silently 404.
 */

export type PropertyId =
  | 'collectives'
  | 'dawgs'
  | 'hub'
  | 'academy'
  | 'merch'

export interface Property {
  id: PropertyId
  /** As it appears in the bar. */
  label: string
  url: string
}

export const PROPERTIES: readonly Property[] = [
  { id: 'collectives', label: 'MAD Collectives', url: 'https://www.madcollectives.com' },
  { id: 'dawgs', label: 'SoCal Mad Dawgs', url: 'https://www.socalmaddawgs.com' },
  { id: 'hub', label: 'MAD Sports Hub', url: 'https://madsportshub.com' },
  { id: 'academy', label: 'Virtual Academy', url: 'https://academy.socalmaddawgs.com' },
  { id: 'merch', label: 'MAD Merch', url: 'https://www.shopmadmerch.com' },
] as const

/**
 * Each URL above is the canonical host, so no entry costs a visitor a redirect
 * hop. The directions are NOT consistent and that is why they are written out
 * rather than generated — checked against the Vercel domain config, 23 Nov 2026:
 *
 *   madcollectives.com   apex 308 -> www    so link www
 *   socalmaddawgs.com    apex 308 -> www    so link www
 *   shopmadmerch.com     apex 308 -> www    so link www
 *   madsportshub.com     www  308 -> apex   so link apex  <- opposite direction
 *   academy.socalmaddawgs.com                serves directly, no www exists
 *
 * Adding a www to madsportshub, or dropping it from the other three, puts a
 * redirect back in front of every cross-property click. If a redirect target
 * changes, change it here.
 *
 * Known issue: the madcollectives.com apex is failing `_vercel` TXT
 * verification — only www is verified. Linking www sidesteps it, but the apex
 * is still broken for anyone typing the bare domain. Scheduled for Phase 3.
 */
