"use client"

import { useState } from "react"
import ScrollAnimation from "@/components/ScrollAnimation"
import { DISPLAY_PHONE, EMAIL, ADDRESS, waLink } from "@/lib/utils"

const propertyTypes = [
  "Residential",
  "Commercial & Retail",
  "Industrial",
  "Land & Agricultural",
  "Other",
]

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", requirementType: "", message: "" })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <section className="bg-navy py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-4">
              Contact <span className="text-gold">Us</span>
            </h1>
            <p className="text-white/60 text-lg max-w-2xl">
              Sawaal ho, salah chahiye, ya property dekhni hai — humein batao. NP Realty hai aapke liye.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ScrollAnimation>
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100">
                <h2 className="text-xl font-serif font-bold text-navy mb-6">Send Us a Message</h2>
                {submitted ? (
                  <div className="text-center py-8">
                    <svg className="w-16 h-16 text-green mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-lg font-serif font-bold text-navy mb-2">Thank You!</p>
                    <p className="text-charcoal/60 text-sm">Hum aapki query jald se jald process karenge. NP Realty team aapse contact karegi.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-charcoal/70 mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                        placeholder="e.g. Rajesh Patel"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal/70 mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                        placeholder="e.g. 9876543210"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal/70 mb-1">Requirement Type *</label>
                      <select
                        required
                        value={form.requirementType}
                        onChange={(e) => setForm({ ...form, requirementType: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold bg-white"
                      >
                        <option value="">Select requirement type</option>
                        {propertyTypes.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-charcoal/70 mb-1">Message</label>
                      <textarea
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold resize-none"
                        placeholder="Tell us about your property requirements..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-navy hover:bg-navy/90 text-white py-3.5 rounded-xl font-medium transition-all text-sm"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </ScrollAnimation>

            <ScrollAnimation>
              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100">
                  <h2 className="text-xl font-serif font-bold text-navy mb-6">Get in Touch</h2>
                  <div className="space-y-4">
                    <a href={`tel:${DISPLAY_PHONE}`} className="flex items-start gap-3 group">
                      <div className="w-10 h-10 rounded-xl bg-navy/5 text-navy flex items-center justify-center shrink-0 group-hover:bg-navy group-hover:text-gold transition-all">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm text-charcoal/50">Call Us</p>
                        <p className="font-medium text-navy">{DISPLAY_PHONE}</p>
                      </div>
                    </a>
                    <a href={`mailto:${EMAIL}`} className="flex items-start gap-3 group">
                      <div className="w-10 h-10 rounded-xl bg-navy/5 text-navy flex items-center justify-center shrink-0 group-hover:bg-navy group-hover:text-gold transition-all">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm text-charcoal/50">Email</p>
                        <p className="font-medium text-navy">{EMAIL}</p>
                      </div>
                    </a>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-navy/5 text-navy flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm text-charcoal/50">Address</p>
                        <p className="font-medium text-navy">{ADDRESS}</p>
                      </div>
                    </div>
                    <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 group">
                      <div className="w-10 h-10 rounded-xl bg-green/10 text-green flex items-center justify-center shrink-0 group-hover:bg-green group-hover:text-white transition-all">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm text-charcoal/50">WhatsApp</p>
                        <p className="font-medium text-green">Chat Now</p>
                      </div>
                    </a>
                  </div>
                </div>

                <div className="aspect-[16/9] bg-gray-100 rounded-2xl overflow-hidden shadow-lg border border-gray-100">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3691.5!2d72.9!3d21.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDQyJzAwLjAiTiA3MsKwNTQnMDAuMCJF!5e0!3m2!1sen!2sin!4v1"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    title="NP Realty Location Map"
                  />
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>
    </>
  )
}
