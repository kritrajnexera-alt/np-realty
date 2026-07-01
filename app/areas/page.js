import Link from "next/link"
import ScrollAnimation from "@/components/ScrollAnimation"
import locations from "@/data/locations"

export const metadata = {
  title: "Areas We Serve",
  description: "NP Realty serves Bharuch, GIDC, Ankleshwar, Dahej, and Zadeshwar. Expert real estate consultancy across the Bharuch region.",
}

export default function AreasPage() {
  return (
    <>
      <section className="bg-navy py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-4">
              Areas We <span className="text-gold">Serve</span>
            </h1>
            <p className="text-white/60 text-lg max-w-2xl">
              Bharuch se Dahej tak — hum pura region cover karte hain. Har area ki apni alag pehchan hai, aur hume har inch ki jaankari hai.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {locations.map((area, i) => (
              <ScrollAnimation key={area.id} delay={i * 100}>
                <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div>
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h2 className="text-2xl font-serif font-bold text-navy">{area.name}</h2>
                          <p className="text-gold font-medium text-sm mt-0.5">{area.subtitle}</p>
                        </div>
                        <Link
                          href={`/areas/${area.slug}`}
                          className="shrink-0 text-navy hover:text-gold transition-colors"
                        >
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </Link>
                      </div>
                      <p className="text-charcoal/60 text-sm leading-relaxed mb-4">{area.description}</p>
                      <h4 className="text-sm font-semibold text-navy mb-2">Property Types Available:</h4>
                      <div className="flex flex-wrap gap-2">
                        {area.propertyTypes.map((p) => (
                          <span key={p} className="bg-navy/5 text-navy text-xs px-3 py-1.5 rounded-lg">{p}</span>
                        ))}
                      </div>
                    </div>
                    <div className="aspect-[16/9] bg-gray-100 rounded-xl overflow-hidden">
                      <iframe
                        src={area.mapEmbed}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        title={`Map of ${area.name}`}
                      />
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
