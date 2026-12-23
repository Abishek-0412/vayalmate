import { usePageTitle } from '@/hooks/usePageTitle'
import { crops } from '@/data/crops'
import { CalendarSection } from '@/features/calendar/CalendarSection'
import { CropStage } from '@/features/crop-stage/CropStage'
import { ExploreSection } from '@/features/home/ExploreSection'
import { RangeSection } from '@/features/home/RangeSection'
import { ServiceSection } from '@/features/home/ServiceSection'
import { PlannerSection } from '@/features/planner/PlannerSection'

export default function HomePage() {
  usePageTitle('Seed, water and machines for the farm')
  return (
    <>
      <CropStage crops={crops} />
      <RangeSection />
      <ExploreSection />
      <PlannerSection />
      <CalendarSection />
      <ServiceSection />
    </>
  )
}
