import { IconButton } from '@astryxdesign/core/IconButton'
import { NumberInput } from '@astryxdesign/core/NumberInput'
import { Trash2 } from 'lucide-react'
import { ProductImage } from '@/features/catalogue/ProductImage'
import { formatRupees } from '@/lib/format'
import type { DetailedLine } from './enquiry'
import { useEnquiry } from './useEnquiry'

export function EnquiryLineRow({ line }: { line: DetailedLine }) {
  const { setQuantity, remove } = useEnquiry()
  const { product, quantity } = line
  return (
    <li className="grid grid-cols-[5rem_minmax(0,1fr)_auto] items-center gap-4 border-b border-rule py-4">
      <ProductImage product={product} className="size-20 rounded-2xl" />
      <div className="grid gap-2">
        <div>
          <p className="font-bold">{product.name}</p>
          <p className="text-ink-2">{formatRupees(product.price * quantity)}</p>
        </div>
        <NumberInput
          label={`Quantity of ${product.name}`}
          isLabelHidden
          value={quantity}
          onChange={(v) => setQuantity(product.slug, v)}
          min={1}
          max={999}
          isIntegerOnly
          hasNumberSteppers
          width={112}
        />
      </div>
      <IconButton label={`Remove ${product.name}`} variant="ghost" size="lg" icon={<Trash2 size={20} />} onClick={() => remove(product.slug)} />
    </li>
  )
}
