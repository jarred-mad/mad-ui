import Image from 'next/image'
import type { CSSProperties, ReactNode } from 'react'

/** The four atmospheric placeholder fields from the reference page. */
export type FieldVariant = 'lights' | 'turf' | 'dusk' | 'lines'

interface ImageFieldProps {
  /** Photograph. Omit it and the gradient field shows instead — see below. */
  src?: string
  /** Required whenever src is set. Decorative images pass an empty string. */
  alt?: string
  /** Which gradient stands in until the photograph exists. */
  variant?: FieldVariant
  /** Gold small-caps corner label. The mindd.ai move; it does a lot of work. */
  label?: ReactNode
  /** Optional content over the bottom of the scrim. */
  children?: ReactNode
  /** e.g. '16 / 7', '4 / 5'. */
  aspect?: string
  minHeight?: number | string
  /** Hero only. Everything else stays lazy. */
  priority?: boolean
  sizes?: string
  /** Square off the corners — used when the field sits inside a bordered card. */
  flush?: boolean
  className?: string
  style?: CSSProperties
}

/**
 * A large rounded image card: 20px radius, bottom scrim, gold corner label.
 * The workhorse of the layout.
 *
 * **The fallback is the point.** When no `src` is supplied it renders the
 * CSS gradient field rather than an empty box. In a spacious dark layout a grey
 * box reads as broken, not minimal — and every image slot on the reference page
 * is a gradient today, so this is the normal state until photography lands, not
 * an error path.
 *
 * Photographs need dark grading — lift contrast, cool the shadows — so white
 * text clears them. The scrim helps; it doesn't rescue a bright image.
 */
export function ImageField({
  src,
  alt,
  variant = 'lights',
  label,
  children,
  aspect = '16 / 9',
  minHeight,
  priority = false,
  sizes = '(max-width: 900px) 100vw, 50vw',
  flush = false,
  className,
  style,
}: ImageFieldProps) {
  const hasImage = Boolean(src)
  // Decorative only when there's nothing for a screen reader: no photo, no label,
  // no content. A gradient with no meaning shouldn't be announced.
  const decorative = !hasImage && !label && !children

  return (
    <div
      className={[
        'field',
        hasImage && 'field-photo',
        !hasImage && `field-${variant}`,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={{
        aspectRatio: aspect,
        minHeight,
        ...(flush ? { borderRadius: 0 } : null),
        ...style,
      }}
      aria-hidden={decorative || undefined}
    >
      {hasImage ? (
        <Image
          src={src!}
          alt={alt ?? ''}
          fill
          sizes={sizes}
          priority={priority}
          className="field-img"
        />
      ) : null}
      <div className="scrim" />
      {label ? <div className="field-label">{label}</div> : null}
      {children ? <div className="field-body">{children}</div> : null}
    </div>
  )
}
