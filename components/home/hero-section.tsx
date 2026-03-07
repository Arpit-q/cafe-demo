"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-cafe.jpg"
          alt="Aurora Cafe interior with warm ambient lighting"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/40 to-charcoal/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Decorative Line */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-gold" />
            <span className="text-gold text-sm tracking-[0.3em] uppercase">
              Est. 2018
            </span>
            <div className="w-12 h-px bg-gold" />
          </div>

          {/* Main Title */}
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-warm-white mb-6">
            Aurora{" "}
            <span className="text-gold font-light italic">Cafe</span>
          </h1>

          {/* Tagline */}
          <p className="text-warm-white/90 text-lg md:text-xl lg:text-2xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Where heritage flavors meet modern artistry
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-gold text-charcoal hover:bg-gold/90 rounded-full px-8 py-6 text-base font-medium transition-all hover:scale-105"
            >
              <Link href="/menu">View Menu</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-warm-white text-charcoal hover:bg-warm-white hover:text-charcoal rounded-full px-8 py-6 text-base font-medium transition-all"
            >
              <Link href="/reservation">Reserve Table</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a
          href="#signature"
          className="flex flex-col items-center text-warm-white/70 hover:text-gold transition-colors"
          aria-label="Scroll to signature dishes"
        >
          <span className="text-xs tracking-wider uppercase mb-2">Discover</span>
          <ChevronDown className="w-5 h-5" />
        </a>
      </div>
    </section>
  )
}
