import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Calendar, Clock, ArrowRight } from "lucide-react"

export const metadata = {
  title: "Blog | Aurora Cafe",
  description: "Explore coffee culture, recipes, and cafe lifestyle tips from Aurora Cafe.",
}

const featuredPost = {
  id: 1,
  title: "The Art of the Perfect Pour: Mastering Latte Art",
  excerpt: "Discover the techniques behind creating stunning latte art, from basic hearts to intricate rosettas. Our head barista shares her secrets to achieving café-quality designs at home.",
  image: "/images/latte-art.jpg",
  author: "Sarah Chen",
  date: "March 1, 2026",
  readTime: "8 min read",
  category: "Coffee Culture",
}

const blogPosts = [
  {
    id: 2,
    title: "Farm to Cup: Our Coffee Sourcing Journey",
    excerpt: "Follow our team as we visit coffee farms in Colombia and learn about sustainable farming practices.",
    image: "/images/coffee-beans.jpg",
    author: "Marco Anderson",
    date: "February 25, 2026",
    readTime: "6 min read",
    category: "Behind the Scenes",
  },
  {
    id: 3,
    title: "5 Brunch Recipes to Try at Home",
    excerpt: "Recreate our most popular brunch dishes in your own kitchen with these chef-approved recipes.",
    image: "/images/brunch.jpg",
    author: "Chef Marco",
    date: "February 20, 2026",
    readTime: "10 min read",
    category: "Recipes",
  },
  {
    id: 4,
    title: "The Rise of Specialty Coffee in Urban Spaces",
    excerpt: "How the third wave coffee movement is transforming city neighborhoods and community spaces.",
    image: "/images/cafe-interior.jpg",
    author: "David Williams",
    date: "February 15, 2026",
    readTime: "5 min read",
    category: "Coffee Culture",
  },
  {
    id: 5,
    title: "Seasonal Ingredients: Spring Menu Preview",
    excerpt: "A sneak peek at our upcoming spring menu featuring fresh, locally-sourced ingredients.",
    image: "/images/pasta.jpg",
    author: "Chef Marco",
    date: "February 10, 2026",
    readTime: "4 min read",
    category: "Food",
  },
  {
    id: 6,
    title: "Cold Brew vs. Iced Coffee: What's the Difference?",
    excerpt: "Understanding the key differences between these popular cold coffee beverages.",
    image: "/images/cold-brew.jpg",
    author: "Sarah Chen",
    date: "February 5, 2026",
    readTime: "3 min read",
    category: "Coffee 101",
  },
  {
    id: 7,
    title: "Creating the Perfect Cafe Playlist",
    excerpt: "How we curate our in-house music to create the ideal atmosphere for every moment.",
    image: "/images/live-music.jpg",
    author: "David Williams",
    date: "January 30, 2026",
    readTime: "4 min read",
    category: "Cafe Life",
  },
]

const categories = ["All", "Coffee Culture", "Recipes", "Behind the Scenes", "Food", "Coffee 101", "Cafe Life"]

export default function BlogPage() {
  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[350px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="/images/gallery-2.jpg"
            alt="Aurora Cafe blog"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal/70" />
        </div>
        <div className="relative z-10 text-center px-4">
          <span className="text-gold text-sm tracking-[0.3em] uppercase">
            Stories & Insights
          </span>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-cream mt-4 mb-6">
            Blog
          </h1>
          <p className="text-cream/80 text-lg max-w-2xl mx-auto leading-relaxed">
            Explore coffee culture, recipes, and cafe lifestyle
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-cream border-b border-coffee/10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                className="px-5 py-2 rounded-full text-sm font-medium transition-all bg-warm-white text-charcoal hover:bg-coffee hover:text-cream"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <Link href={`/blog/${featuredPost.id}`} className="group block">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-warm-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow">
              <div className="relative h-80 lg:h-auto overflow-hidden">
                <Image
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-6 left-6 px-4 py-2 bg-gold rounded-full">
                  <span className="text-sm font-semibold text-charcoal">
                    Featured
                  </span>
                </div>
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <span className="text-gold text-sm font-medium mb-3">
                  {featuredPost.category}
                </span>
                <h2 className="font-serif text-3xl lg:text-4xl font-bold text-coffee mb-4 group-hover:text-gold transition-colors">
                  {featuredPost.title}
                </h2>
                <p className="text-charcoal/70 leading-relaxed mb-6">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center gap-6 text-sm text-charcoal/60">
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {featuredPost.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {featuredPost.readTime}
                  </span>
                </div>
                <div className="mt-6 flex items-center gap-2 text-coffee font-medium group-hover:text-gold transition-colors">
                  Read Article
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 bg-warm-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.id}`}
                className="group bg-cream rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-gold/90 rounded-full">
                    <span className="text-xs font-medium text-charcoal">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-coffee mb-3 group-hover:text-gold transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-charcoal/60 text-sm leading-relaxed mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-charcoal/50">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-charcoal">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-cream mb-4">
            Stay in the Loop
          </h2>
          <p className="text-cream/70 max-w-xl mx-auto mb-8">
            Subscribe to our newsletter for the latest recipes, coffee tips, and
            exclusive offers.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-6 py-3 rounded-full bg-cream/10 border border-cream/20 text-cream placeholder:text-cream/50 focus:outline-none focus:border-gold"
            />
            <button
              type="submit"
              className="px-8 py-3 rounded-full bg-gold text-charcoal font-medium hover:bg-gold/90 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  )
}
