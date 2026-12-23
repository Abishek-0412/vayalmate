import { useSearchParams } from 'react-router-dom'
import { ChoicePills } from '@/components/ui/ChoicePills'
import { products } from '@/data/products'
import { ProductGrid } from '@/features/catalogue/ProductGrid'
import { filterOptions, filterProducts, isCategoryFilter } from '@/features/catalogue/filter'
import { usePageTitle } from '@/hooks/usePageTitle'

export default function ShopPage() {
  usePageTitle('Shop seed and machines')
  const [params, setParams] = useSearchParams()
  const asked = params.get('for')
  const filter = isCategoryFilter(asked) ? asked : 'all'
  return (
    <>
      <header className="bg-lime pt-36 pb-14 md:pt-44 md:pb-20">
        <div className="shell">
          <h1 className="display max-w-[14ch] text-hero">From first seed to last cut.</h1>
        </div>
      </header>
      <div className="shell pt-10 pb-32">
        <div className="mb-12">
          <ChoicePills label="Filter the range" choices={filterOptions} value={filter} onChange={(v) => setParams(v === 'all' ? {} : { for: v }, { replace: true, preventScrollReset: true })} />
        </div>
        <ProductGrid products={filterProducts(products, filter)} />
      </div>
    </>
  )
}
