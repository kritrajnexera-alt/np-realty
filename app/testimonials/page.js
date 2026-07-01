import ScrollAnimation from "@/components/ScrollAnimation"
import testimonials from "@/data/testimonials"

export const metadata = {
  title: "Testimonials",
  description: "Hear from our happy clients. NP Realty is rated 4.7★ with 18+ reviews from satisfied property buyers and sellers in Bharuch.",
}

export default function TestimonialsPage() {
  return (
    <>
      <section className="bg-navy py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-4">
              What Our Clients <span className="text-gold">Say</span>
            </h1>
            <p className="text-white/60 text-lg max-w-2xl">
              4.7★ rating ke saath 18+ reviews — humare clients ki kya kehna hai, khud suniye.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <ScrollAnimation key={t.id} delay={i * 80}>
                <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100 h-full">
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className={`w-4 h-4 ${i < t.rating ? "text-gold" : "text-gray-300"}`} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-charcoal/70 text-sm leading-relaxed mb-4 italic">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                    <div className="w-10 h-10 rounded-full bg-navy text-gold flex items-center justify-center font-bold text-sm font-serif">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-navy text-sm">{t.name}</p>
                      <p className="text-xs text-charcoal/50">{t.location}</p>
                    </div>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
