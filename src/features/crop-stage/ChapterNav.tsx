import { useState } from 'react'
import { useMotionValueEvent } from 'motion/react'
import type { MotionValue } from 'motion/react'
import type { Crop } from '@/domain/types'

interface ChapterNavProps {
  crops: Crop[]
  progress: MotionValue<number>
  onPick: (index: number) => void
}

export function ChapterNav({ crops, progress, onPick }: ChapterNavProps) {
  const [active, setActive] = useState(0)
  useMotionValueEvent(progress, 'change', (p) => setActive(Math.min(crops.length - 1, Math.floor(p * crops.length))))
  return (
    <nav aria-label="Crops" className="absolute right-8 bottom-8 max-lg:hidden">
      <ul className="flex rounded-full bg-paper p-1.5">
        {crops.map((crop, i) => (
          <li key={crop.id}>
            <button
              type="button"
              aria-current={i === active ? 'true' : undefined}
              onClick={() => onPick(i)}
              className="h-11 cursor-pointer rounded-full px-4 font-semibold transition-colors hover:bg-paper-2 active:bg-rule aria-[current]:bg-ink aria-[current]:text-paper"
            >
              {crop.name}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
