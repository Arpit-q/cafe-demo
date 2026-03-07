import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function StorySection() {
  return (
    <section className="py-24 bg-warm-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative h-[500px] lg:h-[600px] rounded-2xl overflow-hidden">
              <Image
                src="/images/cafe-interior.jpg"
                alt="Aurora Cafe cozy interior"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gold/20 rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-coffee/10 rounded-2xl -z-10" />
          </div>

          {/* Content */}
          <div className="lg:pl-8">
            <span className="text-gold text-sm tracking-[0.3em] uppercase">
              Our Story
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-coffee mt-4 mb-6">
              A Passion for <br />
              <span className="text-gold italic">Crafted Excellence</span>
            </h2>
            <div className="space-y-4 text-charcoal/70 leading-relaxed">
              <p>
                Aurora Cafe was born from a simple dream: to create a space where
                the warmth of traditional coffeehouses meets the elegance of modern
                design. Since 2018, we&apos;ve been crafting experiences that go beyond
                the ordinary.
              </p>
              <p>
                Every cup of coffee tells a story of carefully selected beans,
                every dish reflects our commitment to culinary artistry, and every
                corner of our space invites you to slow down and savor the moment.
              </p>
            </div>

            {/* Chef Quote */}
            <div className="mt-8 p-6 bg-cream rounded-xl border-l-4 border-gold">
              <p className="text-charcoal/80 italic font-serif text-lg leading-relaxed">
                &ldquo;We don&apos;t just serve food and coffee. We curate moments,
                craft memories, and build connections one cup at a time.&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-coffee flex items-center justify-center text-cream font-serif text-lg">
                  MA
                </div>
                <div>
                  <p className="font-semibold text-coffee">Chef Marco Anderson</p>
                  <p className="text-sm text-charcoal/60">Executive Chef & Co-Founder</p>
                </div>
              </div>
            </div>

            <Button
              asChild
              size="lg"
              className="mt-8 bg-coffee text-cream hover:bg-coffee/90 rounded-full px-8"
            >
              <Link href="/about">Discover Our Journey</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
