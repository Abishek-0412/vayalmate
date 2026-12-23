import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { ActionButton } from '@/components/ui/ActionButton'
import { ChoicePills } from '@/components/ui/ChoicePills'
import { findProduct, products } from '@/data/products'
import type { Product } from '@/domain/types'
import { ProductGrid } from '@/features/catalogue/ProductGrid'
import { ProductImage } from '@/features/catalogue/ProductImage'
import { useEnquiry } from '@/features/enquiry/useEnquiry'
import { usePageTitle } from '@/hooks/usePageTitle'
import { formatRupees } from '@/lib/format'
import NotFoundPage from './NotFoundPage'

const related = (product: Product) =>
  [...products.filter((p) => p !== product && p.category === product.category), ...products.filter((p) => p.category !== product.category)].slice(0, 2)

function ProductDetails({ product }: { product: Product }) {
  usePageTitle(product.name)
  const { add } = useEnquiry()
  const [model, setModel] = useState(product.models?.[0] ?? '')
  return (
    <>
      <article className="shell grid items-start gap-10 pt-28 pb-28 md:grid-cols-2 md:gap-16 md:pt-32">
        <ProductImage product={product} isPriority transitionName={`product-${product.slug}`} className="aspect-square rounded-card md:sticky md:top-28 md:max-h-[calc(100svh-9rem)] md:w-full" />
        <div className="grid justify-items-start gap-8 md:py-6">
          <h1 className="display text-hero">{product.name}</h1>
          <p className="max-w-[48ch] text-lead">{product.detail}</p>
          {product.models && (
            <ChoicePills label="Model" choices={product.models.map((m) => ({ value: m, label: m }))} value={model} onChange={setModel} />
          )}
          <p className="text-title font-bold">
            {formatRupees(product.price)} a {product.unit}
          </p>
          <ActionButton label="Add to enquiry" onClick={() => add(product.slug)} />
          <dl className="mt-4 w-full border-t border-rule">
            {product.specs.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 border-b border-rule py-4">
                <dt className="text-ink-2">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </article>
      <section className="shell pb-32">
        <h2 className="display mb-12 text-section">Goes well with</h2>
        <ProductGrid products={related(product)} />
      </section>
    </>
  )
}

export default function ProductPage() {
  const product = findProduct(useParams().slug)
  return product ? <ProductDetails key={product.slug} product={product} /> : <NotFoundPage />
}
