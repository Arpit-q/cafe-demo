import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const galleryImages = [
  { src: "/images/latte-art.jpg", alt: "Latte art", size: "large" },
  { src: "/images/espresso.jpg", alt: "Espresso", size: "small" },
  { src: "/images/gallery-1.jpg", alt: "Cafe interior", size: "small" },
  { src: "/images/gallery-2.jpg", alt: "Breakfast spread", size: "medium" },
  { src: "/images/pasta.jpg", alt: "Truffle pasta", size: "medium" },
  { src: "/images/gallery-3.jpg", alt: "Barista at work", size: "large" },
]

export function GalleryPreview() {
  return (
    <section className="py-24 bg-cream">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <span className="text-gold text-sm tracking-[0.3em] uppercase">
              Visual Journey
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-coffee mt-4">
              Gallery
            </h2>
          </div>
          <Button
            asChild
            variant="ghost"
            className="mt-6 md:mt-0 text-coffee hover:text-gold group"
          >
            <Link href="/gallery" className="flex items-center gap-2">
              View Full Gallery
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Large Image - spans 2 rows */}
          <div className="col-span-2 row-span-2 group relative h-[500px] rounded-2xl overflow-hidden">
            <Image
              src={galleryImages[0].src}
              alt={galleryImages[0].alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-colors" />
          </div>

          {/* Small Images */}
          <div className="group relative h-60 rounded-2xl overflow-hidden">
            <Image
              src={galleryImages[1].src}
              alt={galleryImages[1].alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-colors" />
          </div>

          <div className="group relative h-60 rounded-2xl overflow-hidden">
            <Image
              src={galleryImages[2].src}
              alt={galleryImages[2].alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-colors" />
          </div>

          {/* Medium Images */}
          <div className="group relative h-60 rounded-2xl overflow-hidden">
            <Image
              src={galleryImages[3].src}
              alt={galleryImages[3].alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-colors" />
          </div>

          <div className="group relative h-60 rounded-2xl overflow-hidden">
            <Image
              src={galleryImages[4].src}
              alt={galleryImages[4].alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-colors" />
          </div>
        </div>
      </div>
    </section>
  )
}
