import { pattams } from '@/data/guides'
import { isInWindow } from '@/features/calendar/season'

/** The sowing season running now, or the next one to start. */
export function nextPattam(month = new Date().getMonth() + 1) {
  for (let i = 0; i < 12; i++) {
    const found = pattams.find((p) => isInWindow(((month - 1 + i) % 12) + 1, p.window))
    if (found) return found
  }
  return pattams[0]
}
