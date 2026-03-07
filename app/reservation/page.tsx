"use client"

import { useState } from "react"
import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Calendar, Clock, Users, Phone, Mail, CheckCircle } from "lucide-react"
import { cn } from "@/lib/utils"

const timeSlots = [
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
  "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM",
  "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM",
]

const guestOptions = ["1", "2", "3", "4", "5", "6", "7", "8+"]

export default function ReservationPage() {
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [selectedGuests, setSelectedGuests] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <main>
        <Navbar />
        <section className="min-h-screen flex items-center justify-center bg-cream pt-20">
          <div className="text-center px-4 max-w-lg">
            <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="font-serif text-4xl font-bold text-coffee mb-4">
              Reservation Confirmed!
            </h1>
            <p className="text-charcoal/70 mb-8 leading-relaxed">
              Thank you for your reservation request. Our team will confirm your
              booking shortly via email or phone. We look forward to welcoming you
              at Aurora Cafe!
            </p>
            <Button
              onClick={() => setIsSubmitted(false)}
              className="bg-coffee text-cream hover:bg-coffee/90 rounded-full px-8"
            >
              Make Another Reservation
            </Button>
          </div>
        </section>
        <Footer />
      </main>
    )
  }

  return (
    <main>
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[350px] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="/images/cafe-interior.jpg"
            alt="Aurora Cafe dining"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal/70" />
        </div>
        <div className="relative z-10 text-center px-4">
          <span className="text-gold text-sm tracking-[0.3em] uppercase">
            Book Your Visit
          </span>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-cream mt-4 mb-6">
            Reservations
          </h1>
        </div>
      </section>

      {/* Reservation Form Section */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
              {/* Form */}
              <div className="lg:col-span-3">
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Date Selection */}
                  <div>
                    <Label className="text-coffee font-semibold mb-3 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gold" />
                      Select Date
                    </Label>
                    <Input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="bg-warm-white border-cream focus:border-gold focus:ring-gold"
                      required
                    />
                  </div>

                  {/* Time Selection */}
                  <div>
                    <Label className="text-coffee font-semibold mb-3 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gold" />
                      Select Time
                    </Label>
                    <div className="grid grid-cols-4 gap-2">
                      {timeSlots.map((time) => (
                        <button
                          type="button"
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={cn(
                            "py-3 px-2 rounded-lg text-sm font-medium transition-all",
                            selectedTime === time
                              ? "bg-coffee text-cream"
                              : "bg-warm-white text-charcoal hover:bg-coffee/10"
                          )}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Guest Selection */}
                  <div>
                    <Label className="text-coffee font-semibold mb-3 flex items-center gap-2">
                      <Users className="w-4 h-4 text-gold" />
                      Number of Guests
                    </Label>
                    <div className="flex flex-wrap gap-2">
                      {guestOptions.map((num) => (
                        <button
                          type="button"
                          key={num}
                          onClick={() => setSelectedGuests(num)}
                          className={cn(
                            "w-12 h-12 rounded-full text-sm font-medium transition-all",
                            selectedGuests === num
                              ? "bg-coffee text-cream"
                              : "bg-warm-white text-charcoal hover:bg-coffee/10"
                          )}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Contact Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="name" className="text-coffee font-semibold mb-3 block">
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        placeholder="Your name"
                        className="bg-warm-white border-cream focus:border-gold focus:ring-gold"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-coffee font-semibold mb-3 flex items-center gap-2">
                        <Phone className="w-4 h-4 text-gold" />
                        Phone
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="(212) 555-1234"
                        className="bg-warm-white border-cream focus:border-gold focus:ring-gold"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-coffee font-semibold mb-3 flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gold" />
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

                  {/* Special Requests */}
                  <div>
                    <Label htmlFor="requests" className="text-coffee font-semibold mb-3 block">
                      Special Requests (Optional)
                    </Label>
                    <Textarea
                      id="requests"
                      placeholder="Any dietary requirements, occasion details, or seating preferences..."
                      className="bg-warm-white border-cream focus:border-gold focus:ring-gold min-h-[120px]"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-coffee text-cream hover:bg-coffee/90 rounded-full py-6 text-base"
                  >
                    Confirm Reservation
                  </Button>
                </form>
              </div>

              {/* Info Sidebar */}
              <div className="lg:col-span-2 space-y-8">
                <div className="bg-warm-white rounded-2xl p-8">
                  <h3 className="font-serif text-xl font-semibold text-coffee mb-4">
                    Reservation Policy
                  </h3>
                  <ul className="space-y-3 text-charcoal/70 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                      Reservations are held for 15 minutes past the booking time
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                      For parties of 8 or more, please call us directly
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                      Cancellations should be made 24 hours in advance
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                      Walk-ins are always welcome based on availability
                    </li>
                  </ul>
                </div>

                <div className="bg-charcoal rounded-2xl p-8">
                  <h3 className="font-serif text-xl font-semibold text-cream mb-4">
                    Opening Hours
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-cream/70">Monday - Friday</span>
                      <span className="text-gold">7:00 AM - 10:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-cream/70">Saturday</span>
                      <span className="text-gold">8:00 AM - 11:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-cream/70">Sunday</span>
                      <span className="text-gold">8:00 AM - 9:00 PM</span>
                    </div>
                  </div>
                </div>

                <div className="bg-warm-white rounded-2xl p-8">
                  <h3 className="font-serif text-xl font-semibold text-coffee mb-4">
                    Contact Us
                  </h3>
                  <div className="space-y-3 text-sm">
                    <p className="flex items-center gap-3 text-charcoal/70">
                      <Phone className="w-4 h-4 text-gold" />
                      <a href="tel:+12125551234" className="hover:text-gold transition-colors">
                        (212) 555-1234
                      </a>
                    </p>
                    <p className="flex items-center gap-3 text-charcoal/70">
                      <Mail className="w-4 h-4 text-gold" />
                      <a href="mailto:reservations@auroracafe.com" className="hover:text-gold transition-colors">
                        reservations@auroracafe.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
