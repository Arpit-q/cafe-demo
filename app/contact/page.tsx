"use client"

import { useState } from "react"
import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react"

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
  }

  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[350px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-cafe.jpg"
            alt="Aurora Cafe contact"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal/70" />
        </div>
        <div className="relative z-10 text-center px-4">
          <span className="text-gold text-sm tracking-[0.3em] uppercase">
            Get in Touch
          </span>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-cream mt-4 mb-6">
            Contact Us
          </h1>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Contact Form */}
              <div>
                <h2 className="font-serif text-3xl font-bold text-coffee mb-6">
                  Send Us a Message
                </h2>
                <p className="text-charcoal/70 mb-8">
                  Have a question or feedback? We&apos;d love to hear from you.
                  Fill out the form below and we&apos;ll get back to you shortly.
                </p>

                {isSubmitted ? (
                  <div className="bg-warm-white rounded-2xl p-8 text-center">
                    <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-4">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-coffee mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-charcoal/70 mb-6">
                      Thank you for reaching out. We&apos;ll respond within 24 hours.
                    </p>
                    <Button
                      onClick={() => setIsSubmitted(false)}
                      variant="outline"
                      className="border-coffee text-coffee hover:bg-coffee hover:text-cream rounded-full"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name" className="text-coffee font-semibold mb-2 block">
                          Name
                        </Label>
                        <Input
                          id="name"
                          placeholder="Your name"
                          className="bg-warm-white border-cream focus:border-gold focus:ring-gold"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-coffee font-semibold mb-2 block">
                          Email
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your@email.com"
                          className="bg-warm-white border-cream focus:border-gold focus:ring-gold"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="subject" className="text-coffee font-semibold mb-2 block">
                        Subject
                      </Label>
                      <Input
                        id="subject"
                        placeholder="How can we help?"
                        className="bg-warm-white border-cream focus:border-gold focus:ring-gold"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-coffee font-semibold mb-2 block">
                        Message
                      </Label>
                      <Textarea
                        id="message"
                        placeholder="Your message..."
                        className="bg-warm-white border-cream focus:border-gold focus:ring-gold min-h-[150px]"
                        required
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-coffee text-cream hover:bg-coffee/90 rounded-full"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </Button>
                  </form>
                )}
              </div>

              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-3xl font-bold text-coffee mb-6">
                    Visit Us
                  </h2>
                  <p className="text-charcoal/70 mb-8">
                    We&apos;re located in the heart of downtown. Stop by for a cup of
                    coffee or join us for a meal.
                  </p>
                </div>

                {/* Contact Cards */}
                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-6 bg-warm-white rounded-xl">
                    <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-coffee mb-1">Address</h3>
                      <p className="text-charcoal/70">
                        123 Artisan Street<br />
                        Downtown District<br />
                        New York, NY 10001
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-6 bg-warm-white rounded-xl">
                    <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-coffee mb-1">Phone</h3>
                      <a
                        href="tel:+12125551234"
                        className="text-charcoal/70 hover:text-gold transition-colors"
                      >
                        (212) 555-1234
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-6 bg-warm-white rounded-xl">
                    <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-coffee mb-1">Email</h3>
                      <a
                        href="mailto:hello@auroracafe.com"
                        className="text-charcoal/70 hover:text-gold transition-colors"
                      >
                        hello@auroracafe.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-6 bg-warm-white rounded-xl">
                    <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-coffee mb-1">Hours</h3>
                      <div className="text-charcoal/70 space-y-1">
                        <p>Monday - Friday: 7am - 10pm</p>
                        <p>Saturday: 8am - 11pm</p>
                        <p>Sunday: 8am - 9pm</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] bg-charcoal/10 relative">
        <div className="absolute inset-0 flex items-center justify-center bg-cream">
          <div className="text-center px-4">
            <MapPin className="w-12 h-12 text-gold mx-auto mb-4" />
            <h3 className="font-serif text-2xl font-bold text-coffee mb-2">
              Find Us Here
            </h3>
            <p className="text-charcoal/70 mb-6">
              123 Artisan Street, Downtown District, New York
            </p>
            <Button
              asChild
              className="bg-coffee text-cream hover:bg-coffee/90 rounded-full"
            >
              <a
                href="https://maps.google.com/?q=123+Artisan+Street+New+York"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
