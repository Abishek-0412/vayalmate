import type { SourceId } from '@/domain/types'

/** Where the growing facts come from. */
export const sources: Record<SourceId, { name: string; url: string }> = {
  fields: { name: 'TNAU Crop Production Guide, Agriculture 2020', url: 'https://agritech.tnau.ac.in/pdf/AGRICULTURE.pdf' },
  gardens: { name: 'TNAU Crop Production Techniques, Horticulture 2020', url: 'https://agritech.tnau.ac.in/pdf/HORTICULTURE.pdf' },
  palms: { name: 'TNAU, Coconut intercropping', url: 'https://agritech.tnau.ac.in/horticulture/horti_pcrops_coconut_intercropping.html' },
  soilChart: { name: 'TNAU, Soil rating chart', url: 'https://agritech.tnau.ac.in/agriculture/agri_soil_soilratingchart.html' },
  survey: { name: 'Economic Survey 2023-24, table 1.18', url: 'https://indiabudget.gov.in/budget2024-25/economicsurvey/doc/stat/tab118.pdf' },
}
