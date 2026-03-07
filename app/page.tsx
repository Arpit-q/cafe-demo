import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { SignatureMenu } from "@/components/home/signature-menu"
import { StorySection } from "@/components/home/story-section"
import { CoffeeExperience } from "@/components/home/coffee-experience"
import { MenuPreview } from "@/components/home/menu-preview"
import { EventsSection } from "@/components/home/events-section"
import { GalleryPreview } from "@/components/home/gallery-preview"
import { ReviewsSection } from "@/components/home/reviews-section"
import { ReservationCTA } from "@/components/home/reservation-cta"
import { InstagramFeed } from "@/components/home/instagram-feed"

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <SignatureMenu />
      <StorySection />
      <CoffeeExperience />
      <MenuPreview />
      <EventsSection />
      <GalleryPreview />
      <ReviewsSection />
      <ReservationCTA />
      <InstagramFeed />
      <Footer />
    </main>
  )
}
