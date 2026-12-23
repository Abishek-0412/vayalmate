import { plantImage, plantName } from '@/data/plants'
import type { Partner } from '@/domain/types'
import { horizon, layField, ridges } from './field'

/** The field as you see it standing at the end of the rows. */
export function FieldView({ main, partner }: { main: string; partner?: Partner }) {
  const sprites = layField(partner?.rows).filter((s) => partner || !s.isPartner)
  const label = partner ? `A field of ${plantName(main)} with ${plantName(partner.plant)}` : `A field of ${plantName(main)}`
  return (
    <div role="img" aria-label={label} className="absolute inset-0 overflow-clip">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <rect y={horizon} width="100" height={100 - horizon} className="fill-soil" />
        {ridges.map((points) => (
          <polygon key={points} points={points} className="fill-soil-2" />
        ))}
      </svg>
      <div key={`${main}-${partner?.plant}`}>
        {sprites.map((s) => (
          <img
            key={s.key}
            src={plantImage(s.isPartner && partner ? partner.plant : main)}
            alt=""
            width={800}
            height={800}
            className="sprout absolute aspect-square"
            style={{ left: `${s.x}%`, bottom: `${100 - s.y - s.size * 0.12}%`, width: `max(${s.size}%, ${s.size * 0.29}rem)`, height: 'auto', animationDelay: `${(4 - s.depth) * 90 + Math.abs(s.x - 50) * 3 + (s.isPartner ? 260 : 0)}ms` }}
          />
        ))}
      </div>
    </div>
  )
}
