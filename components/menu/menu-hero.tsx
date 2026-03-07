import Image from "next/image"

export function MenuHero() {
  return (
    <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/gallery-2.jpg"
          alt="Aurora Cafe menu"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <span className="text-gold text-sm tracking-[0.3em] uppercase">
          Discover
        </span>
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-cream mt-4 mb-6">
          Our Menu
        </h1>
        <p className="text-cream/80 text-lg max-w-2xl mx-auto leading-relaxed">
          From morning favorites to evening indulgences, each dish is crafted with
          passion using the finest local ingredients.
        </p>
      </div>
    </section>
  )
}
