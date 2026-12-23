import coconut from '@/assets/crops/coconut.webp'
import maize from '@/assets/crops/maize.webp'
import sunflower from '@/assets/crops/sunflower.webp'
import tomato from '@/assets/crops/tomato.webp'
import batterySprayer from '@/assets/photos/battery-sprayer.webp'
import brushCutter from '@/assets/photos/brush-cutter.webp'
import earthAuger from '@/assets/photos/earth-auger.webp'
import orchardSprayer from '@/assets/photos/orchard-sprayer.webp'
import powerWeeder from '@/assets/photos/power-weeder.webp'
import waterPump from '@/assets/photos/water-pump.webp'
import type { CategoryId, Product } from '@/domain/types'

export const categories: { id: CategoryId; label: string }[] = [
  { id: 'seed', label: 'Seed' },
  { id: 'till', label: 'Till' },
  { id: 'spray', label: 'Spray' },
  { id: 'water', label: 'Water' },
  { id: 'cut', label: 'Cut' },
]

/** Demo catalogue: names, prices and figures are samples. */
export const products: Product[] = [
  {
    slug: 'power-weeder',
    name: 'Power weeder',
    category: 'till',
    price: 58500,
    unit: 'machine',
    summary: 'Turns and weeds between rows in one pass.',
    detail:
      'A walk-behind weeder with a gear drive and an adjustable handle. Swap the blades for wet clay, red loam or black cotton soil, and lock one wheel to turn at the end of a row.',
    image: powerWeeder,
    imageAlt: 'Yellow power weeder standing between rows of young plants',
    imageKind: 'photo',
    tone: 'marigold',
    models: ['7 HP petrol', '9 HP diesel', '12 HP diesel'],
    specs: [['Working width', '60 to 105 cm'], ['Working depth', 'Up to 15 cm'], ['Drive', 'Gear'], ['Start', 'Recoil']],
  },
  {
    slug: 'maize-seed',
    name: 'Maize seed',
    category: 'seed',
    price: 1480,
    unit: '4 kg bag',
    summary: 'Two bags sow an acre.',
    detail:
      'A single-cross hybrid for irrigated and rain-fed fields. Sow 60 cm between rows and 25 cm between plants. It is ready in about 105 days.',
    image: maize,
    imageAlt: 'A maize cob in its husk',
    imageKind: 'cutout',
    tone: 'sky',
    specs: [['Sow', 'June to July, October to November'], ['Seed rate', '8 kg an acre'], ['Spacing', '60 x 25 cm'], ['Harvest', 'About 105 days']],
  },
  {
    slug: 'battery-sprayer',
    name: 'Battery sprayer',
    category: 'spray',
    price: 7900,
    unit: 'machine',
    summary: 'A quiet spray for vegetable plots.',
    detail:
      'A 24 volt sprayer with a pressure dial, a long hose and an adjustable lance. Charge it overnight and it is ready before the morning wind picks up.',
    image: batterySprayer,
    imageAlt: 'Orange and white battery sprayer with a coiled hose on a workbench',
    imageKind: 'photo',
    tone: 'pink',
    models: ['Battery', '2-stroke petrol', '4-stroke portable'],
    specs: [['Battery', '24 V lithium-ion'], ['Lance', 'Adjustable cone to jet'], ['Pressure', 'Dial controlled'], ['Hose', '10 m']],
  },
  {
    slug: 'tomato-seed',
    name: 'Tomato seed',
    category: 'seed',
    price: 620,
    unit: '10 g pack',
    summary: 'Four packs raise plants for an acre.',
    detail:
      'A firm, round hybrid that travels well to market. Raise it in trays for 25 days, then plant out on raised beds with drip lines.',
    image: tomato,
    imageAlt: 'A ripe red tomato with a green stalk',
    imageKind: 'cutout',
    tone: 'lime',
    specs: [['Sow', 'June to July, November to December'], ['Seed rate', '40 g an acre'], ['Spacing', '60 x 45 cm'], ['Harvest', 'From about 75 days']],
  },
  {
    slug: 'water-pump',
    name: 'Water pump',
    category: 'water',
    price: 21400,
    unit: 'machine',
    summary: 'Moves canal or well water uphill.',
    detail:
      'A centrifugal pump set for open wells, canals and farm ponds. Bolt it to a small concrete pad, prime it once and run two sprinkler lines from it.',
    image: waterPump,
    imageAlt: 'Blue water pump on a concrete pad beside a farm canal',
    imageKind: 'photo',
    tone: 'sky',
    models: ['2 inch petrol', '3 inch diesel'],
    specs: [['Outlet', '2 or 3 inch'], ['Flow', 'About 30,000 L an hour (2 inch)'], ['Fuel', 'Petrol or diesel'], ['Base', 'Bolt-down frame']],
  },
  {
    slug: 'coconut-sapling',
    name: 'Coconut sapling',
    category: 'seed',
    price: 180,
    unit: 'sapling',
    summary: 'Seventy-one palms fill an acre.',
    detail:
      'A year-old tall x dwarf sapling with at least six leaves. Plant at the start of the rains, 7.5 metres apart each way, and shade it for the first summer.',
    image: coconut,
    imageAlt: 'A whole green coconut',
    imageKind: 'cutout',
    tone: 'marigold',
    specs: [['Plant', 'June to July, December to January'], ['Spacing', '7.5 x 7.5 m'], ['Age', '12 months'], ['First nuts', 'About 4 to 5 years']],
  },
  {
    slug: 'brush-cutter',
    name: 'Brush cutter',
    category: 'cut',
    price: 13200,
    unit: 'machine',
    summary: 'Clears bunds, grass and thick weeds.',
    detail:
      'A shoulder-carried cutter with a metal blade for woody weeds and a nylon head for grass. The harness takes the weight, so a full bund is one morning of work.',
    image: brushCutter,
    imageAlt: 'Red brush cutter lying in long grass',
    imageKind: 'photo',
    tone: 'lime',
    models: ['2-stroke 35 cc', '4-stroke 50 cc'],
    specs: [['Engine', '35 or 50 cc'], ['Heads', 'Metal blade and nylon line'], ['Harness', 'Double shoulder'], ['Guard', 'Full width']],
  },
  {
    slug: 'sunflower-seed',
    name: 'Sunflower seed',
    category: 'seed',
    price: 940,
    unit: '2 kg bag',
    summary: 'One bag sows an acre.',
    detail:
      'An oilseed hybrid with even heads that ripen together. Give it full sun, keep it watered at bud and flower, and bring bees close to the field.',
    image: sunflower,
    imageAlt: 'A sunflower in full bloom',
    imageKind: 'cutout',
    tone: 'pink',
    specs: [['Sow', 'June to July, October to November'], ['Seed rate', '2 kg an acre'], ['Spacing', '60 x 30 cm'], ['Harvest', 'About 90 days']],
  },
  {
    slug: 'earth-auger',
    name: 'Earth auger',
    category: 'till',
    price: 16800,
    unit: 'machine',
    summary: 'Drills planting pits and fence holes.',
    detail:
      'A petrol auger for coconut pits, saplings and fence posts. One person can run the 52 cc model. The 68 cc model has handles for two.',
    image: earthAuger,
    imageAlt: 'Farmer drilling a planting pit with a petrol earth auger',
    imageKind: 'photo',
    tone: 'marigold',
    models: ['52 cc, one person', '68 cc, two people'],
    specs: [['Bits', '4, 6, 8 and 12 inch'], ['Depth', 'Up to 80 cm'], ['Engine', '52 or 68 cc'], ['Grip', 'Damped handles']],
  },
  {
    slug: 'orchard-sprayer',
    name: 'Orchard sprayer',
    category: 'spray',
    price: 184000,
    unit: 'machine',
    summary: 'Covers both sides of a tree row.',
    detail:
      'A tractor-mounted boom that folds for the road and opens over the canopy. Set the nozzles by row so the spray lands on leaves and not on the track.',
    image: orchardSprayer,
    imageAlt: 'Blue tractor spraying both sides of an orchard row',
    imageKind: 'photo',
    tone: 'sky',
    models: ['400 L tank', '600 L tank'],
    specs: [['Tank', '400 or 600 L'], ['Mount', 'Three-point hitch'], ['Tractor', '35 HP or more'], ['Boom', 'Folding']],
  },
]

export const findProduct = (slug: string | undefined) => products.find((p) => p.slug === slug)
