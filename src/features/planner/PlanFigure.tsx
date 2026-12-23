import type { ReactNode } from 'react'

/** One result of the plan: the figure first, then what it counts. */
export function PlanFigure({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col-reverse justify-end">
      <dt className="text-lead">{label}</dt>
      <dd className="display text-figure">{children}</dd>
    </div>
  )
}
