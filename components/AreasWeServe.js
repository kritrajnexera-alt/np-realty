import Link from "next/link"
import ScrollAnimation from "./ScrollAnimation"

const areas = [
  {
    name: "Bharuch GIDC",
    slug: "bharuch-gidc",
    desc: "Industrial powerhouse — plots, factories & warehouses",
    count: "25+ Properties",
  },
  {
    name: "Ankleshwar",
    slug: "ankleshwar",
    desc: "Asia's largest chemical estate & residential hub",
    count: "20+ Properties",
  },
  {
    name: "Dahej",
    slug: "dahej",
    desc: "Emerging port city — industrial & residential growth",
    count: "15+ Properties",
  },
  {
    name: "Zadeshwar",
    slug: "zadeshwar",
    desc: "Premium residential locality — gated communities & villas",
    count: "18+ Properties",
  },
]

export default function AreasWeServe() {
  return (
    <section className="py-16 sm:py-20 bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation>
          <div className="text-center mb-12">
            <span className="text-gold text-sm font-medium tracking-widest uppercase">Areas We Serve</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white mt-2">
              Hamara Area of Operation
            </h2>
            <p className="text-white/50 mt-3 max-w-xl mx-auto">
              Bharuch se Dahej tak — hum pura region cover karte hain
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {areas.map((area, i) => (
            <ScrollAnimation key={area.slug} delay={i * 100}>
              <Link
                href={`/areas/${area.slug}`}
                className="block group bg-white/5 hover:bg-white/10 rounded-2xl p-6 sm:p-8 border border-white/10 hover:border-gold/40 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 text-gold flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <svg className="w-5 h-5 text-gold/50 group-hover:text-gold transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
                <h3 className="text-lg font-serif font-bold text-white mb-1.5">{area.name}</h3>
                <p className="text-sm text-white/60 mb-3">{area.desc}</p>
                <span className="text-xs text-gold font-medium">{area.count}</span>
              </Link>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  )
}
