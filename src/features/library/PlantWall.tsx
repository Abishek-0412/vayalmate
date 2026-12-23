import { AnimatePresence, motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { plantImage } from '@/data/plants'
import type { Plant } from '@/domain/types'

/** Every crop on one flat colour, with no boxes around them. */
export function PlantWall({ plants }: { plants: Plant[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:grid-cols-3 lg:grid-cols-5 xl:gap-x-8">
      <AnimatePresence mode="popLayout" initial={false}>
        {plants.map((plant, i) => (
          <motion.li
            key={plant.id}
            layout="position"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6, transition: { duration: 0.15 } }}
            transition={{ duration: 0.6, delay: Math.min(i, 9) * 0.025, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link to={`/crops/${plant.id}`} viewTransition className="group block rounded-card text-center">
              <img
                src={plantImage(plant.id)}
                alt=""
                width={800}
                height={800}
                loading={i < 10 ? 'eager' : 'lazy'}
                decoding="async"
                className="w-full transition-transform duration-700 ease-out-expo group-hover:-translate-y-3 group-hover:scale-112 group-hover:-rotate-4"
              />
              <h2 className="display mt-2 text-2xl md:text-3xl">{plant.name}</h2>
              <p lang="ta" className="font-tamil text-lead">{plant.tamil}</p>
            </Link>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  )
}
