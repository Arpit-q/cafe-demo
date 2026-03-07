import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "About | Aurora Cafe",
  description: "Learn about Aurora Cafe's story, philosophy, and the passionate team behind our artisan coffee and gourmet dishes.",
}

const timeline = [
  {
    year: "2018",
    title: "The Beginning",
    description: "Aurora Cafe opens its doors in Downtown, starting as a small 20-seat coffee shop with big dreams.",
  },
  {
    year: "2019",
    title: "Culinary Excellence",
    description: "Chef Marco Anderson joins the team, elevating our menu with his innovative approach to comfort food.",
  },
  {
    year: "2020",
    title: "Community Support",
    description: "During challenging times, we launched our coffee subscription service and meal delivery program.",
  },
  {
    year: "2021",
    title: "Expansion",
    description: "We expanded to our current 80-seat location with a dedicated events space and outdoor terrace.",
  },
  {
    year: "2023",
    title: "Award Recognition",
    description: "Named 'Best Cafe Experience' by City Magazine and earned our first specialty coffee certification.",
  },
  {
    year: "2024",
    title: "Sustainability",
    description: "Achieved carbon-neutral operations and launched partnerships with local organic farms.",
  },
]

const team = [
  {
    name: "Chef Marco Anderson",
    role: "Executive Chef & Co-Founder",
    image: "/images/chef.jpg",
    bio: "With 15 years of culinary experience, Marco brings innovation and passion to every dish.",
  },
  {
    name: "Sarah Chen",
    role: "Head Barista & Coffee Director",
    image: "/images/gallery-3.jpg",
    bio: "A certified Q Grader, Sarah sources our beans and trains our barista team to perfection.",
  },
  {
    name: "David Williams",
    role: "Operations Manager",
    image: "/images/live-music.jpg",
    bio: "David ensures every guest experience is seamless from the moment they walk in.",
  },
]

export default function AboutPage() {
  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="/images/cafe-interior.jpg"
            alt="Aurora Cafe interior"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal/70" />
        </div>
        <div className="relative z-10 text-center px-4">
          <span className="text-gold text-sm tracking-[0.3em] uppercase">
            Est. 2018
          </span>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-cream mt-4 mb-6">
            Our Story
          </h1>
          <p className="text-cream/80 text-lg max-w-2xl mx-auto leading-relaxed">
            A passion project that grew into a beloved community gathering place
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-gold text-sm tracking-[0.3em] uppercase">
                The Beginning
              </span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-coffee mt-4 mb-8">
                From Dream to <span className="text-gold italic">Reality</span>
              </h2>
              <div className="space-y-6 text-charcoal/70 leading-relaxed">
                <p>
                  Aurora Cafe was born in 2018 from a simple yet powerful idea: to create
                  a space where the warmth of traditional coffeehouses meets the elegance
                  of modern design. Our founders, driven by their love for exceptional
                  coffee and meaningful connections, set out to build more than just
                  a cafe.
                </p>
                <p>
                  What started as a cozy 20-seat coffee shop has grown into a beloved
                  destination for food lovers, coffee enthusiasts, and creative souls.
                  Every detail, from our carefully sourced beans to our handcrafted
                  dishes, reflects our commitment to quality and authenticity.
                </p>
                <p>
                  Today, Aurora Cafe stands as a testament to the power of community,
                  craftsmanship, and the belief that exceptional experiences should
                  be accessible to everyone.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="relative h-[500px] rounded-2xl overflow-hidden">
                <Image
                  src="/images/hero-cafe.jpg"
                  alt="Aurora Cafe ambiance"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-gold/20 rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-charcoal">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <span className="text-gold text-sm tracking-[0.3em] uppercase">
            What We Believe
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mt-4 mb-8">
            Our Philosophy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="p-8 border border-cream/10 rounded-2xl">
              <div className="w-16 h-16 mx-auto rounded-full bg-gold/20 flex items-center justify-center mb-6">
                <span className="font-serif text-2xl text-gold">01</span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-cream mb-4">
                Quality First
              </h3>
              <p className="text-cream/70 leading-relaxed">
                We never compromise on quality. From single-origin beans to locally
                sourced ingredients, excellence is our standard.
              </p>
            </div>
            <div className="p-8 border border-cream/10 rounded-2xl">
              <div className="w-16 h-16 mx-auto rounded-full bg-gold/20 flex items-center justify-center mb-6">
                <span className="font-serif text-2xl text-gold">02</span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-cream mb-4">
                Community Centered
              </h3>
              <p className="text-cream/70 leading-relaxed">
                We believe cafes are the heart of neighborhoods. We foster connections
                and create spaces for meaningful interactions.
              </p>
            </div>
            <div className="p-8 border border-cream/10 rounded-2xl">
              <div className="w-16 h-16 mx-auto rounded-full bg-gold/20 flex items-center justify-center mb-6">
                <span className="font-serif text-2xl text-gold">03</span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-cream mb-4">
                Sustainable Future
              </h3>
              <p className="text-cream/70 leading-relaxed">
                We&apos;re committed to sustainable practices, from eco-friendly packaging
                to supporting ethical coffee farmers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-warm-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gold text-sm tracking-[0.3em] uppercase">
              Our Journey
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-coffee mt-4">
              Milestones
            </h2>
          </div>
          <div className="max-w-4xl mx-auto">
            {timeline.map((item, index) => (
              <div key={item.year} className="flex gap-8 mb-12 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-coffee flex items-center justify-center flex-shrink-0">
                    <span className="font-serif text-lg font-bold text-cream">
                      {item.year}
                    </span>
                  </div>
                  {index < timeline.length - 1 && (
                    <div className="w-0.5 h-full bg-coffee/20 mt-4" />
                  )}
                </div>
                <div className="flex-1 pb-12">
                  <h3 className="font-serif text-xl font-semibold text-coffee mb-2">
                    {item.title}
                  </h3>
                  <p className="text-charcoal/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gold text-sm tracking-[0.3em] uppercase">
              The People
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-coffee mt-4">
              Meet Our Team
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {team.map((member) => (
              <div key={member.name} className="group text-center">
                <div className="relative h-80 rounded-2xl overflow-hidden mb-6">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-coffee mb-1">
                  {member.name}
                </h3>
                <p className="text-gold text-sm mb-3">{member.role}</p>
                <p className="text-charcoal/70 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
