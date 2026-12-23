import { useState } from 'react'
import { ActionButton } from '@/components/ui/ActionButton'
import { ChoicePills } from '@/components/ui/ChoicePills'
import { Reveal } from '@/components/ui/Reveal'
import { products } from '@/data/products'
import { ProductGrid } from '@/features/catalogue/ProductGrid'
import { filterOptions, filterProducts } from '@/features/catalogue/filter'
import type { CategoryFilter } from '@/features/catalogue/filter'

const SHOWN = 5

export function RangeSection() {
  const [filter, setFilter] = useState<CategoryFilter>('all')
  return (
    <section className="shell py-28 md:py-40">
      <Reveal className="mb-12 grid gap-8 md:mb-16">
        <h2 className="display max-w-[16ch] text-section">Now take it back to the field.</h2>
        <ChoicePills label="Filter the range" choices={filterOptions} value={filter} onChange={setFilter} />
      </Reveal>
      <ProductGrid products={filterProducts(products, filter).slice(0, SHOWN)} />
      <div className="mt-16">
        <ActionButton label={`See all ${products.length} products`} look="outline" to="/shop" />
      </div>
    </section>
  )
}
