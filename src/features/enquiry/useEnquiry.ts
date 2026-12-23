import { createContext, useContext } from 'react'
import type { DetailedLine } from './enquiry'

export interface EnquiryApi {
  lines: DetailedLine[]
  isOpen: boolean
  setOpen: (isOpen: boolean) => void
  /** Adds a product and opens the panel, so the result is visible. */
  add: (slug: string, quantity?: number) => void
  setQuantity: (slug: string, quantity: number) => void
  remove: (slug: string) => void
}

export const EnquiryContext = createContext<EnquiryApi | null>(null)

export function useEnquiry() {
  const api = useContext(EnquiryContext)
  if (!api) throw new Error('useEnquiry needs an EnquiryProvider above it')
  return api
}
