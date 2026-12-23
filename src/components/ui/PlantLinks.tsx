import { Link } from 'react-router-dom'
import { findPlant, plantImage, plantName } from '@/data/plants'

const box = 'grid w-24 justify-items-center gap-1 text-center text-[0.9375rem] leading-tight font-semibold sm:w-28'

/** A row of small crop pictures. Crops in the library link to their page. */
export function PlantLinks({ ids }: { ids: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-5">
      {ids.map((id) => {
        const content = (
          <>
            <img src={plantImage(id)} alt="" width={800} height={800} loading="lazy" className="w-full transition-transform duration-500 ease-out-expo group-hover:-translate-y-2 group-hover:scale-110" />
            {plantName(id)}
          </>
        )
        return (
          <li key={id}>
            {findPlant(id) ? (
              <Link to={`/crops/${id}`} viewTransition className={`${box} group rounded-2xl decoration-2 underline-offset-4 hover:underline`}>
                {content}
              </Link>
            ) : (
              <span className={box}>{content}</span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
