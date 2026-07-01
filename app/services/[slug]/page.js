import Link from "next/link"
import { notFound } from "next/navigation"
import { waLink, DISPLAY_PHONE } from "@/lib/utils"
import ScrollAnimation from "@/components/ScrollAnimation"
import services from "@/data/services"

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)
  if (!service) return {}
  return {
    title: `${service.title} | NP Realty`,
    description: `NP Realty offers ${service.title.toLowerCase()} property services in Bharuch. ${service.subtitle}. ${service.tagline}.`,
  }
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)
  if (!service) notFound()

  return (
    <>
      <section className="bg-navy py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation>
            <Link href="/services" className="text-gold text-sm hover:underline mb-4 inline-block">&larr; All Services</Link>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-2">
              {service.title}
            </h1>
            <p className="text-gold text-lg font-medium mb-3">{service.subtitle}</p>
            <p className="text-white/50 max-w-xl">{service.tagline}</p>
          </ScrollAnimation>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <ScrollAnimation>
              <div>
                <h2 className="text-2xl font-serif font-bold text-navy mb-4">Overview</h2>
                <p className="text-charcoal/70 leading-relaxed">{service.description}</p>

                <h3 className="text-lg font-serif font-bold text-navy mt-8 mb-4">Benefits</h3>
                <ul className="space-y-3">
                  {service.benefits.map((b, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-charcoal/70">
                      <svg className="w-5 h-5 text-gold shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {b}
                    </li>
                  ))}
                </ul>

                <h3 className="text-lg font-serif font-bold text-navy mt-8 mb-4">Areas We Cover</h3>
                <div className="flex flex-wrap gap-2">
                  {service.areas.map((a) => (
                    <span key={a} className="bg-navy/5 text-navy text-sm px-3 py-1.5 rounded-lg">{a}</span>
                  ))}
                </div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation>
              <div className="bg-cream rounded-2xl p-6 sm:p-8">
                <h3 className="text-lg font-serif font-bold text-navy mb-4">Ready to Get Started?</h3>
                <p className="text-charcoal/60 text-sm mb-6">
                  Aaj hi humse baat karein aur apni property journey shuru karein. Free consultation available.
                </p>
                <div className="space-y-3">
                  <a
                    href={waLink(`Hi NP Realty! I'm interested in your ${service.title} services. Please share more details.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-green hover:bg-green/90 text-white px-6 py-3.5 rounded-xl font-medium transition-all"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    Enquire on WhatsApp
                  </a>
                  <a
                    href={`tel:${DISPLAY_PHONE}`}
                    className="flex items-center justify-center gap-2 w-full bg-navy hover:bg-navy/90 text-white px-6 py-3.5 rounded-xl font-medium transition-all"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    Call {DISPLAY_PHONE}
                  </a>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>
    </>
  )
}
