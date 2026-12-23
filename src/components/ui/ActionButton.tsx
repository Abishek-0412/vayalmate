import type { ComponentProps, ReactNode } from 'react'
import { Button } from '@astryxdesign/core/Button'
import { RouterLink } from './RouterLink'

type Look = 'solid' | 'outline' | 'light'

const looks: Record<Look, string> = {
  solid: 'bg-ink text-paper hover:bg-field',
  outline: 'border-2 border-ink bg-transparent text-ink hover:bg-ink hover:text-paper',
  light: 'bg-paper text-ink hover:bg-marigold',
}

interface ActionButtonProps {
  label: string
  look?: Look
  /** A path inside the app. Without it, the button acts through onClick. */
  to?: string
  icon?: ReactNode
  onClick?: ComponentProps<typeof Button>['onClick']
  type?: 'button' | 'submit'
  isDisabled?: boolean
  className?: string
}

/** The site's one button: Astryx behaviour, VayalMate shape. */
export function ActionButton({ label, look = 'solid', to, className = '', ...rest }: ActionButtonProps) {
  return (
    <Button
      label={label}
      size="lg"
      variant={look === 'solid' ? 'primary' : 'secondary'}
      className={`h-12 px-6 text-[1.0625rem] whitespace-nowrap transition-colors duration-200 active:scale-[0.98] ${looks[look]} ${className}`}
      {...(to ? { href: to, as: RouterLink } : {})}
      {...rest}
    />
  )
}
