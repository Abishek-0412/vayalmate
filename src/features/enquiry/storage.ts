import type { EnquiryLine } from './enquiry'

/** Where an enquiry is kept between visits. Swap in an API client by implementing this. */
export interface EnquiryStorage {
  load(): EnquiryLine[]
  save(lines: EnquiryLine[]): void
}

const KEY = 'agro.enquiry'

const isLine = (v: unknown): v is EnquiryLine =>
  typeof v === 'object' && v !== null && 'slug' in v && 'quantity' in v && typeof v.slug === 'string' && Number.isInteger(v.quantity)

export const browserStorage: EnquiryStorage = {
  load() {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
      return Array.isArray(saved) ? saved.filter(isLine) : []
    } catch {
      return []
    }
  },
  save(lines) {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines))
    } catch {
      // Storage can be blocked in private windows; the enquiry still works for this visit.
    }
  },
}
