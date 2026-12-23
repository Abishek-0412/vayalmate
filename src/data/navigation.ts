/** Every page, once. The header, menu, footer and home page all read this list. */
export const farmPages = [
  { to: '/crops', label: 'Crops', line: 'How to grow 34 plants of the south', image: 'mango', tone: 'sky' },
  { to: '/grow-together', label: 'Grow together', line: 'Main crops and the partners that suit them', image: 'coconut', tone: 'lime' },
  { to: '/india', label: 'India map', line: 'What each state grows best', image: 'rice', tone: 'marigold' },
  { to: '/soil', label: 'Soil lab', line: 'Open a soil, test it and read the report', image: 'groundnut', tone: 'pink' },
  { to: '/guides', label: 'Field guides', line: 'Short steps for pests, water and harvest', image: 'chilli', tone: 'sky' },
] as const

export const shopPages = [
  { to: '/shop', label: 'Shop' },
  { to: '/#planner', label: 'Field planner' },
  { to: '/#calendar', label: 'Planting calendar' },
  { to: '/dealers', label: 'Dealers' },
] as const
