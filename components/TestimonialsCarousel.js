"use client"

import { useState } from "react"
import ScrollAnimation from "./ScrollAnimation"
import testimonials from "@/data/testimonials"

export default function TestimonialsCarousel() {
  const [active, setActive] = useState(0)

  const prev = () => setActive((a) => (a === 0 ? testimonials.length - 1 : a - 1))
  const next = () => setActive((a) => (a === testimonials.length - 1 ? 0 : a + 1))

  const t = testimonials[active]

  return (
    <section className="py-16 sm:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation>
          <div className="text-center mb-12">
            <span className="text-gold text-sm font-medium tracking-widest uppercase">Testimonials</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-navy mt-2">
              Hamare Khush Grahak
            </h2>
            <p className="text-charcoal/60 mt-3 max-w-xl mx-auto">
              4.7★ rating ke saath — suniye hamare clients ki kya kehna hai
            </p>
          </div>
        </ScrollAnimation>

        <ScrollAnimation>
          <div className="max-w-2xl mx-auto">
            <div className="bg-cream rounded-2xl p-6 sm:p-10 relative">
              <svg className="w-10 h-10 text-gold/20 absolute top-4 left-4 sm:top-6 sm:left-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10c0 2.209-1.791 4-4 4h-4c-2.209 0-4-1.791-4-4zm-14 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10c0 2.209-1.791 4-4 4h-4c-2.209 0-4-1.791-4-4z" />
              </svg>
              <div className="relative z-10">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className={`w-5 h-5 ${i < t.rating ? "text-gold" : "text-gray-300"}`} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-base sm:text-lg text-charcoal leading-relaxed mb-6 italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-navy text-gold flex items-center justify-center font-bold text-lg font-serif">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-navy">{t.name}</p>
                    <p className="text-xs text-charcoal/50">{t.location}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 mt-6">
              <button onClick={prev} className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-navy hover:text-white hover:border-navy transition-colors" aria-label="Previous">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
              </button>
              <div className="flex items-center gap-1.5">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`w-2 h-2 rounded-full transition-all ${i === active ? "bg-navy w-6" : "bg-gray-300"}`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <button onClick={next} className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-navy hover:text-white hover:border-navy transition-colors" aria-label="Next">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  )
}
