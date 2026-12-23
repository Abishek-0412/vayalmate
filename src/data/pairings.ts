import type { Pairing } from '@/domain/types'

/** Pairs and row ratios recommended by TNAU. See data/sources.ts. */
export const pairings: Pairing[] = [
  {
    main: 'groundnut',
    stages: [
      {
        label: 'Any field',
        note: 'Groundnut stays low, so a taller partner gets light without stealing much.',
        partners: [
          { plant: 'redgram', rows: [6, 1], why: 'A long duration redgram keeps growing on stored moisture after the groundnut is lifted.' },
          { plant: 'blackgram', rows: [4, 1], why: 'A second pulse that is ready early and needs no extra water.' },
          { plant: 'sesame', rows: [4, 1], why: 'Two oilseeds from one field, on the same light soil.' },
          { plant: 'sunflower', rows: [6, 2], why: 'Tall heads use the light above the groundnut.' },
          { plant: 'cowpea', rows: [5, 1], why: 'Advised where red hairy caterpillar is common.' },
        ],
      },
    ],
  },
  {
    main: 'coconut',
    stages: [
      {
        label: 'Under 7 years',
        note: 'Young palms let the sun in, so annual crops do well for about five years. Keep paddy and sugarcane out.',
        partners: [
          { plant: 'groundnut', why: 'Covers the soil and brings an income before the first nut.' },
          { plant: 'banana', why: 'Shades the young palms while they settle.' },
          { plant: 'turmeric', why: 'Grows well in the light shade between rows.' },
          { plant: 'tapioca', why: 'Handles red and lateritic soil with little care.' },
          { plant: 'sunflower', why: 'A quick oilseed for the open lanes.' },
          { plant: 'sesame', why: 'Needs very little of the palms’ water.' },
        ],
      },
      { label: '7 to 20 years', note: 'The canopy closes and shade is deep. TNAU advises only green manure and fodder grasses, such as Napier and guinea grass.', partners: [] },
      {
        label: 'Over 20 years',
        note: 'Tall palms let more than half the sunlight through again. Pepper and cocoa suit the Pollachi tract and Kanyakumari.',
        partners: [
          { plant: 'cocoa', why: 'A shade lover. Set one plant in the middle of four palms.' },
          { plant: 'pepper', why: 'Climbs the palm trunks, so it takes no ground.' },
          { plant: 'banana', why: 'Poovan and Monthan are the varieties to choose.' },
          { plant: 'ginger', why: 'Likes the warm, humid air under old palms.' },
          { plant: 'turmeric', why: 'Earns in nine months under filtered light.' },
          { plant: 'bhendi', why: 'Part of a TNAU mix with coconut and banana for the east.' },
        ],
      },
    ],
  },
  {
    main: 'maize',
    stages: [
      {
        label: 'Any field',
        note: 'Maize takes nitrogen and pulses give some back, which makes them natural neighbours.',
        partners: [
          { plant: 'blackgram', rows: [1, 2], why: 'Gives higher net returns on the red lateritic soils of the southern districts.' },
          { plant: 'cowpea', rows: [1, 1], isExampleRatio: true, why: 'Covers the ground between tall stems and slows weeds.' },
          { plant: 'redgram', rows: [2, 1], isExampleRatio: true, why: 'The pick for black soils in the southern districts.' },
        ],
      },
    ],
  },
  {
    main: 'sorghum',
    stages: [
      {
        label: 'Rainfed',
        note: 'Plant sorghum in paired rows and the partner fits between without losing a single sorghum plant.',
        partners: [
          { plant: 'blackgram', rows: [2, 1], why: 'All of the sorghum, plus a third of a blackgram crop.' },
          { plant: 'cowpea', rows: [4, 1], why: 'Helps to keep stem borer damage down.' },
          { plant: 'sunflower', rows: [4, 2], why: 'For black soils in the north-east monsoon.' },
        ],
      },
    ],
  },
  {
    main: 'ragi',
    stages: [{ label: 'Rainfed', note: 'Ragi is off the field before redgram needs the room.', partners: [{ plant: 'redgram', rows: [4, 1], why: 'Recommended for high grain yield on rainfed land.' }] }],
  },
  {
    main: 'cotton',
    stages: [
      {
        label: 'Paired rows',
        note: 'Set cotton in paired rows and sow two rows of a pulse in each wide gap.',
        partners: [
          { plant: 'blackgram', rows: [2, 2], why: 'Sown at 30 x 10 cm, it is off the field before cotton closes over.' },
          { plant: 'cowpea', rows: [2, 2], why: 'Sown at 30 x 20 cm, it shades out early weeds.' },
        ],
      },
    ],
  },
  {
    main: 'turmeric',
    stages: [
      {
        label: 'First months',
        note: 'Turmeric is slow to cover the ridge. Plant the partner on the sides of the ridges, 10 cm apart.',
        partners: [
          { plant: 'onion', why: 'Pulled in about 80 days, long before turmeric needs the space.' },
          { plant: 'chilli', why: 'Pays weekly while the rhizomes fill.' },
          { plant: 'redgram', why: 'Planted wide, it throws a light shade.' },
        ],
      },
    ],
  },
  {
    main: 'tapioca',
    stages: [
      {
        label: 'First 60 days',
        note: 'Use the gaps from planting day until day 60, then leave the ground to the roots.',
        partners: [
          { plant: 'onion', why: 'Aggregatum onion is the partner TNAU names first.' },
          { plant: 'blackgram', why: 'A short pulse that feeds the soil.' },
        ],
      },
    ],
  },
  {
    main: 'mango',
    stages: [
      {
        label: 'Before bearing',
        note: 'A young orchard is mostly empty ground. Use it until the trees start to fruit.',
        partners: [
          { plant: 'groundnut', why: 'Named by TNAU for the years before bearing.' },
          { plant: 'cowpea', why: 'A legume that covers and feeds bare soil.' },
          { plant: 'bhendi', why: 'A short vegetable crop for local sale.' },
        ],
      },
    ],
  },
  {
    main: 'cashew',
    stages: [
      {
        label: 'Before bearing',
        note: 'Plough between the trees after the first rain and sow.',
        partners: [
          { plant: 'groundnut', why: 'Likes the same sandy soil.' },
          { plant: 'blackgram', why: 'Ready in one short season.' },
          { plant: 'bhendi', why: 'Quick cash until the third year.' },
        ],
      },
    ],
  },
  {
    main: 'coffee',
    stages: [
      {
        label: 'Under shade',
        note: 'A coffee estate already has shade trees. Let some of them earn.',
        partners: [
          { plant: 'pepper', why: 'Trails up the shade trees.' },
          { plant: 'banana', why: 'Soft shade for young coffee.' },
          { plant: 'orange', why: 'The classic partner on hill estates.' },
        ],
      },
    ],
  },
  {
    main: 'arecanut',
    stages: [
      {
        label: 'Standing palms',
        note: 'Areca gives an even, light shade all year.',
        partners: [
          { plant: 'cocoa', why: 'Shares the shade and the irrigation.' },
          { plant: 'pepper', why: 'Panniyur 5 is the variety for areca gardens.' },
          { plant: 'coffee', why: 'Does well under the same canopy.' },
        ],
      },
    ],
  },
  {
    main: 'moringa',
    stages: [
      {
        label: 'Young crop',
        note: 'Trees stand 2.5 m apart, with room for a short vegetable.',
        partners: [
          { plant: 'cowpea', why: 'Covers the ground and fixes nitrogen.' },
          { plant: 'bhendi', why: 'Picked and gone before the canopy fills.' },
          { plant: 'tomato', why: 'Uses the same drip line.' },
        ],
      },
    ],
  },
]

export const findPairing = (id: string) => pairings.find((p) => p.main === id)

/** Main crops that list this plant as a partner. */
export const pairedWith = (id: string) => pairings.filter((p) => p.stages.some((s) => s.partners.some((x) => x.plant === id))).map((p) => p.main)
