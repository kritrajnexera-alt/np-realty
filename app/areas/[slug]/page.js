import Link from "next/link"
import { notFound } from "next/navigation"
import { waLink, DISPLAY_PHONE } from "@/lib/utils"
import ScrollAnimation from "@/components/ScrollAnimation"
import PropertyCard from "@/components/PropertyCard"
import locations from "@/data/locations"
import properties from "@/data/properties"

export async function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const area = locations.find((l) => l.slug === slug)
  if (!area) return {}
  return {
    title: `${area.name} | Areas We Serve | NP Realty`,
    description: `Explore properties in ${area.name}, Bharuch. ${area.description?.slice(0, 160)}`,
  }
}

export default async function AreaDetailPage({ params }) {
  const { slug } = await params
  const area = locations.find((l) => l.slug === slug)
  if (!area) notFound()

  const areaProperties = properties.filter((p) =>
    p.location.toLowerCase().includes(area.name.toLowerCase())
  )

  return (
    <>
      <section className="bg-navy py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation>
            <Link href="/areas" className="text-gold text-sm hover:underline mb-4 inline-block">&larr; All Areas</Link>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-2">
              {area.name}
            </h1>
            <p className="text-gold text-base font-medium mb-3">{area.subtitle}</p>
            <p className="text-white/50 max-w-2xl">{area.description}</p>
          </ScrollAnimation>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
            <ScrollAnimation>
              <div>
                <h2 className="text-2xl font-serif font-bold text-navy mb-4">Why {area.name}?</h2>
                <ul className="space-y-3">
                  {area.highlights?.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-charcoal/70">
                      <svg className="w-5 h-5 text-gold shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {h}
                    </li>
                  ))}
                </ul>

                <h3 className="text-lg font-serif font-bold text-navy mt-8 mb-3">Available Property Types</h3>
                <div className="flex flex-wrap gap-2">
                  {area.propertyTypes?.map((p) => (
                    <span key={p} className="bg-navy/5 text-navy text-sm px-3 py-1.5 rounded-lg">{p}</span>
                  ))}
                </div>

                <div className="mt-8 space-y-3">
                  <a
                    href={waLink(`Hi NP Realty! I'm interested in properties in ${area.name}. Please share available options.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-green hover:bg-green/90 text-white px-6 py-3.5 rounded-xl font-medium text-sm transition-all"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    Enquire About {area.name}
                  </a>
                  <a
                    href={`tel:${DISPLAY_PHONE}`}
                    className="inline-flex items-center gap-2 bg-navy hover:bg-navy/90 text-white px-6 py-3.5 rounded-xl font-medium text-sm transition-all ml-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    Call Now
                  </a>
                </div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation>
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
            </ScrollAnimation>
          </div>

          {areaProperties.length > 0 && (
            <>
              <h2 className="text-2xl font-serif font-bold text-navy mb-6">Properties in {area.name}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {areaProperties.map((p, i) => (
                  <ScrollAnimation key={p.id} delay={i * 80}>
                    <PropertyCard property={p} />
                  </ScrollAnimation>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}
