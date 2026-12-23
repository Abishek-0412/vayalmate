import type { Soil } from '@/domain/types'

export const soils: Soil[] = [
  {
    id: 'red', name: 'Red soil', where: 'Most of Tamil Nadu, from Coimbatore to Kancheepuram',
    line: 'Iron gives it the colour. It drains fast and warms early.',
    care: 'Holds little water and nitrogen, so add compost and irrigate little and often.',
    layers: [
      { name: 'Topsoil', fact: 'Thin, loose and low in humus', colors: ['#7c3a22', '#a6512d'] },
      { name: 'Subsoil', fact: 'Redder, with more clay', colors: ['#a8401f', '#cf5f32'] },
      { name: 'Weathered rock', fact: 'Gravel that roots can still enter', colors: ['#b06a48', '#dba27c'] },
      { name: 'Bedrock', fact: 'Granite and gneiss', colors: ['#77706c', '#a59d97'] },
    ],
  },
  {
    id: 'black', name: 'Black soil', where: 'Madurai, Virudhunagar, Thoothukudi and the Deccan',
    line: 'Swells when wet, cracks when dry, and stores rain for months.',
    care: 'Work it at the right moisture and cut furrows so rain can run off.',
    layers: [
      { name: 'Topsoil', fact: 'Sticky clay that cracks in summer', colors: ['#1f1e21', '#3d3a3d'] },
      { name: 'Subsoil', fact: 'Dense clay that keeps water for roots', colors: ['#2e2b2d', '#524c4b'] },
      { name: 'Lime layer', fact: 'Pale lumps of calcium carbonate', colors: ['#6d6459', '#cbbfa9'] },
      { name: 'Bedrock', fact: 'Often basalt', colors: ['#3d4146', '#666c72'] },
    ],
  },
  {
    id: 'alluvial', name: 'Alluvial soil', where: 'The Cauvery, Krishna and Godavari deltas',
    line: 'Laid down by rivers, layer on layer. Deep, level and fertile.',
    care: 'Keep the drains open, and rotate paddy with a pulse to rest the soil.',
    layers: [
      { name: 'Topsoil', fact: 'Fine silt, renewed by floods', colors: ['#5d4a34', '#86704f'] },
      { name: 'Silt', fact: 'Soft and easy for roots', colors: ['#8a7350', '#b59c72'] },
      { name: 'Sand', fact: 'An old river bed that drains', colors: ['#bfa06a', '#e3cb97'] },
      { name: 'River clay', fact: 'Holds the water table up', colors: ['#5f6a6c', '#8b9795'] },
    ],
  },
  {
    id: 'laterite', name: 'Laterite soil', where: 'Kerala, coastal Karnataka and the Nilgiri slopes',
    line: 'Heavy rain has washed the nutrients down and left iron behind.',
    care: 'Usually acid. Lime it on a soil test, and mulch before the monsoon.',
    layers: [
      { name: 'Topsoil', fact: 'Thin, brown and acid', colors: ['#6b3d25', '#91593a'] },
      { name: 'Iron crust', fact: 'Hardens like brick in the sun', colors: ['#95381b', '#d0692f'] },
      { name: 'Mottled clay', fact: 'Red, yellow and white patches', colors: ['#b8512f', '#eac08e'] },
      { name: 'Pale clay', fact: 'Kaolin, with little plant food', colors: ['#d8c8b8', '#f1e8dc'] },
    ],
  },
  {
    id: 'sandy', name: 'Coastal sandy soil', where: 'Cuddalore, Nagapattinam, Ramanathapuram and Kanyakumari',
    line: 'Easy to dig and quick to dry, with salt never far away.',
    care: 'Feed in small doses, add organic matter, and test well water for salt.',
    layers: [
      { name: 'Topsoil', fact: 'Loose sand with a little humus', colors: ['#b39768', '#d9c292'] },
      { name: 'Clean sand', fact: 'Water runs straight through', colors: ['#dcc48e', '#f2e2b8'] },
      { name: 'Shell sand', fact: 'Broken shells add lime', colors: ['#d8c5a2', '#fbf3df'] },
      { name: 'Wet sand', fact: 'Fresh water floating on salt', colors: ['#7f7a66', '#a9a48c'] },
    ],
  },
  {
    id: 'forest', name: 'Forest loam', where: 'The Nilgiris, Kodaikanal, Wayanad and Kodagu',
    line: 'Dark with fallen leaves, cool, moist and slightly acid.',
    care: 'Keep the shade and the leaf litter. Plant along the contour to stop washing.',
    layers: [
      { name: 'Leaf litter', fact: 'Leaves turning into humus', colors: ['#4a321c', '#7d5a30'] },
      { name: 'Dark loam', fact: 'Full of life and plant food', colors: ['#2f2318', '#54402b'] },
      { name: 'Brown subsoil', fact: 'Clay washed down by rain', colors: ['#74502f', '#a37a4c'] },
      { name: 'Broken rock', fact: 'Loose stones on the slope', colors: ['#6f6c66', '#9d9a90'] },
    ],
  },
]
