import { ActionButton } from '@/components/ui/ActionButton'
import { usePageTitle } from '@/hooks/usePageTitle'

export default function NotFoundPage() {
  usePageTitle('Page not found')
  return (
    <section className="grid min-h-svh content-center bg-sky">
      <div className="shell grid justify-items-start gap-8 pt-24">
        <h1 className="display max-w-[14ch] text-hero">Nothing planted at this address.</h1>
        <ActionButton label="Go to the shop" to="/shop" />
      </div>
    </section>
  )
}
