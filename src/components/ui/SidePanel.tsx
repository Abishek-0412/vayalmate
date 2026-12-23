import type { ReactNode } from 'react'
import { Dialog } from '@astryxdesign/core/Dialog'
import { IconButton } from '@astryxdesign/core/IconButton'
import { X } from 'lucide-react'

interface SidePanelProps {
  title: string
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  children: ReactNode
}

/** A panel in the top right corner: the menu and the enquiry list. */
export function SidePanel({ title, isOpen, onOpenChange, children }: SidePanelProps) {
  return (
    <Dialog
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      aria-label={title}
      width="min(30rem, calc(100vw - 1.5rem))"
      maxHeight="calc(100dvh - 1.5rem)"
      position={{ top: 12, end: 12 }}
      padding={0}
    >
      <div data-lenis-prevent className="grid max-h-[calc(100dvh-1.5rem)] content-start gap-6 overflow-y-auto overscroll-contain p-6 sm:p-8">
        <header className="flex items-center justify-between gap-4">
          <h2 className="display text-4xl">{title}</h2>
          <IconButton label={`Close ${title.toLowerCase()}`} variant="ghost" size="lg" icon={<X size={24} />} onClick={() => onOpenChange(false)} />
        </header>
        {children}
      </div>
    </Dialog>
  )
}
