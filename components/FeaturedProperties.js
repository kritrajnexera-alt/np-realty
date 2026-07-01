import Link from "next/link"
import PropertyCard from "./PropertyCard"
import ScrollAnimation from "./ScrollAnimation"
import properties from "@/data/properties"

export default function FeaturedProperties() {
  const featured = properties.filter((p) => p.featured)

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-gold text-sm font-medium tracking-widest uppercase">Properties</span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-navy mt-2">
                Featured Properties
              </h2>
              <p className="text-charcoal/60 mt-2 max-w-lg">
                Handpicked properties across Bharuch, GIDC, Ankleshwar, Dahej aur Zadeshwar
              </p>
            </div>
            <Link
              href="/properties"
              className="inline-flex items-center gap-1 text-navy font-medium text-sm hover:text-gold transition-colors"
            >
              View All Properties
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </ScrollAnimation>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featured.map((property, i) => (
            <ScrollAnimation key={property.id} delay={i * 100}>
              <PropertyCard property={property} />
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  )
}
