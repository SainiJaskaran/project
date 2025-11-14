"use client"

import { useState } from "react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"

const services = [
  {
    id: 1,
    title: "Life Path Reading",
    price: "$99",
    duration: "60 minutes",
    description:
      "Discover your life path number and what it reveals about your purpose, talents, and the spiritual lessons you're meant to learn.",
    features: [
      "Complete life path calculation",
      "Personality traits analysis",
      "Career and relationship insights",
      "Personal growth recommendations",
    ],
  },
  {
    id: 2,
    title: "Name Correction",
    price: "$75",
    duration: "45 minutes",
    description:
      "Explore how your name influences your destiny and receive guidance on name changes if needed for optimal spiritual alignment.",
    features: [
      "Complete name analysis",
      "Destiny number calculation",
      "Expression number insights",
      "Alternative name suggestions",
    ],
  },
  {
    id: 3,
    title: "Compatibility Analysis",
    price: "$129",
    duration: "90 minutes",
    description:
      "Understand the numerological compatibility between you and your partner or potential partner for deeper relationship insights.",
    features: [
      "Dual life path analysis",
      "Compatibility score",
      "Relationship dynamics",
      "Growth opportunities together",
    ],
  },
  {
    id: 4,
    title: "Business Numerology",
    price: "$149",
    duration: "75 minutes",
    description:
      "Get numerological guidance for your business, including auspicious launch dates and business name optimization.",
    features: [
      "Business name analysis",
      "Launch date recommendations",
      "Success numerology",
      "Strategic planning insights",
    ],
  },
  {
    id: 5,
    title: "Monthly Forecast",
    price: "$49",
    duration: "30 minutes",
    description:
      "Receive personalized monthly predictions based on your numerological cycles and the month's universal energy.",
    features: ["Monthly cycle analysis", "Personal forecast", "Challenge areas", "Opportunity indicators"],
  },
  {
    id: 6,
    title: "Custom Package",
    price: "Custom",
    duration: "Flexible",
    description: "Design a personalized consultation package tailored to your specific needs and goals.",
    features: ["Customized services", "Multiple consultations", "Extended sessions", "Ongoing support options"],
  },
]

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Entrepreneur",
    text: "The numerology reading completely transformed my understanding of myself and my career path. The guidance was incredibly accurate and helpful.",
    rating: 5,
  },
  {
    name: "James Chen",
    role: "Life Coach",
    text: "I recommend my clients to get a reading. The depth and clarity provided by this numerologist is unmatched. Truly transformative.",
    rating: 5,
  },
  {
    name: "Maria Rodriguez",
    role: "Artist",
    text: "Finally understanding my life path number helped me align with my purpose. The consultation was enlightening and empowering.",
    rating: 5,
  },
  {
    name: "David Thompson",
    role: "Corporate Professional",
    text: "I was skeptical at first, but the insights were surprisingly profound and relevant to my current life situation. Highly recommend!",
    rating: 5,
  },
  {
    name: "Emma Watson",
    role: "Wellness Coach",
    text: "The compatibility analysis my partner and I received was eye-opening. It brought us closer and helped us understand each other better.",
    rating: 5,
  },
  {
    name: "Alex Kumar",
    role: "Digital Marketer",
    text: "The business numerology consultation gave me clarity on the right timing for my ventures. Invaluable guidance!",
    rating: 5,
  },
]

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<number | null>(null)

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-b from-secondary/30 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-heading text-5xl md:text-6xl mb-6 text-foreground">Our Services</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose the perfect consultation to gain clarity, direction, and spiritual alignment in your life.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <div
                  key={service.id}
                  className={`border rounded-xl p-8 transition-all duration-300 cursor-pointer ${
                    selectedService === service.id
                      ? "bg-card border-primary shadow-lg"
                      : "bg-card border-border hover:border-primary"
                  }`}
                  onClick={() => setSelectedService(selectedService === service.id ? null : service.id)}
                >
                  <h3 className="font-heading text-2xl font-bold text-foreground mb-2">{service.title}</h3>
                  <p className="text-accent font-bold text-xl mb-1">{service.price}</p>
                  <p className="text-muted-foreground text-sm mb-4">{service.duration}</p>
                  <p className="text-foreground mb-6 leading-relaxed">{service.description}</p>

                  {/* Features - Show/Hide based on selection */}
                  {selectedService === service.id && (
                    <div className="mb-6 pb-6 border-t border-border pt-6">
                      <h4 className="font-semibold text-foreground mb-3">What&apos;s Included:</h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                            <span className="text-accent mt-1">✓</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <Link href="/appointment">
                    <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground rounded-full">
                      Book Now
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-secondary/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-heading text-4xl md:text-5xl mb-6 text-foreground">What Our Clients Say</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Discover how numerology has transformed the lives of hundreds of clients just like you.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow"
                >
                  {/* Star Rating */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} size={16} className="fill-accent text-accent" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-foreground mb-6 leading-relaxed italic">&quot;{testimonial.text}&quot;</p>

                  {/* Author */}
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading text-4xl md:text-5xl mb-6 text-foreground">Ready to Begin Your Journey?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Choose the service that resonates with you and book your consultation today.
            </p>
            <Link href="/appointment">
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-10 py-6 text-base">
                Book Your Consultation
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
