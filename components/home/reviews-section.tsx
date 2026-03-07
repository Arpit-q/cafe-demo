import { Star, Quote } from "lucide-react"

const reviews = [
  {
    name: "Sarah Mitchell",
    role: "Food Blogger",
    rating: 5,
    text: "Aurora Cafe has become my second home. The attention to detail in every dish is remarkable, and the atmosphere is simply magical. The truffle pasta is a must-try!",
  },
  {
    name: "David Chen",
    role: "Coffee Enthusiast",
    rating: 5,
    text: "Finally, a cafe that takes coffee as seriously as I do. Their single-origin espresso is the best I've had in the city. The baristas really know their craft.",
  },
  {
    name: "Emma Rodriguez",
    role: "Local Artist",
    rating: 5,
    text: "I come here for inspiration. The aesthetic, the music, the people - everything about Aurora fuels my creativity. Plus, their cold brew keeps me going!",
  },
]

export function ReviewsSection() {
  return (
    <section className="py-24 bg-charcoal">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-gold text-sm tracking-[0.3em] uppercase">
            Testimonials
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mt-4 mb-6">
            What People Say
          </h2>
          <p className="text-cream/70 max-w-2xl mx-auto text-lg leading-relaxed">
            Don&apos;t just take our word for it. Here&apos;s what our guests have to
            say about their Aurora experience.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="group p-8 bg-charcoal border border-cream/10 rounded-2xl hover:border-gold/30 transition-all duration-500"
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-gold/30 mb-6" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-gold fill-gold"
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-cream/80 leading-relaxed mb-6 italic">
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Reviewer Info */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                  <span className="font-serif text-gold font-semibold">
                    {review.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-cream">{review.name}</p>
                  <p className="text-sm text-cream/60">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
