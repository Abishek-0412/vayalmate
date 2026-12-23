import { useState } from 'react'

/** False until the first opening, then true for good. For panels loaded on demand that animate closed. */
export function useWasOpen(isOpen: boolean) {
  const [wasOpen, setWasOpen] = useState(isOpen)
  if (isOpen && !wasOpen) setWasOpen(true)
  return wasOpen
}
