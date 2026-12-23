import { lazy } from 'react'
import { Theme } from '@astryxdesign/core/theme'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { EnquiryProvider } from '@/features/enquiry/EnquiryProvider'
import HomePage from '@/pages/HomePage'
import { agroTheme } from '@/theme/agro'

const CropsPage = lazy(() => import('@/pages/CropsPage'))
const CropPage = lazy(() => import('@/pages/CropPage'))
const GrowTogetherPage = lazy(() => import('@/pages/GrowTogetherPage'))
const IndiaPage = lazy(() => import('@/pages/IndiaPage'))
const SoilPage = lazy(() => import('@/pages/SoilPage'))
const GuidesPage = lazy(() => import('@/pages/GuidesPage'))
const ShopPage = lazy(() => import('@/pages/ShopPage'))
const ProductPage = lazy(() => import('@/pages/ProductPage'))
const DealersPage = lazy(() => import('@/pages/DealersPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/crops', element: <CropsPage /> },
      { path: '/crops/:id', element: <CropPage /> },
      { path: '/grow-together', element: <GrowTogetherPage /> },
      { path: '/india', element: <IndiaPage /> },
      { path: '/soil', element: <SoilPage /> },
      { path: '/guides', element: <GuidesPage /> },
      { path: '/shop', element: <ShopPage /> },
      { path: '/shop/:slug', element: <ProductPage /> },
      { path: '/dealers', element: <DealersPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

export default function App() {
  return (
    <Theme theme={agroTheme} mode="light">
      <EnquiryProvider>
        <RouterProvider router={router} />
      </EnquiryProvider>
    </Theme>
  )
}
