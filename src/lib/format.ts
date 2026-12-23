const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
const whole = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })

export const formatRupees = (value: number) => rupees.format(value)
export const formatNumber = (value: number) => whole.format(value)

/** Litres in the units used on Indian farms: lakh and crore. */
export function formatLitres(litres: number) {
  if (litres >= 1e7) return `${(litres / 1e7).toFixed(1)} crore L`
  if (litres >= 1e5) return `${(litres / 1e5).toFixed(1)} lakh L`
  return `${whole.format(litres)} L`
}
