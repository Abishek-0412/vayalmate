import type { CropLeaders, StateCrops } from '@/domain/types'

/** Well-known crops of each region on the map. A short list, not a ranking. */
export const states: StateCrops[] = [
  { id: 'tn', name: 'Tamil Nadu', crops: ['rice', 'coconut', 'banana', 'groundnut', 'turmeric'], note: 'Paddy in the Cauvery delta, turmeric around Erode, coconut around Pollachi.' },
  { id: 'kl', name: 'Kerala', crops: ['coconut', 'pepper', 'cardamom', 'arecanut', 'jackfruit'], note: 'Spices in the hills, palms on the coast. Rubber fills the midlands.' },
  { id: 'ka', name: 'Karnataka', crops: ['coffee', 'maize', 'ragi', 'arecanut', 'sunflower'], note: 'Most of India’s coffee grows on the slopes of Kodagu, Chikkamagaluru and Hassan.' },
  { id: 'ap', name: 'Andhra Pradesh', crops: ['chilli', 'rice', 'mango', 'groundnut', 'banana'], note: 'Guntur chilli, delta paddy and groundnut in dry Rayalaseema.' },
  { id: 'tg', name: 'Telangana', crops: ['rice', 'cotton', 'maize', 'turmeric'], note: 'The largest rice harvest of any state in 2023-24. Nizamabad is known for turmeric.' },
  { id: 'py', name: 'Puducherry', crops: ['rice', 'sugarcane', 'coconut'], note: 'Small fields of paddy and cane near the coast.' },
  { id: 'ld', name: 'Lakshadweep', crops: ['coconut'], note: 'Coral sand and sea air, where coconut is the main crop.' },
  { id: 'an', name: 'Andaman and Nicobar', crops: ['coconut', 'arecanut', 'banana'], note: 'Humid islands with palms on the slopes.' },
  { id: 'ga', name: 'Goa', crops: ['cashew', 'coconut', 'rice', 'arecanut'], note: 'Cashew on laterite hills, paddy in the low fields.' },
  { id: 'mh', name: 'Maharashtra', crops: ['soybean', 'cotton', 'sugarcane', 'onion', 'orange'], note: 'Cotton on black soil, onions from Nashik and oranges from Nagpur.' },
  { id: 'gj', name: 'Gujarat', crops: ['groundnut', 'cotton', 'sesame', 'banana'], note: 'Saurashtra grows more groundnut than anywhere else in India.' },
  { id: 'rj', name: 'Rajasthan', crops: ['wheat', 'groundnut', 'soybean'], note: 'The leading state for mustard, with pearl millet on the driest land.' },
  { id: 'mp', name: 'Madhya Pradesh', crops: ['soybean', 'wheat', 'maize', 'orange'], note: 'Black soil country, first in soybean and gram.' },
  { id: 'ct', name: 'Chhattisgarh', crops: ['rice', 'maize', 'tomato'], note: 'Often called the rice bowl of central India.' },
  { id: 'or', name: 'Odisha', crops: ['rice', 'turmeric', 'cashew', 'sunflower'], note: 'Coastal paddy, and turmeric from the hills of Kandhamal.' },
  { id: 'wb', name: 'West Bengal', crops: ['rice', 'tea', 'pineapple', 'mango'], note: 'Rice in the delta, tea in Darjeeling and most of India’s jute.' },
  { id: 'jh', name: 'Jharkhand', crops: ['rice', 'redgram', 'tomato', 'maize'], note: 'Rainfed paddy on the plateau, with vegetables for nearby cities.' },
  { id: 'br', name: 'Bihar', crops: ['maize', 'rice', 'wheat', 'banana'], note: 'Winter maize on the Kosi plains, and litchi from Muzaffarpur.' },
  { id: 'up', name: 'Uttar Pradesh', crops: ['wheat', 'sugarcane', 'rice', 'mango'], note: 'First in wheat and sugarcane, on deep Ganga alluvium.' },
  { id: 'ut', name: 'Uttarakhand', crops: ['rice', 'wheat', 'ragi', 'soybean'], note: 'Ragi on the hill terraces, basmati in the valleys.' },
  { id: 'hp', name: 'Himachal Pradesh', crops: ['apple', 'maize', 'wheat', 'tomato'], note: 'Cold winters for apples, and off-season vegetables for the plains.' },
  { id: 'pb', name: 'Punjab', crops: ['wheat', 'rice', 'cotton', 'maize'], note: 'Canals and wells carry a wheat and rice rotation.' },
  { id: 'hr', name: 'Haryana', crops: ['wheat', 'rice', 'sunflower', 'cotton'], note: 'Basmati country, and second in sunflower.' },
  { id: 'ch', name: 'Chandigarh', crops: ['wheat', 'maize'], note: 'A city, with a few fields at its edge.' },
  { id: 'dl', name: 'Delhi', crops: ['wheat', 'tomato', 'brinjal'], note: 'Vegetables on the Yamuna plain for city markets.' },
  { id: 'jk', name: 'Jammu, Kashmir and Ladakh', crops: ['apple', 'rice', 'maize'], note: 'Apple orchards and saffron in the valley, apricots in Ladakh. The map draws both union territories as one.' },
  { id: 'sk', name: 'Sikkim', crops: ['cardamom', 'ginger', 'orange', 'maize'], note: 'Large cardamom under alder trees, in a fully organic state.' },
  { id: 'as', name: 'Assam', crops: ['tea', 'rice', 'banana', 'ginger'], note: 'The Brahmaputra valley grows more tea than any other state.' },
  { id: 'ar', name: 'Arunachal Pradesh', crops: ['orange', 'pineapple', 'ginger', 'rice'], note: 'Hill orchards of orange and kiwi.' },
  { id: 'nl', name: 'Nagaland', crops: ['rice', 'maize', 'pineapple'], note: 'Terraced rice, and pineapple on the lower hills.' },
  { id: 'mn', name: 'Manipur', crops: ['rice', 'pineapple', 'ginger'], note: 'Black rice from the valley, pineapple from the slopes.' },
  { id: 'mz', name: 'Mizoram', crops: ['ginger', 'rice', 'turmeric'], note: 'Ginger and turmeric on steep, rain-fed hills.' },
  { id: 'tr', name: 'Tripura', crops: ['pineapple', 'rice', 'jackfruit'], note: 'Queen pineapple, and rubber on the low hills.' },
  { id: 'ml', name: 'Meghalaya', crops: ['turmeric', 'pineapple', 'ginger', 'orange'], note: 'Lakadong turmeric, prized for its strong colour.' },
  { id: 'dn', name: 'Dadra and Nagar Haveli', crops: ['rice', 'ragi', 'mango'], note: 'Hill plots of paddy and ragi.' },
  { id: 'dd', name: 'Daman and Diu', crops: ['rice', 'coconut', 'mango'], note: 'A narrow coast with palms and paddy.' },
]

