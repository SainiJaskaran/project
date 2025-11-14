"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Scene3D } from "@/components/scene-3d"
import { Sparkles } from "lucide-react"

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* 3D Hero Section */}
        <section className="min-h-screen bg-background flex items-center relative overflow-hidden pt-10 md:pt-0">
          <div className="absolute inset-0 w-full h-full">
            <Scene3D />
          </div>

          {/* Content overlay */}
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 relative z-10">
            <div className="max-w-2xl">
              <div
                className={`space-y-6 transition-all duration-1000 ${
                  isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
              >
                <div className="inline-block">
                  <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 backdrop-blur-sm rounded-full text-primary text-sm font-semibold border border-primary/20">
                    <Sparkles size={16} />
                    Welcome to Numerology
                  </div>
                </div>

                <h1 className="text-5xl md:text-7xl font-heading font-bold text-foreground leading-tight">
                  Discover the Power of Numbers
                </h1>

                <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                  Unlock the hidden messages within your numbers and discover the path to personal growth, spiritual
                  alignment, and life purpose.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Link href="/appointment">
                    <Button className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-8 py-6 text-base">
                      Book Consultation Now
                    </Button>
                  </Link>
                  <Link href="/services">
                    <Button
                      variant="outline"
                      className="w-full sm:w-auto rounded-full px-8 py-6 text-base bg-transparent backdrop-blur-sm border-primary/30 hover:bg-primary/10"
                    >
                      Explore Services
                    </Button>
                  </Link>
                </div>

                {/* Social Proof */}
                <div className="flex items-center gap-8 pt-8 border-t border-primary/20">
                  <div>
                    <p className="text-2xl font-bold text-primary">500+</p>
                    <p className="text-sm text-muted-foreground">Happy Clients</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">15+</p>
                    <p className="text-sm text-muted-foreground">Years Experience</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Numerology Section */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-heading text-4xl md:text-5xl mb-6 text-foreground">What is Numerology?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Numerology is an ancient science that reveals the mystical significance of numbers and their profound
                influence on human lives and destinies.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-primary">1</span>
                </div>
                <h3 className="font-heading text-xl font-bold text-foreground mb-3">Life Path Numbers</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Your life path number reveals your personality, talents, and the lessons you&apos;re meant to learn in
                  this lifetime.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-accent">3</span>
                </div>
                <h3 className="font-heading text-xl font-bold text-foreground mb-3">Personal Insights</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Discover deep personal insights about your strengths, challenges, and potential that numbers uniquely
                  reveal.
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-primary">7</span>
                </div>
                <h3 className="font-heading text-xl font-bold text-foreground mb-3">Spiritual Alignment</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Align with your spiritual purpose and unlock the cosmic guidance meant specifically for your journey.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 bg-secondary/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-4xl md:text-5xl text-center mb-16 text-foreground">How It Works</h2>

            <div className="space-y-8">
              {[
                {
                  step: "01",
                  title: "Share Your Information",
                  description:
                    "Provide your birth date, name, and any specific questions or areas of life you&apos;d like guidance on.",
                },
                {
                  step: "02",
                  title: "Personal Numerology Reading",
                  description:
                    "I calculate your personal numbers and analyze their meanings to provide deep spiritual and practical insights.",
                },
                {
                  step: "03",
                  title: "One-on-One Consultation",
                  description:
                    "During our consultation, we discuss your reading in detail and explore how this wisdom applies to your life.",
                },
                {
                  step: "04",
                  title: "Actionable Guidance",
                  description:
                    "Receive personalized recommendations and tools to help you navigate your path with clarity and confidence.",
                },
              ].map((item, index) => (
                <div key={index} className="flex gap-6 md:gap-12 items-start">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-accent text-accent-foreground text-xl font-bold">
                      {item.step}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading text-2xl font-bold text-foreground mb-2">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading text-4xl md:text-5xl mb-6 text-foreground">Ready to Discover Your Numbers?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Schedule your consultation today and begin your journey toward clarity, purpose, and spiritual alignment.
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
