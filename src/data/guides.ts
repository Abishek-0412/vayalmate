import type { GuideGroup, MonthWindow } from '@/domain/types'

export interface Pattam {
  name: string
  tamil: string
  window: MonthWindow
}

/** Sowing seasons by their Tamil month. Dates shift a little between districts. */
export const pattams: Pattam[] = [
  { name: 'Chithirai', tamil: 'சித்திரை', window: { from: 4, to: 5 } },
  { name: 'Vaigasi', tamil: 'வைகாசி', window: { from: 5, to: 6 } },
  { name: 'Aani', tamil: 'ஆனி', window: { from: 6, to: 7 } },
  { name: 'Aadi', tamil: 'ஆடி', window: { from: 7, to: 8 } },
  { name: 'Purattasi', tamil: 'புரட்டாசி', window: { from: 9, to: 10 } },
  { name: 'Karthigai', tamil: 'கார்த்திகை', window: { from: 11, to: 12 } },
  { name: 'Margazhi', tamil: 'மார்கழி', window: { from: 12, to: 1 } },
  { name: 'Maasi', tamil: 'மாசி', window: { from: 2, to: 3 } },
]

export const guideGroups: GuideGroup[] = [
  {
    id: 'pests', name: 'Pests', tone: 'pink', image: 'tomato',
    guides: [
      { title: 'Marigold guards tomato', source: 'gardens', steps: ['Raise tall marigold seedlings so they flower with the tomato.', 'Plant one row of marigold for every 16 rows of tomato.', 'Fruit borer moths lay on the marigold first. Pick off and destroy the eggs.'] },
      { title: 'Castor traps the tobacco caterpillar', source: 'fields', steps: ['Sow castor along the border of a groundnut field.', 'Check the broad leaves each week for egg masses.', 'Remove those leaves before the caterpillars spread.'] },
      { title: 'Maize walls protect papaya', source: 'gardens', steps: ['Sow two rows of maize around the plot.', 'Do it one month before you transplant papaya.', 'The wall slows the insects that carry ring spot virus.'] },
      { title: 'Cowpea lowers stem borer in sorghum', source: 'fields', steps: ['Sow one row of cowpea or lab lab for every four rows of sorghum.', 'Look for wilted centre shoots, the first sign of the borer.', 'Pull out badly damaged plants.'] },
    ],
  },
  {
    id: 'water', name: 'Water', tone: 'sky', image: 'banana',
    guides: [
      { title: 'Drip for banana, month by month', source: 'gardens', steps: ['Planting to month 4: 15 litres a plant each day.', 'Month 5 until the bunch shoots: 20 litres a day.', 'Shooting until 15 days before harvest: 25 litres a day.'] },
      { title: 'Water onion, then stop', source: 'gardens', steps: ['Keep the soil moist while bulbs sprout and fill.', 'Avoid heavy watering while bulbs form.', 'Stop irrigation 10 days before harvest so the bulbs keep.'] },
      { title: 'Paired rows save pipe', source: 'fields', steps: ['Set two crop rows close together and leave a wide gap.', 'Run one drip line down the middle of each pair.', 'For sugarcane, use 30 cm in the pair and 150 cm between pairs.'] },
    ],
  },
  {
    id: 'planting', name: 'Planting', tone: 'lime', image: 'mango',
    guides: [
      { title: 'Dig a mango pit', source: 'gardens', steps: ['Dig 1 m wide, 1 m long and 1 m deep.', 'Refill with topsoil and 10 kg of farmyard manure.', 'Set the graft with its union 15 cm above the ground.', 'Stake it and water at once.'] },
      { title: 'Plant a coconut seedling', source: 'fields', steps: ['Dig a pit 3 feet each way.', 'Fill two feet with equal parts of manure, red earth and sand.', 'Plant in the middle and press the soil firm.', 'Shade it with plaited coconut leaves.'] },
      { title: 'Prepare tapioca setts', source: 'gardens', steps: ['Choose stems free of mosaic disease.', 'Cut 15 cm setts with 8 to 10 nodes from the middle of the stem.', 'Plant them upright on the side of the ridge, buds facing up.'] },
    ],
  },
  {
    id: 'harvest', name: 'Harvest', tone: 'marigold', image: 'turmeric',
    guides: [
      { title: 'Know when to pick', source: 'gardens', steps: ['Pepper: when a few berries on the spike turn red.', 'Papaya: at the first break of colour.', 'Cardamom: just ripe, before the fruit splits.', 'Turmeric: when leaves yellow, dry and fall over.'] },
      { title: 'Pick jasmine for the market', source: 'gardens', steps: ['Start before 7 in the morning.', 'Take buds that are full but still closed.', 'Leave open flowers for perfume makers.'] },
      { title: 'Cure small onion', source: 'gardens', steps: ['Pull the plants when the tops droop but are still green.', 'Clean the bulbs.', 'Dry them in shade for 4 days before storing.'] },
    ],
  },
]

/** Official places to ask. Amounts and dates change, so the page sends people to the source. */
export const support = [
  { name: 'PM-KISAN', about: 'Yearly income support for farmer families', url: 'https://pmkisan.gov.in' },
  { name: 'PM Fasal Bima Yojana', about: 'Crop insurance against drought, flood and pests', url: 'https://pmfby.gov.in' },
  { name: 'Soil Health Card', about: 'A government soil test with advice for your field', url: 'https://soilhealth.dac.gov.in' },
  { name: 'eNAM', about: 'Prices and online sales at linked markets', url: 'https://enam.gov.in' },
  { name: 'TNAU Agritech', about: 'Crop guides from Tamil Nadu Agricultural University', url: 'https://agritech.tnau.ac.in' },
]
