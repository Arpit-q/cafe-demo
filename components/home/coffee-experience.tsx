import Image from "next/image"
import { Coffee, Droplets, Star, Users } from "lucide-react"

const experiences = [
  {
    icon: Coffee,
    title: "Single Origin",
    description:
      "Carefully sourced beans from the finest coffee regions around the world",
  },
  {
    icon: Droplets,
    title: "Cold Brew",
    description:
      "24-hour steeped perfection for a smooth, rich, and bold experience",
  },
  {
    icon: Star,
    title: "Signature Latte",
    description:
      "Artisan latte creations with house-made syrups and expert foam art",
  },
  {
    icon: Users,
    title: "Coffee Tastings",
    description:
      "Weekly cupping sessions to explore new flavors and brewing techniques",
  },
]

export function CoffeeExperience() {
  return (
    <section className="py-24 bg-charcoal relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-20">
        <Image
          src="/images/coffee-beans.jpg"
          alt="Coffee beans background"
          fill
          className="object-cover"
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-gold text-sm tracking-[0.3em] uppercase">
            Coffee Culture
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mt-4 mb-6">
            The Coffee Experience
          </h2>
          <p className="text-cream/70 max-w-2xl mx-auto text-lg leading-relaxed">
            Immerse yourself in the world of specialty coffee. From bean to cup,
            every step is a celebration of flavor and craftsmanship.
          </p>
        </div>

        {/* Experience Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {experiences.map((exp) => (
            <div
              key={exp.title}
              className="group p-8 bg-charcoal/50 backdrop-blur-sm border border-cream/10 rounded-2xl hover:border-gold/50 transition-all duration-500 hover:transform hover:-translate-y-2"
            >
              <div className="w-14 h-14 rounded-xl bg-gold/20 flex items-center justify-center mb-6 group-hover:bg-gold/30 transition-colors">
                <exp.icon className="w-7 h-7 text-gold" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-cream mb-3 group-hover:text-gold transition-colors">
                {exp.title}
              </h3>
              <p className="text-cream/60 leading-relaxed">
                {exp.description}
              </p>
            </div>
          ))}
        </div>

        {/* Large Featured Image */}
        <div className="mt-16 relative h-[400px] rounded-2xl overflow-hidden">
          <Image
            src="/images/latte-art.jpg"
            alt="Barista creating latte art"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 to-transparent" />
          <div className="absolute left-8 bottom-8 max-w-md">
            <h3 className="font-serif text-3xl font-bold text-cream mb-4">
              Crafted by Experts
            </h3>
            <p className="text-cream/80 leading-relaxed">
              Our baristas are trained artisans, each bringing years of
              experience and passion to every cup they craft.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
