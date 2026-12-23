import { JarTest } from '@/features/soil-lab/JarTest'
import { ReportReader } from '@/features/soil-lab/ReportReader'
import { SoilExplorer } from '@/features/soil-lab/SoilExplorer'
import { usePageTitle } from '@/hooks/usePageTitle'

export default function SoilPage() {
  usePageTitle('Soil lab')
  return (
    <>
      <SoilExplorer />
      <JarTest />
      <ReportReader />
    </>
  )
}
