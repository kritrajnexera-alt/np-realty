import ScrollAnimation from "./ScrollAnimation"

const usps = [
  {
    title: "Bharuch Ki Lokal Expertise",
    desc: "10+ years of experience in Bharuch, GIDC, Ankleshwar, Dahej, and Zadeshwar markets. We know every road, every colony, and every price trend.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
  },
  {
    title: "End-to-End Support",
    desc: "Property search se lekar documentation, loan assistance, aur registration tak — hum har kadam par aapke saath hain.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: "Transparent Dealings",
    desc: "No hidden charges, no false promises. We provide complete legal verification, clear title checks, and honest advice.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "Best Price Guarantee",
    desc: "We negotiate the best deals for our clients. Sahi property, sahi keemat — no unnecessary markup, no broker padding.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation>
          <div className="text-center mb-12">
            <span className="text-gold text-sm font-medium tracking-widest uppercase">Why Choose Us</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-navy mt-2">
              Kyun Hai NP Realty Best?
            </h2>
            <p className="text-charcoal/60 mt-3 max-w-xl mx-auto">
              Hum sirf agent nahi hain — hum aapke property journey mein partner hain
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {usps.map((usp, i) => (
            <ScrollAnimation key={usp.title} delay={i * 100}>
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg shadow-black/5 border border-gray-100 hover:border-gold/30 transition-all duration-300 h-full">
                <div className="w-14 h-14 rounded-xl bg-navy text-gold flex items-center justify-center mb-5">
                  {usp.icon}
                </div>
                <h3 className="text-base font-serif font-bold text-navy mb-2">{usp.title}</h3>
                <p className="text-sm text-charcoal/60 leading-relaxed">{usp.desc}</p>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  )
}