export const findState = (id: string | null) => states.find((s) => s.id === id)

/** The three largest producers and their share of the national harvest, 2023-24. */
export const leaders: CropLeaders[] = [
  { plant: 'rice', top: [{ state: 'tg', share: 12.17 }, { state: 'up', share: 11.5 }, { state: 'wb', share: 11.06 }] },
  { plant: 'wheat', top: [{ state: 'up', share: 31.38 }, { state: 'mp', share: 18.84 }, { state: 'pb', share: 15.75 }] },
  { plant: 'maize', top: [{ state: 'ka', share: 15.39 }, { state: 'br', share: 12.93 }, { state: 'mp', share: 12.14 }] },
  { plant: 'redgram', top: [{ state: 'ka', share: 30.13 }, { state: 'mh', share: 25.41 }, { state: 'up', share: 11.23 }] },
  { plant: 'groundnut', top: [{ state: 'gj', share: 45.12 }, { state: 'rj', share: 19.59 }, { state: 'mp', share: 9.63 }] },
  { plant: 'soybean', top: [{ state: 'mp', share: 41.92 }, { state: 'mh', share: 40.09 }, { state: 'rj', share: 8.96 }] },
  { plant: 'sunflower', top: [{ state: 'ka', share: 40.72 }, { state: 'hr', share: 17.37 }, { state: 'or', share: 13.77 }] },
  { plant: 'sugarcane', top: [{ state: 'up', share: 46.45 }, { state: 'mh', share: 25.33 }, { state: 'ka', share: 9.45 }] },
  { plant: 'cotton', top: [{ state: 'gj', share: 27.86 }, { state: 'mh', share: 24.74 }, { state: 'tg', share: 15.62 }] },
]

export const statesGrowing = (plant: string) => states.filter((s) => s.crops.includes(plant))
