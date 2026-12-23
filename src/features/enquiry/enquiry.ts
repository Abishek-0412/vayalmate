import { site } from '@/data/site'
import { formatRupees } from '@/lib/format'
import type { Product } from '@/domain/types'

export interface EnquiryLine {
  slug: string
  quantity: number
}

export interface EnquiryContact {
  name: string
  phone: string
  town: string
}

export type EnquiryAction =
  | { type: 'add'; slug: string; quantity: number }
  | { type: 'set'; slug: string; quantity: number }
  | { type: 'remove'; slug: string }

export function enquiryReducer(lines: EnquiryLine[], action: EnquiryAction): EnquiryLine[] {
  const others = lines.filter((l) => l.slug !== action.slug)
  switch (action.type) {
    case 'add': {
      const existing = lines.find((l) => l.slug === action.slug)
      if (!existing) return [...lines, { slug: action.slug, quantity: action.quantity }]
      return lines.map((l) => (l === existing ? { ...l, quantity: l.quantity + action.quantity } : l))
    }
    case 'set':
      return lines.map((l) => (l.slug === action.slug ? { ...l, quantity: Math.max(1, action.quantity) } : l))
    case 'remove':
      return others
  }
}

export interface DetailedLine extends EnquiryLine {
  product: Product
}

export const enquiryTotal = (lines: DetailedLine[]) =>
  lines.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0)

/** The enquiry as plain text, ready to paste or send. */
export function writeEnquiry(lines: DetailedLine[], contact: EnquiryContact) {
  return [
    `Enquiry for ${site.name}`,
    '',
    ...lines.map((l) => `${l.quantity} x ${l.product.name} (${l.product.unit}): ${formatRupees(l.product.price * l.quantity)}`),
    `Estimate: ${formatRupees(enquiryTotal(lines))}`,
    '',
    `Name: ${contact.name}`,
    `Phone: ${contact.phone}`,
    `Town: ${contact.town}`,
  ].join('\n')
}
