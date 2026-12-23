import { Fragment } from 'react'
import { sources } from '@/data/sources'
import type { SourceId } from '@/domain/types'

/** Where a section's facts come from. */
export function SourceNote({ ids, children }: { ids: SourceId[]; children?: string }) {
  return (
    <p className="max-w-[70ch] text-current/80">
      {children} Source:{' '}
      {ids.map((id, i) => (
        <Fragment key={id}>
          {i > 0 && ' and '}
          <a href={sources[id].url} target="_blank" rel="noreferrer" className="underline decoration-1 underline-offset-4 hover:decoration-2">
            {sources[id].name}
          </a>
        </Fragment>
      ))}
      .
    </p>
  )
}
