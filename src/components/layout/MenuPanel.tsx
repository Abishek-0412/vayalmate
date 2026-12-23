import { Link } from 'react-router-dom'
import { SidePanel } from '@/components/ui/SidePanel'
import { farmPages, shopPages } from '@/data/navigation'
import { plantImage } from '@/data/plants'

export default function MenuPanel({ isOpen, onOpenChange }: { isOpen: boolean; onOpenChange: (isOpen: boolean) => void }) {
  const close = () => onOpenChange(false)
  return (
    <SidePanel title="Menu" isOpen={isOpen} onOpenChange={onOpenChange}>
      <nav aria-label="All pages" className="grid gap-6">
        <ul className="grid">
          {farmPages.map((p) => (
            <li key={p.to} className="border-t border-rule">
              <Link to={p.to} viewTransition onClick={close} className="group flex items-center justify-between gap-4 py-1">
                <span className="display text-3xl decoration-3 underline-offset-6 group-hover:underline">{p.label}</span>
                <img src={plantImage(p.image)} alt="" width={800} height={800} className="size-18 transition-transform duration-500 ease-out-expo group-hover:scale-125 group-hover:-rotate-8" />
              </Link>
            </li>
          ))}
        </ul>
        <ul className="grid grid-cols-2 gap-x-4 border-t border-rule pt-5 text-lead font-semibold">
          {shopPages.map((p) => (
            <li key={p.to}>
              <Link to={p.to} viewTransition onClick={close} className="flex min-h-11 items-center decoration-2 underline-offset-4 hover:underline">
                {p.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </SidePanel>
  )
}
