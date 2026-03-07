import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function ReservationCTA() {
  return (
    <section className="py-24 bg-cream relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src="/images/cafe-interior.jpg"
              alt="Aurora Cafe dining area"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-coffee/95 to-coffee/70" />
          </div>

          {/* Content */}
          <div className="relative z-10 py-20 px-8 lg:px-16 text-center lg:text-left lg:max-w-xl">
            <span className="text-gold text-sm tracking-[0.3em] uppercase">
              Join Us
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mt-4 mb-6">
              Reserve Your Table
            </h2>
            <p className="text-cream/80 text-lg leading-relaxed mb-8">
              Whether it&apos;s a romantic dinner, a business meeting, or a gathering
              with friends, we&apos;ll make sure your experience is unforgettable.
              Book your table today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                asChild
                size="lg"
                className="bg-gold text-charcoal hover:bg-gold/90 rounded-full px-8"
              >
                <Link href="/reservation">Book Now</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-cream text-cream hover:bg-cream hover:text-coffee rounded-full px-8"
              >
                <Link href="tel:+12125551234">Call Us</Link>
              </Button>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-8 right-8 w-24 h-24 border border-gold/30 rounded-full hidden lg:block" />
          <div className="absolute bottom-12 right-24 w-16 h-16 border border-cream/20 rounded-full hidden lg:block" />
        </div>
      </div>
    </section>
  )
}
