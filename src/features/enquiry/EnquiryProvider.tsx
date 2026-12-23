import { useEffect, useMemo, useReducer, useState } from 'react'
import type { ReactNode } from 'react'
import { findProduct } from '@/data/products'
import { enquiryReducer } from './enquiry'
import type { DetailedLine } from './enquiry'
import { browserStorage } from './storage'
import type { EnquiryStorage } from './storage'
import { EnquiryContext } from './useEnquiry'
import type { EnquiryApi } from './useEnquiry'

interface EnquiryProviderProps {
  children: ReactNode
  storage?: EnquiryStorage
}

export function EnquiryProvider({ children, storage = browserStorage }: EnquiryProviderProps) {
  const [saved, dispatch] = useReducer(enquiryReducer, storage, (s) => s.load())
  const [isOpen, setOpen] = useState(false)

  useEffect(() => storage.save(saved), [saved, storage])

  const api = useMemo<EnquiryApi>(() => {
    const lines = saved.flatMap((line): DetailedLine[] => {
      const product = findProduct(line.slug)
      return product ? [{ ...line, product }] : []
    })
    return {
      lines,
      isOpen,
      setOpen,
      add: (slug, quantity = 1) => {
        dispatch({ type: 'add', slug, quantity })
        setOpen(true)
      },
      setQuantity: (slug, quantity) => dispatch({ type: 'set', slug, quantity }),
      remove: (slug) => dispatch({ type: 'remove', slug }),
    }
  }, [saved, isOpen])

  return <EnquiryContext value={api}>{children}</EnquiryContext>
}
