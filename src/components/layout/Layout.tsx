import { Suspense, lazy } from 'react'
import { Outlet } from 'react-router-dom'
import { useEnquiry } from '@/features/enquiry/useEnquiry'
import { useWasOpen } from '@/hooks/useWasOpen'
import { Footer } from './Footer'
import { Header } from './Header'
import { SmoothScroll } from './SmoothScroll'

const EnquiryPanel = lazy(() => import('@/features/enquiry/EnquiryPanel'))

export function Layout() {
  const { isOpen } = useEnquiry()
  const wasOpened = useWasOpen(isOpen)
  return (
    <SmoothScroll>
      <a href="#main" className="fixed top-3 left-3 z-[60] -translate-y-24 rounded-full bg-ink px-5 py-3 font-semibold text-paper focus:translate-y-0">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<div className="min-h-svh" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      {wasOpened && (
        <Suspense fallback={null}>
          <EnquiryPanel />
        </Suspense>
      )}
    </SmoothScroll>
  )
}
