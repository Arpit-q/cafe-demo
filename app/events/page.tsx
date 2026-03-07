import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin, Music, BookOpen, Coffee, Utensils } from "lucide-react"

export const metadata = {
  title: "Events | Aurora Cafe",
  description: "Join us for live music, coffee tastings, poetry nights, and special brunch events at Aurora Cafe.",
}

const upcomingEvents = [
  {
    id: 1,
    title: "Jazz Night Live",
    description: "Join us for an enchanting evening of live jazz performances featuring local artists. Enjoy specialty cocktails and small plates while immersing yourself in smooth melodies.",
    date: "March 15, 2026",
    time: "7:00 PM - 10:00 PM",
    image: "/images/live-music.jpg",
    icon: Music,
    category: "Music",
  },
  {
    id: 2,
    title: "Coffee Cupping Session",
    description: "Explore the world of specialty coffee with our expert baristas. Learn to identify flavor notes, understand roasting profiles, and discover your perfect brew.",
    date: "March 18, 2026",
    time: "2:00 PM - 4:00 PM",
    image: "/images/coffee-beans.jpg",
    icon: Coffee,
    category: "Workshop",
  },
  {
    id: 3,
    title: "Poetry Open Mic",
    description: "Express yourself or simply enjoy the creative expressions of others. Our monthly poetry night welcomes writers and listeners alike in our cozy lounge setting.",
    date: "March 22, 2026",
    time: "6:00 PM - 9:00 PM",
    image: "/images/gallery-1.jpg",
    icon: BookOpen,
    category: "Arts",
  },
  {
    id: 4,
    title: "Sunday Brunch Party",
    description: "Our signature brunch experience featuring a special tasting menu, bottomless mimosas, and live acoustic music. The perfect way to spend your Sunday.",
    date: "March 24, 2026",
    time: "10:00 AM - 3:00 PM",
    image: "/images/brunch.jpg",
    icon: Utensils,
    category: "Food",
  },
  {
    id: 5,
    title: "Latte Art Workshop",
    description: "Learn the art of creating beautiful latte art from our skilled baristas. Take home your own custom latte art cup and newfound skills.",
    date: "March 29, 2026",
    time: "11:00 AM - 1:00 PM",
    image: "/images/latte-art.jpg",
    icon: Coffee,
    category: "Workshop",
  },
  {
    id: 6,
    title: "Acoustic Friday",
    description: "Wind down with acoustic performances from talented local musicians. Enjoy our special Friday menu and craft cocktails.",
    date: "March 28, 2026",
    time: "8:00 PM - 11:00 PM",
    image: "/images/live-music.jpg",
    icon: Music,
    category: "Music",
  },
]

const recurringEvents = [
  {
    title: "Live Music Fridays",
    schedule: "Every Friday",
    time: "7PM - 10PM",
    icon: Music,
  },
  {
    title: "Weekend Brunch",
    schedule: "Saturday & Sunday",
    time: "9AM - 3PM",
    icon: Utensils,
  },
  {
    title: "Poetry Wednesdays",
    schedule: "Every Wednesday",
    time: "6PM - 9PM",
    icon: BookOpen,
  },
  {
    title: "Coffee Workshops",
    schedule: "First Sunday",
    time: "2PM - 4PM",
    icon: Coffee,
  },
]

export default function EventsPage() {
  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="/images/live-music.jpg"
            alt="Aurora Cafe events"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal/70" />
        </div>
        <div className="relative z-10 text-center px-4">
          <span className="text-gold text-sm tracking-[0.3em] uppercase">
            Experiences
          </span>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-cream mt-4 mb-6">
            Events
          </h1>
          <p className="text-cream/80 text-lg max-w-2xl mx-auto leading-relaxed">
            More than coffee. Join us for unforgettable experiences.
          </p>
        </div>
      </section>

      {/* Recurring Events */}
      <section className="py-16 bg-charcoal">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {recurringEvents.map((event) => (
              <div
                key={event.title}
                className="p-6 border border-cream/10 rounded-2xl text-center hover:border-gold/30 transition-colors"
              >
                <div className="w-12 h-12 mx-auto rounded-full bg-gold/20 flex items-center justify-center mb-4">
                  <event.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-cream mb-2">
                  {event.title}
                </h3>
                <p className="text-gold text-sm mb-1">{event.schedule}</p>
                <p className="text-cream/60 text-sm">{event.time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-gold text-sm tracking-[0.3em] uppercase">
              Mark Your Calendar
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-coffee mt-4">
              Upcoming Events
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="group bg-warm-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 to-transparent" />
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-gold rounded-full">
                    <event.icon className="w-4 h-4 text-charcoal" />
                    <span className="text-xs font-semibold text-charcoal">
                      {event.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-coffee mb-3 group-hover:text-gold transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-charcoal/60 text-sm leading-relaxed mb-4 line-clamp-2">
                    {event.description}
                  </p>

                  {/* Details */}
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-2 text-sm text-charcoal/70">
                      <Calendar className="w-4 h-4 text-gold" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-charcoal/70">
                      <Clock className="w-4 h-4 text-gold" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-charcoal/70">
                      <MapPin className="w-4 h-4 text-gold" />
                      <span>Aurora Cafe, Downtown</span>
                    </div>
                  </div>

                  <Button
                    asChild
                    className="w-full bg-coffee text-cream hover:bg-coffee/90 rounded-full"
                  >
                    <Link href="/reservation">RSVP Now</Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-charcoal">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-cream mb-6">
            Want to Host Your Own Event?
          </h2>
          <p className="text-cream/70 max-w-2xl mx-auto mb-8 leading-relaxed">
            Our venue is available for private events, corporate gatherings, and
            special celebrations. Contact us to discuss your vision.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-gold text-charcoal hover:bg-gold/90 rounded-full px-8"
          >
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  )
}
