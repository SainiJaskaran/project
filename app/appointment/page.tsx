"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CheckCircle2 } from "lucide-react"

const services = [
  { id: "life-path", name: "Life Path Reading", price: "$99", duration: "60 min" },
  { id: "name-correction", name: "Name Correction", price: "$75", duration: "45 min" },
  { id: "compatibility", name: "Compatibility Analysis", price: "$129", duration: "90 min" },
  { id: "business", name: "Business Numerology", price: "$149", duration: "75 min" },
  { id: "monthly-forecast", name: "Monthly Forecast", price: "$49", duration: "30 min" },
]

const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"]

const upcomingDates = Array.from({ length: 14 }, (_, i) => {
  const date = new Date()
  date.setDate(date.getDate() + i + 1)
  return date
}).filter((date) => date.getDay() !== 0 && date.getDay() !== 6) // Exclude weekends

export default function AppointmentPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    birthDate: "",
    service: "life-path",
    date: "",
    time: "",
    notes: "",
  })

  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Store in localStorage as per requirements
    const bookings = JSON.parse(localStorage.getItem("numerology_bookings") || "[]")
    bookings.push({
      ...formData,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    })
    localStorage.setItem("numerology_bookings", JSON.stringify(bookings))
    setSubmitted(true)

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        birthDate: "",
        service: "life-path",
        date: "",
        time: "",
        notes: "",
      })
      setSubmitted(false)
    }, 3000)
  }

  const selectedService = services.find((s) => s.id === formData.service)

  return (
    <>
      <Navbar />
      <main className="pt-20 pb-20">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-b from-secondary/30 to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-heading text-5xl md:text-6xl mb-6 text-foreground">Book Your Consultation</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Schedule your personalized numerology session and take the first step toward clarity and spiritual
              alignment.
            </p>
          </div>
        </section>

        {/* Booking Form */}
        <section className="py-20 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {submitted ? (
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-xl p-12 text-center">
                <CheckCircle2 size={64} className="text-accent mx-auto mb-6" />
                <h2 className="font-heading text-3xl font-bold text-foreground mb-3">Booking Confirmed!</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Thank you for scheduling your consultation. We&apos;ll send you a confirmation email shortly with all
                  the details.
                </p>
                <Link href="/">
                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full">
                    Return Home
                  </Button>
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Personal Information */}
                <div>
                  <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Personal Information</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Full Name *</label>
                      <Input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        required
                        className="rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Email *</label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your@email.com"
                        required
                        className="rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Phone Number *</label>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="(555) 123-4567"
                        required
                        className="rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">Birth Date *</label>
                      <Input
                        type="date"
                        name="birthDate"
                        value={formData.birthDate}
                        onChange={handleInputChange}
                        required
                        className="rounded-lg"
                      />
                    </div>
                  </div>
                </div>

                {/* Service & Schedule */}
                <div>
                  <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Service & Schedule</h2>
                  <div className="space-y-6">
                    {/* Service Selection */}
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-3">Select Service *</label>
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {services.map((service) => (
                          <label
                            key={service.id}
                            className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                              formData.service === service.id
                                ? "border-accent bg-accent/10"
                                : "border-border hover:border-primary"
                            }`}
                          >
                            <input
                              type="radio"
                              name="service"
                              value={service.id}
                              checked={formData.service === service.id}
                              onChange={handleInputChange}
                              className="sr-only"
                            />
                            <p className="font-semibold text-foreground">{service.name}</p>
                            <p className="text-sm text-accent font-bold">{service.price}</p>
                            <p className="text-xs text-muted-foreground">{service.duration}</p>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Date Selection */}
                    <div>
                      <label htmlFor="date" className="block text-sm font-semibold text-foreground mb-3">
                        Select Date *
                      </label>
                      <select
                        name="date"
                        id="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      >
                        <option value="">Choose a date...</option>
                        {upcomingDates.map((date) => (
                          <option key={date.toISOString()} value={date.toISOString().split("T")[0]}>
                            {date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Time Selection */}
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-3">Select Time *</label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {timeSlots.map((time) => (
                          <label
                            key={time}
                            className={`border-2 rounded-lg p-3 text-center cursor-pointer transition-all ${
                              formData.time === time
                                ? "border-accent bg-accent/10"
                                : "border-border hover:border-primary"
                            }`}
                          >
                            <input
                              type="radio"
                              name="time"
                              value={time}
                              checked={formData.time === time}
                              onChange={handleInputChange}
                              className="sr-only"
                            />
                            <p className="text-sm font-semibold text-foreground">{time}</p>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Additional Notes */}
                <div>
                  <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Additional Information</h2>
                  <div>
                    <label htmlFor="notes" className="block text-sm font-semibold text-foreground mb-2">
                      Special Questions or Notes (Optional)
                    </label>
                    <textarea
                      name="notes"
                      id="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder="Share any specific areas you'd like to focus on during your consultation..."
                      rows={4}
                      className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                    />
                  </div>
                </div>

                {/* Summary and Submit */}
                <div className="bg-secondary/10 border border-border rounded-lg p-6 mb-8">
                  <h3 className="font-semibold text-foreground mb-4">Booking Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Service:</span>
                      <span className="font-semibold text-foreground">{selectedService?.name || "Not selected"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Price:</span>
                      <span className="font-semibold text-accent">{selectedService?.price || "-"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Date:</span>
                      <span className="font-semibold text-foreground">{formData.date || "Not selected"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Time:</span>
                      <span className="font-semibold text-foreground">{formData.time || "Not selected"}</span>
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={
                    !formData.fullName ||
                    !formData.email ||
                    !formData.phone ||
                    !formData.birthDate ||
                    !formData.date ||
                    !formData.time
                  }
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground rounded-full py-6 text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Complete Booking
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                  We respect your privacy. Your information will only be used to confirm and manage your consultation.
                </p>
              </form>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
