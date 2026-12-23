import type { Product } from '@/domain/types'
import { toneSurface } from '@/lib/tone'

interface ProductImageProps {
  product: Product
  className?: string
  /** Name for the morph between a card and its product page. */
  transitionName?: string
  isPriority?: boolean
}

export function ProductImage({ product, className = '', transitionName, isPriority = false }: ProductImageProps) {
  const isCutout = product.imageKind === 'cutout'
  return (
    <div className={`overflow-hidden ${toneSurface[product.tone]} ${className}`} style={{ viewTransitionName: transitionName }}>
      <img
        src={product.image}
        alt={product.imageAlt}
        width={isCutout ? 1000 : 1024}
        height={isCutout ? 1000 : 1024}
        loading={isPriority ? 'eager' : 'lazy'}
        decoding="async"
        className={`size-full ${isCutout ? 'scale-115 object-contain' : 'object-cover'}`}
      />
    </div>
  )
}
