import CTASection from '@/components/sections/CTASection'
import FeaturedProperties from '@/components/sections/FeaturedProperties'
import HeroSection from '@/components/sections/HeroSection'
import StatsSection from '@/components/sections/StatsSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import { Suspense } from 'react'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section with Search */}
      <HeroSection />

      {/* Featured Properties */}
      <Suspense fallback={<LoadingSpinner />}>
        <FeaturedProperties />
      </Suspense>

      {/* Stats Section */}
      <StatsSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Call to Action */}
      <CTASection />
    </main>
  )
}
