"use client"

import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Award, Users, Heart, Sparkles } from "lucide-react"

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-b from-secondary/30 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="font-heading text-5xl md:text-6xl mb-6 text-foreground">About Your Numerologist</h1>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  With over 15 years of experience in numerology and spiritual guidance, I&apos;ve helped hundreds of
                  clients discover their life purpose and unlock their true potential through the ancient science of
                  numbers.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  My mission is to provide authentic, insightful, and transformative numerology consultations that
                  empower you to make informed decisions and live in alignment with your spiritual path.
                </p>
              </div>
              <div className="h-96 md:h-full rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <img
                  src="/placeholder.svg?key=about01"
                  alt="Numerologist"
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="py-20 bg-secondary/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-4xl md:text-5xl text-center mb-12 text-foreground">My Philosophy</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <h3 className="font-heading text-2xl font-bold text-foreground">Numbers Don&apos;t Lie</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Numbers are the universal language of the cosmos. Every digit carries a unique vibration and meaning.
                  By understanding your personal numbers, you gain insight into your true nature, purpose, and
                  potential.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="font-heading text-2xl font-bold text-foreground">Empower Your Choices</h3>
                <p className="text-muted-foreground leading-relaxed">
                  I believe in empowering clients with knowledge and clarity. A numerology reading isn&apos;t about
                  predicting the future—it&apos;s about understanding yourself better so you can make conscious, aligned
                  choices.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="font-heading text-2xl font-bold text-foreground">Spiritual Growth</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Each consultation is an opportunity for spiritual growth and self-discovery. I&apos;m here to guide
                  you toward greater self-awareness, authenticity, and alignment with your life purpose.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="font-heading text-2xl font-bold text-foreground">Holistic Approach</h3>
                <p className="text-muted-foreground leading-relaxed">
                  I consider your complete picture—personal, professional, and spiritual dimensions. This holistic
                  approach ensures that your numerology reading addresses all aspects of your life.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Credentials & Highlights */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-4xl md:text-5xl text-center mb-16 text-foreground">
              Experience & Expertise
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-card border border-border rounded-lg p-8 text-center">
                <Award size={32} className="text-accent mx-auto mb-4" />
                <h3 className="font-heading text-2xl font-bold text-primary mb-2">15+</h3>
                <p className="text-muted-foreground">Years of Practice</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-8 text-center">
                <Users size={32} className="text-accent mx-auto mb-4" />
                <h3 className="font-heading text-2xl font-bold text-primary mb-2">500+</h3>
                <p className="text-muted-foreground">Satisfied Clients</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-8 text-center">
                <Heart size={32} className="text-accent mx-auto mb-4" />
                <h3 className="font-heading text-2xl font-bold text-primary mb-2">98%</h3>
                <p className="text-muted-foreground">Client Satisfaction</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-8 text-center">
                <Sparkles size={32} className="text-accent mx-auto mb-4" />
                <h3 className="font-heading text-2xl font-bold text-primary mb-2">Certified</h3>
                <p className="text-muted-foreground">Master Numerologist</p>
              </div>
            </div>
          </div>
        </section>

        {/* Journey Section */}
        <section className="py-20 bg-secondary/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-4xl md:text-5xl text-center mb-12 text-foreground">My Journey</h2>
            <div className="space-y-8">
              <div className="relative pl-8 pb-8 border-l-2 border-primary">
                <div className="absolute w-4 h-4 bg-accent rounded-full -left-3 top-1 mt-1"></div>
                <h3 className="font-heading text-xl font-bold text-foreground mb-2">Early Fascination</h3>
                <p className="text-muted-foreground leading-relaxed">
                  From childhood, I was drawn to the mysterious ways numbers appeared in nature and human affairs. This
                  curiosity led me to study numerology formally.
                </p>
              </div>
              <div className="relative pl-8 pb-8 border-l-2 border-primary">
                <div className="absolute w-4 h-4 bg-accent rounded-full -left-3 top-1 mt-1"></div>
                <h3 className="font-heading text-xl font-bold text-foreground mb-2">Professional Training</h3>
                <p className="text-muted-foreground leading-relaxed">
                  I studied under master numerologists and spiritual teachers, earning my certification and deepening my
                  understanding of this ancient practice.
                </p>
              </div>
              <div className="relative pl-8 pb-8 border-l-2 border-primary">
                <div className="absolute w-4 h-4 bg-accent rounded-full -left-3 top-1 mt-1"></div>
                <h3 className="font-heading text-xl font-bold text-foreground mb-2">Helping Others</h3>
                <p className="text-muted-foreground leading-relaxed">
                  For over 15 years, I&apos;ve dedicated myself to helping clients find clarity, purpose, and spiritual
                  alignment through personalized numerology consultations.
                </p>
              </div>
              <div className="relative pl-8 border-l-2 border-primary">
                <div className="absolute w-4 h-4 bg-accent rounded-full -left-3 top-1 mt-1"></div>
                <h3 className="font-heading text-xl font-bold text-foreground mb-2">Continued Growth</h3>
                <p className="text-muted-foreground leading-relaxed">
                  I continue to study and evolve my practice, integrating new insights and methods while honoring the
                  timeless wisdom of numerology.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading text-4xl md:text-5xl mb-6 text-foreground">Ready to Begin Your Journey?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let&apos;s explore your numbers together and uncover the guidance waiting for you.
            </p>
            <Link href="/appointment">
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-10 py-6 text-base">
                Schedule a Consultation
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
