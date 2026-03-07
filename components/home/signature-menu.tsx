"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const signatureItems = [
  {
    name: "Artisan Espresso",
    description: "Single-origin beans, expertly crafted with rich crema",
    image: "/images/espresso.jpg",
    price: "$4.50",
  },
  {
    name: "Blueberry Pancakes",
    description: "Fluffy stacks topped with fresh berries and maple syrup",
    image: "/images/pancakes.jpg",
    price: "$14.00",
  },
  {
    name: "Truffle Pasta",
    description: "Fresh pasta with black truffle and aged parmesan",
    image: "/images/pasta.jpg",
    price: "$22.00",
  },
  {
    name: "Artisan Sandwich",
    description: "House-baked ciabatta with premium cuts and greens",
    image: "/images/sandwich.jpg",
    price: "$16.00",
  },
  {
    name: "Chocolate Lava Cake",
    description: "Warm molten center with vanilla bean ice cream",
    image: "/images/dessert.jpg",
    price: "$12.00",
  },
  {
    name: "Cold Brew Reserve",
    description: "24-hour steeped perfection, smooth and bold",
    image: "/images/cold-brew.jpg",
    price: "$6.00",
  },
]

export function SignatureMenu() {
  return (
    <section id="signature" className="py-24 bg-cream">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-gold text-sm tracking-[0.3em] uppercase">
            Chef&apos;s Selection
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-coffee mt-4 mb-6">
            Signature Dishes
          </h2>
          <p className="text-charcoal/70 max-w-2xl mx-auto text-lg leading-relaxed">
            Discover our most beloved creations, each dish crafted with passion
            and the finest ingredients from local artisans.
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {signatureItems.map((item, index) => (
            <div
              key={item.name}
              className="group bg-warm-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {/* Price Badge */}
                <div className="absolute top-4 right-4 bg-gold text-charcoal px-4 py-2 rounded-full text-sm font-semibold">
                  {item.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-coffee mb-2 group-hover:text-gold transition-colors">
                  {item.name}
                </h3>
                <p className="text-charcoal/60 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button
            asChild
            size="lg"
            className="bg-coffee text-cream hover:bg-coffee/90 rounded-full px-8"
          >
            <Link href="/menu">Explore Full Menu</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
