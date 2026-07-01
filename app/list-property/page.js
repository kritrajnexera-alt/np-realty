"use client"

import { useState } from "react"
import ScrollAnimation from "@/components/ScrollAnimation"

export default function ListPropertyPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    ownerName: "", phone: "", email: "", propertyType: "",
    location: "", budget: "", area: "", description: "",
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }))

  return (
    <>
      <section className="bg-navy py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-4">
              List Your <span className="text-gold">Property</span>
            </h1>
            <p className="text-white/60 text-lg max-w-2xl">
              Apni property bechna chahte hain? Humein batayein — hum aapki property sahi buyers tak pahunchayenge.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation>
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100">
              {submitted ? (
                <div className="text-center py-8">
                  <svg className="w-16 h-16 text-green mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-lg font-serif font-bold text-navy mb-2">Thank You!</p>
                  <p className="text-charcoal/60 text-sm">
                    Aapki property details submit ho gayi hain. NP Realty team aapko jald se jald contact karegi property listing ke liye.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="text-xl font-serif font-bold text-navy mb-2">Property Details</h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-charcoal/70 mb-1">Owner Name *</label>
                      <input
                        type="text"
                        required
                        value={form.ownerName}
                        onChange={(e) => update("ownerName", e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal/70 mb-1">Phone *</label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                        placeholder="Your phone number"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal/70 mb-1">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal/70 mb-1">Property Type *</label>
                    <select
                      required
                      value={form.propertyType}
                      onChange={(e) => update("propertyType", e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold bg-white"
                    >
                      <option value="">Select type</option>
                      <option value="Residential">Residential (Flat/House)</option>
                      <option value="Commercial">Commercial & Retail</option>
                      <option value="Industrial">Industrial</option>
                      <option value="Land">Land & Agricultural</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-charcoal/70 mb-1">Location *</label>
                      <input
                        type="text"
                        required
                        value={form.location}
                        onChange={(e) => update("location", e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                        placeholder="e.g. Zadeshwar, Bharuch"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal/70 mb-1">Expected Budget *</label>
                      <input
                        type="text"
                        required
                        value={form.budget}
                        onChange={(e) => update("budget", e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                        placeholder="e.g. ₹50 Lakhs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal/70 mb-1">Area (sq.ft/sq.yds/acres)</label>
                    <input
                      type="text"
                      value={form.area}
                      onChange={(e) => update("area", e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                      placeholder="e.g. 1500 sq.ft"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal/70 mb-1">Description</label>
                    <textarea
                      rows={4}
                      value={form.description}
                      onChange={(e) => update("description", e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold resize-none"
                      placeholder="Tell us about your property — bedrooms, floors, features, condition, etc."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-navy hover:bg-navy/90 text-white py-3.5 rounded-xl font-medium transition-all text-sm"
                  >
                    Submit Property
                  </button>

                  <p className="text-xs text-charcoal/50 text-center">
                    NP Realty team aapki property details verify karke aapse contact karegi. We respect your privacy.
                  </p>
                </form>
              )}
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </>
  )
}
