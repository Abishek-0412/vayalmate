import { Suspense, lazy, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useHidesOnScroll } from '@/hooks/useHidesOnScroll'
import { useWasOpen } from '@/hooks/useWasOpen'
import { useEnquiry } from '@/features/enquiry/useEnquiry'
import { Logo } from './Logo'

const MenuPanel = lazy(() => import('./MenuPanel'))

/** Pages shown beside the menu when there is room. */
const shortcuts = [
  { to: '/crops', label: 'Crops' },
  { to: '/india', label: 'India map' },
  { to: '/soil', label: 'Soil lab' },
  { to: '/shop', label: 'Shop' },
]

const pill = 'pointer-events-auto flex h-14 shadow-[0_10px_30px_-14px] shadow-ink/50 items-center rounded-full bg-paper text-ink'
const item = 'flex h-11 items-center rounded-full px-2.5 font-semibold whitespace-nowrap min-[24rem]:px-3 transition-colors hover:bg-paper-2 active:bg-rule sm:px-5'

export function Header() {
  const { lines, setOpen } = useEnquiry()
  const [isMenuOpen, setMenuOpen] = useState(false)
  const wasMenuOpen = useWasOpen(isMenuOpen)
  const isHidden = useHidesOnScroll()
  return (
    <>
      <header className={`pointer-events-none fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out-expo motion-reduce:transition-none focus-within:translate-y-0 ${isHidden ? '-translate-y-24' : ''}`}>
        <div className="flex items-center justify-between gap-2 p-3 sm:p-5">
          <Link to="/" viewTransition className={`${pill} px-3.5 text-[1.05rem] min-[24rem]:text-xl sm:px-6 sm:text-3xl`}>
            <Logo />
          </Link>
          <nav aria-label="Main" className={`${pill} px-1.5`}>
            {shortcuts.map((p) => (
              <NavLink key={p.to} to={p.to} viewTransition className={({ isActive }) => `${item} max-lg:hidden ${isActive ? 'bg-paper-2' : ''}`}>
                {p.label}
              </NavLink>
            ))}
            <button type="button" aria-haspopup="dialog" onClick={() => setMenuOpen(true)} className={`${item} cursor-pointer`}>
              Menu
            </button>
            <button type="button" onClick={() => setOpen(true)} className={`${item} cursor-pointer bg-ink text-paper hover:bg-field active:bg-field-2`}>
              Enquiry{lines.length > 0 && <span className="ml-2 tabular-nums">{lines.length}<span className="sr-only"> items</span></span>}
            </button>
          </nav>
        </div>
      </header>
      {/* Outside the header, which lets clicks through. */}
      {wasMenuOpen && (
        <Suspense fallback={null}>
          <MenuPanel isOpen={isMenuOpen} onOpenChange={setMenuOpen} />
        </Suspense>
      )}
    </>
  )
}
