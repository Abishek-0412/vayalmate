import type { ComponentProps } from 'react'
import { Link } from 'react-router-dom'

/** Lets Astryx controls navigate inside the app: they pass `href`, the router wants `to`. */
export function RouterLink({ href = '/', ...props }: Omit<ComponentProps<typeof Link>, 'to'> & { href?: string }) {
  return <Link to={href} viewTransition {...props} />
}
