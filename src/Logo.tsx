import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties } from 'react'

/**
 * The MAD wordmark plus the property name set in Archivo.
 *
 * **The mark is a dark-ground asset.** The M and D are white, so it is legible
 * on --obsidian and --onyx and disappears completely on anything light. Every
 * MAD property is dark-chromed, so this is fine today — but it is the reason
 * nothing here should be dropped onto a light surface without a plate behind
 * it, and the reason a favicon can't simply reuse this file.
 *
 * The raster was extracted from a JPEG on a black background, so its
 * transparency is reconstructed rather than original: each pixel was decomposed
 * into coverage x brand colour (#FFFFFF or #C52626) rather than keyed on
 * luminance, which would have read the solid red "A" as ~70% transparent white.
 * Round-trips over black to within 0.17/441 of the source. A vector original is
 * still the one thing that would let this scale losslessly into print.
 *
 * Accessibility: alt="MAD" plus the visible `word` compose an accessible name
 * of "MAD Sports Hub" / "MAD Collectives" / etc., so the link still announces
 * the full property name.
 *
 * `src` is a prop rather than a constant because each property serves the asset
 * from its own public/ — this package ships no images, so six deployments don't
 * each pay for a binary they already have.
 */
export function Logo({
  word,
  href = '/',
  src = '/img/mad-logo.png',
  priority = true,
  style,
}: {
  /** The part after the wordmark — "Sports Hub", "Collectives", "Merch". */
  word: string
  /** `null` renders a div instead of a link, for when the logo is already inside one. */
  href?: string | null
  src?: string
  priority?: boolean
  style?: CSSProperties
}) {
  const inner = (
    <>
      <Image
        src={src}
        alt="MAD"
        width={67}
        height={24}
        className="logo-mark"
        priority={priority}
      />
      <span className="logo-word">{word}</span>
    </>
  )

  if (href === null) {
    return (
      <div className="logo" style={style}>
        {inner}
      </div>
    )
  }

  return (
    <Link className="logo" href={href} style={style}>
      {inner}
    </Link>
  )
}
