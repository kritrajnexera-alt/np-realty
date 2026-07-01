import Link from "next/link"
import ScrollAnimation from "@/components/ScrollAnimation"
import services from "@/data/services"

export const metadata = {
  title: "Our Services",
  description: "Explore NP Realty's services: Residential, Commercial & Retail, Industrial, and Land & Agricultural consultancy in Bharuch, Gujarat.",
}

export default function ServicesPage() {
  return (
    <>
      <section className="bg-navy py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-4">
              Our <span className="text-gold">Services</span>
            </h1>
            <p className="text-white/60 text-lg max-w-2xl">
              Har type ki property ke liye expert consultancy — residential se industrial tak, hum hain aapke saath.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {services.map((s, i) => (
              <ScrollAnimation key={s.id} delay={i * 100}>
                <Link
                  href={`/services/${s.slug}`}
                  className="block group bg-white rounded-2xl p-6 sm:p-8 shadow-lg shadow-black/5 border border-gray-100 hover:border-gold/30 hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <h2 className="text-xl sm:text-2xl font-serif font-bold text-navy group-hover:text-gold transition-colors">
                      {s.title}
                    </h2>
                    <svg className="w-6 h-6 text-gold transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                  <p className="text-gold font-medium text-sm mb-2">{s.subtitle}</p>
                  <p className="text-charcoal/60 text-sm leading-relaxed">{s.description}</p>
                </Link>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
