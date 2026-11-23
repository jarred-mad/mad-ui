import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'

type Variant = 'primary' | 'ghost'

interface BaseProps {
  children: ReactNode
  variant?: Variant
  className?: string
}

type AnchorProps = BaseProps & { href: string } & Omit<
    ComponentProps<'a'>,
    'href' | 'className' | 'children'
  >
type ButtonProps = BaseProps & { href?: never } & Omit<
    ComponentProps<'button'>,
    'className' | 'children'
  >

function classes(variant: Variant, className?: string) {
  return ['btn', variant === 'ghost' && 'btn-ghost', className]
    .filter(Boolean)
    .join(' ')
}

/**
 * Primary is a red fill; ghost is transparent with a gold hairline border.
 * Gold is never a button fill — buttons are red, gold is punctuation.
 *
 * Renders an <a> when given href (next/link for internal paths, plain <a> for
 * tel:/mailto:/external), a <button> otherwise.
 */
export function Button(props: AnchorProps | ButtonProps) {
  const { children, variant = 'primary', className, ...rest } = props

  if ('href' in rest && typeof rest.href === 'string') {
    const { href, ...anchorRest } = rest as AnchorProps
    const isInternal = href.startsWith('/') && !href.startsWith('//')

    if (isInternal) {
      return (
        <Link href={href} className={classes(variant, className)} {...anchorRest}>
          {children}
        </Link>
      )
    }
    return (
      <a href={href} className={classes(variant, className)} {...anchorRest}>
        {children}
      </a>
    )
  }

  const { type = 'button', ...buttonRest } = rest as ButtonProps
  return (
    <button type={type} className={classes(variant, className)} {...buttonRest}>
      {children}
    </button>
  )
}
