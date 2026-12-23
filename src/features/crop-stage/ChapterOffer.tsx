import { motion, useTransform } from 'motion/react'
import { ActionButton } from '@/components/ui/ActionButton'
import { findProduct } from '@/data/products'
import type { Crop } from '@/domain/types'
import { useEnquiry } from '@/features/enquiry/useEnquiry'
import { formatRupees } from '@/lib/format'
import { useChapterValue, useShown } from './useChapterValue'
import type { ChapterClock } from './useChapterValue'

/** The seed or sapling behind the crop on stage. */
export function ChapterOffer({ crop, clock }: { crop: Crop; clock: ChapterClock }) {
  const { add } = useEnquiry()
  const opacity = useChapterValue(clock, 'callouts')
  const visibility = useShown(opacity)
  const y = useTransform(opacity, [0, 1], [48, 0])
  const product = findProduct(crop.productSlug)
  if (!product) return null
  return (
    <motion.div style={{ opacity, visibility, y }} className="absolute bottom-5 left-3 flex items-center gap-5 rounded-full bg-paper py-2 pr-2 pl-6 max-sm:right-3 max-sm:justify-between sm:bottom-8 sm:left-8">
      <p className="leading-tight">
        <strong className="block font-bold">{product.name}</strong>
        <span className="text-ink-2">
          {formatRupees(product.price)} a {product.unit}
        </span>
      </p>
      <ActionButton label="Add to enquiry" onClick={() => add(product.slug)} />
    </motion.div>
  )
}
