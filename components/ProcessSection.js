import ScrollAnimation from "./ScrollAnimation"

const steps = [
  {
    step: "01",
    title: "Requirement Samjhte Hain",
    desc: "Aapki zaroorat, budget, location aur preferred property type — hum detail mein samajhte hain.",
  },
  {
    step: "02",
    title: "Best Options Dikhate Hain",
    desc: "Aapke criteria ke hisaab se best properties shortlist karte hain aur site visit arrange karte hain.",
  },
  {
    step: "03",
    title: "Negotiate & Finalize",
    desc: "Best price negotiate karte hain, saari legal documentation check karte hain aur deal finalize karte hain.",
  },
  {
    step: "04",
    title: "Registration & Handover",
    desc: "Registration, loan processing, aur property handover tak — end-to-end support.",
  },
]

export default function ProcessSection() {
  return (
    <section className="py-16 sm:py-20 bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation>
          <div className="text-center mb-12">
            <span className="text-gold text-sm font-medium tracking-widest uppercase">Our Process</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white mt-2">
              Kaise Kaam Karte Hain?
            </h2>
            <p className="text-white/50 mt-3 max-w-xl mx-auto">
              4 simple steps — aapke dream property tak ka safar
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {steps.map((s, i) => (
            <ScrollAnimation key={s.step} delay={i * 100}>
              <div className="text-center">
                <div className="relative inline-flex items-center justify-center mb-5">
                  <div className="w-16 h-16 rounded-full border-2 border-gold/40 flex items-center justify-center">
                    <span className="text-gold font-serif text-xl font-bold">{s.step}</span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute left-full top-1/2 -translate-y-1/2 w-8 h-0.5 bg-gold/30" />
                  )}
                </div>
                <h3 className="text-lg font-serif font-bold text-white mb-2">{s.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{s.desc}</p>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  )
}
