import type { Choice } from '@/components/ui/ChoicePills'
import { categories } from '@/data/products'
import type { CategoryId, Product } from '@/domain/types'

export type CategoryFilter = CategoryId | 'all'

export const filterOptions: Choice<CategoryFilter>[] = [
  { value: 'all', label: 'All' },
  ...categories.map((c) => ({ value: c.id, label: c.label })),
]

export const isCategoryFilter = (value: string | null): value is CategoryFilter => filterOptions.some((o) => o.value === value)

export const filterProducts = (products: Product[], filter: CategoryFilter) =>
  filter === 'all' ? products : products.filter((p) => p.category === filter)
