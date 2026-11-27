import { MotionConfig } from 'motion/react'
import { Navigation } from './navigation'
import { HeroSection } from './hero-section'
import { StorySection, ExperienceSection, ChefSection } from './editorial-sections'
import { MenuSection } from './menu-section'
import { GallerySection } from './gallery-section'
import { DiscoverySection } from './discovery-section'
import { ReservationSection } from './reservation-section'
import { ClosingCallToAction, GardenNoteSection, SiteFooter } from './closing-sections'

export function RestaurantPage() {
  return (
    <MotionConfig reducedMotion="user">
      <Navigation />
      <main>
        <HeroSection />
        <StorySection />
        <MenuSection />
        <ChefSection />
        <ExperienceSection />
        <DiscoverySection />
        <GallerySection />
        <GardenNoteSection />
        <ReservationSection />
        <ClosingCallToAction />
      </main>
      <SiteFooter />
    </MotionConfig>
  )
}
