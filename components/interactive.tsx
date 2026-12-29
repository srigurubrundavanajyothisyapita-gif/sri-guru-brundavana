'use client'
import dynamic from 'next/dynamic'
import { LoaderCircle } from 'lucide-react'
function Loading() {
  return (
    <div aria-busy="true" className="loading grid place-items-center">
      <LoaderCircle className="animate-spin" />
    </div>
  )
}
export const EnquiryForm = dynamic(() => import('./enquiry').then((m) => m.EnquiryForm), {
  loading: Loading,
})

export const DailyPanchangam = dynamic(() => import('./astro').then((m) => m.DailyPanchangam), {
  ssr: false,
  loading: () => <div aria-busy="true" className="wrap daily" />,
})
