import Image from "next/image"
import { Instagram } from "lucide-react"

const instagramPosts = [
  { src: "/images/espresso.jpg", alt: "Espresso shot" },
  { src: "/images/pancakes.jpg", alt: "Blueberry pancakes" },
  { src: "/images/latte-art.jpg", alt: "Latte art" },
  { src: "/images/gallery-1.jpg", alt: "Cafe corner" },
  { src: "/images/dessert.jpg", alt: "Chocolate dessert" },
  { src: "/images/cold-brew.jpg", alt: "Cold brew coffee" },
]

export function InstagramFeed() {
  return (
    <section className="py-24 bg-warm-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <Instagram className="w-6 h-6 text-coffee" />
            <span className="text-coffee font-medium">@auroracafe</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-coffee">
            Follow Our Journey
          </h2>
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramPosts.map((post, index) => (
            <a
              key={index}
              href="https://instagram.com/auroracafe"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-xl overflow-hidden"
            >
              <Image
                src={post.src}
                alt={post.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors flex items-center justify-center">
                <Instagram className="w-8 h-8 text-cream opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
