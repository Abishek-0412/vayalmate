import type { ReactNode } from 'react'
import type { Tone } from '@/domain/types'
import { toneSurface } from '@/lib/tone'

export function PageHeader({ title, line, tone, children }: { title: string; line: string; tone: Tone; children?: ReactNode }) {
  return (
    <header className={`relative overflow-clip pt-32 pb-14 md:pt-40 md:pb-20 ${toneSurface[tone]}`}>
      <div className="shell relative grid gap-6">
        <h1 className="display max-w-[14ch] text-hero">{title}</h1>
        <p className="max-w-[46ch] text-lead">{line}</p>
        {children}
      </div>
    </header>
  )
}
