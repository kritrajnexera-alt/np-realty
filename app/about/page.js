import { DISPLAY_PHONE, waLink } from "@/lib/utils"
import ScrollAnimation from "@/components/ScrollAnimation"

export const metadata = {
  title: "About Us",
  description: "NP Realty is a trusted real estate consultant in Bharuch, Gujarat with 10+ years of experience in residential, commercial, industrial, and agricultural properties.",
}

const milestones = [
  { year: "2014", text: "NP Realty ki foundation Bharuch mein rakhi gayi" },
  { year: "2016", text: "GIDC aur Ankleshwar mein industrial properties mein expertise develop ki" },
  { year: "2018", text: "500+ families ko unka dream property dhundhne mein help ki" },
  { year: "2020", text: "Digital presence launch — online property listings aur virtual tours" },
  { year: "2024", text: "1000+ properties successfully transacted with 4.7★ rating" },
]

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-4">
              About <span className="text-gold">NP Realty</span>
            </h1>
            <p className="text-white/60 text-lg max-w-2xl">
              Bharuch ka apna bharose ka real estate consultant — ghar ho, dukaan ho ya zameen, hum hain har kadam par aapke saath.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollAnimation>
              <div className="aspect-[4/3] bg-gray-100 rounded-2xl flex items-center justify-center">
                <svg className="w-20 h-20 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
            </ScrollAnimation>
            <ScrollAnimation>
              <div>
                <span className="text-gold text-sm font-medium tracking-widest uppercase">Our Story</span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy mt-2 mb-4">
                  Bharuch Ki Zameen Ki Baat, Humse Bekhtar Kaun?
                </h2>
                <div className="space-y-4 text-charcoal/70 leading-relaxed">
                  <p>
                    NP Realty was founded with a simple mission — make property buying and selling in Bharuch transparent, trustworthy, and stress-free. We started as a small consultancy and today we're one of the most trusted real estate partners in the region.
                  </p>
                  <p>
                    Bharuch aur aas-paas ke areas — GIDC, Ankleshwar, Dahej, Zadeshwar — ki property market ki hume gahri samajh hai. Chahe aapko residential flat chahiye, commercial shop, industrial plot, ya agricultural land — hum aapko sahi jagah, sahi price par dilate hain.
                  </p>
                  <p>
                    Hamari team mein local experts hain jo har type ki property ki legalities, pricing trends, aur documentation ko achhi tarah se samajhte hain. We believe in building long-term relationships, not just closing deals.
                  </p>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation>
            <div className="text-center mb-12">
              <span className="text-gold text-sm font-medium tracking-widest uppercase">Our Journey</span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-navy mt-2">Milestones</h2>
            </div>
          </ScrollAnimation>
          <div className="max-w-3xl mx-auto">
            {milestones.map((m, i) => (
              <ScrollAnimation key={m.year} delay={i * 100}>
                <div className="flex gap-4 sm:gap-6 pb-8 relative">
                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 rounded-full bg-gold border-2 border-gold shrink-0 mt-1" />
                    {i < milestones.length - 1 && <div className="w-0.5 flex-1 bg-gold/20 mt-2" />}
                  </div>
                  <div>
                    <span className="text-gold font-serif font-bold text-lg">{m.year}</span>
                    <p className="text-charcoal/70 mt-1">{m.text}</p>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-navy text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold mb-4">
              Ready to Find Your Dream Property?
            </h2>
            <p className="text-white/60 mb-8 max-w-lg mx-auto">
              Aaj hi humein contact karein aur apni property search shuru karein
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={waLink("Hi NP Realty! I want to know more about your services.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green hover:bg-green/90 text-white px-6 sm:px-8 py-3.5 rounded-xl font-medium transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                WhatsApp Karein
              </a>
              <a
                href={`tel:${DISPLAY_PHONE}`}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-6 sm:px-8 py-3.5 rounded-xl font-medium transition-all backdrop-blur-sm"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                {DISPLAY_PHONE}
              </a>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </>
  )
}
