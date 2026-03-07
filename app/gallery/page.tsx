"use client"

import { useState } from "react"
import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { cn } from "@/lib/utils"
import { X } from "lucide-react"

const categories = [
  { id: "all", label: "All" },
  { id: "food", label: "Food" },
  { id: "ambience", label: "Ambience" },
  { id: "events", label: "Events" },
]

const galleryImages = [
  { src: "/images/espresso.jpg", alt: "Artisan espresso", category: "food" },
  { src: "/images/cafe-interior.jpg", alt: "Cafe interior", category: "ambience" },
  { src: "/images/latte-art.jpg", alt: "Latte art", category: "food" },
  { src: "/images/live-music.jpg", alt: "Live music night", category: "events" },
  { src: "/images/pancakes.jpg", alt: "Blueberry pancakes", category: "food" },
  { src: "/images/gallery-1.jpg", alt: "Cozy reading corner", category: "ambience" },
  { src: "/images/pasta.jpg", alt: "Truffle pasta", category: "food" },
  { src: "/images/brunch.jpg", alt: "Weekend brunch", category: "events" },
  { src: "/images/gallery-2.jpg", alt: "Breakfast spread", category: "food" },
  { src: "/images/cold-brew.jpg", alt: "Cold brew coffee", category: "food" },
  { src: "/images/gallery-3.jpg", alt: "Barista at work", category: "ambience" },
  { src: "/images/dessert.jpg", alt: "Chocolate lava cake", category: "food" },
  { src: "/images/hero-cafe.jpg", alt: "Cafe atmosphere", category: "ambience" },
  { src: "/images/sandwich.jpg", alt: "Artisan sandwich", category: "food" },
  { src: "/images/coffee-beans.jpg", alt: "Coffee beans", category: "food" },
]

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null)

  const filteredImages =
    activeCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory)

  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="/images/gallery-1.jpg"
            alt="Aurora Cafe gallery"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal/70" />
        </div>
        <div className="relative z-10 text-center px-4">
          <span className="text-gold text-sm tracking-[0.3em] uppercase">
            Visual Journey
          </span>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-cream mt-4 mb-6">
            Gallery
          </h1>
          <p className="text-cream/80 text-lg max-w-2xl mx-auto leading-relaxed">
            Explore the moments that make Aurora Cafe special
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  "px-6 py-3 rounded-full text-sm font-medium transition-all",
                  activeCategory === category.id
                    ? "bg-coffee text-cream"
                    : "bg-warm-white text-charcoal hover:bg-coffee/10"
                )}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filteredImages.map((image, index) => (
              <div
                key={`${image.src}-${index}`}
                className="break-inside-avoid group cursor-pointer"
                onClick={() => setSelectedImage(image)}
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={600}
                    height={index % 3 === 0 ? 800 : index % 2 === 0 ? 400 : 500}
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/30 transition-colors flex items-center justify-center">
                    <span className="text-cream opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                      View
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-cream/10 flex items-center justify-center text-cream hover:bg-cream/20 transition-colors"
            onClick={() => setSelectedImage(null)}
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="relative max-w-5xl max-h-[85vh] w-full">
            <Image
              src={selectedImage.src}
              alt={selectedImage.alt}
              width={1200}
              height={800}
              className="w-full h-auto max-h-[85vh] object-contain rounded-lg"
            />
            <p className="text-center text-cream/80 mt-4">{selectedImage.alt}</p>
          </div>
        </div>
      )}

      <Footer />
    </main>
  )
}
