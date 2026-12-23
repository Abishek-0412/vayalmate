import { IconButton } from '@astryxdesign/core/IconButton'
import { Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Product } from '@/domain/types'
import { useEnquiry } from '@/features/enquiry/useEnquiry'
import { formatRupees } from '@/lib/format'
import { ProductImage } from './ProductImage'

export function ProductCard({ product }: { product: Product }) {
  const { add } = useEnquiry()
  return (
    <article className="group relative">
      <ProductImage
        product={product}
        transitionName={`product-${product.slug}`}
        className="aspect-square rounded-card md:aspect-auto md:h-[30rem]"
      />
      <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
        <div>
          <h3 className="text-title font-bold">
            <Link to={`/shop/${product.slug}`} viewTransition className="decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">
              {product.name}
            </Link>
          </h3>
          <p className="text-ink-2">{product.summary}</p>
          <p className="mt-1 font-semibold">
            {formatRupees(product.price)} a {product.unit}
          </p>
        </div>
        <IconButton
          label={`Add ${product.name} to enquiry`}
          variant="primary"
          size="lg"
          className="relative z-10 size-12 rounded-full"
          icon={<Plus size={22} />}
          onClick={() => add(product.slug)}
        />
      </div>
    </article>
  )
}
