import { AnimatePresence, motion } from 'motion/react'
import type { Product } from '@/domain/types'
import { ProductCard } from './ProductCard'

/** Rows alternate: one wide card with one narrow, then three narrow. */
const span = (index: number) => (index % 5 === 0 ? 'lg:col-span-4' : 'lg:col-span-2')

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-6">
      <AnimatePresence mode="popLayout" initial={false}>
        {products.map((product, i) => (
          <motion.li
            key={product.slug}
            layout="position"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            transition={{ duration: 0.5, delay: Math.min(i, 5) * 0.04, ease: [0.16, 1, 0.3, 1] }}
            className={span(i)}
          >
            <ProductCard product={product} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  )
}
