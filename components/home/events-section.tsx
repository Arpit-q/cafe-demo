import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Calendar, Music, BookOpen, Coffee } from "lucide-react"

const events = [
  {
    icon: Music,
    title: "Live Music Nights",
    description: "Acoustic performances every Friday and Saturday evening",
    image: "/images/live-music.jpg",
    day: "Fri & Sat",
    time: "7PM - 10PM",
  },
  {
    icon: BookOpen,
    title: "Poetry Evenings",
    description: "Open mic poetry readings in our cozy lounge",
    image: "/images/gallery-1.jpg",
    day: "Wednesday",
    time: "6PM - 9PM",
  },
  {
    icon: Calendar,
    title: "Weekend Brunch",
    description: "Special brunch menu with bottomless mimosas",
    image: "/images/brunch.jpg",
    day: "Sat & Sun",
    time: "9AM - 3PM",
  },
  {
    icon: Coffee,
    title: "Coffee Workshops",
    description: "Learn brewing techniques from our expert baristas",
    image: "/images/gallery-3.jpg",
    day: "Sunday",
    time: "2PM - 4PM",
  },
]

export function EventsSection() {
  return (
    <section className="py-24 bg-warm-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-gold text-sm tracking-[0.3em] uppercase">
            Experiences
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-coffee mt-4 mb-6">
            Cafe Lifestyle
          </h2>
          <p className="text-charcoal/70 max-w-2xl mx-auto text-lg leading-relaxed">
            More than just a cafe. Join us for unique experiences that celebrate
            art, music, and the joy of community.
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {events.map((event) => (
            <div
              key={event.title}
              className="group relative h-80 rounded-2xl overflow-hidden"
            >
              {/* Background Image */}
              <Image
                src={event.image}
                alt={event.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/50 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                    <event.icon className="w-5 h-5 text-gold" />
                  </div>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-gold/20 rounded-full text-gold text-xs font-medium">
                      {event.day}
                    </span>
                    <span className="px-3 py-1 bg-cream/20 rounded-full text-cream text-xs font-medium">
                      {event.time}
                    </span>
                  </div>
                </div>
                <h3 className="font-serif text-2xl font-bold text-cream mb-2 group-hover:text-gold transition-colors">
                  {event.title}
                </h3>
                <p className="text-cream/80 leading-relaxed">
                  {event.description}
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
            <Link href="/events">View All Events</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
