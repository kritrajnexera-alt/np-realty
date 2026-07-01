import Link from "next/link"
import { waLink, DISPLAY_PHONE } from "@/lib/utils"
import ScrollAnimation from "@/components/ScrollAnimation"

const posts = {
  "buying-first-home-bharuch": {
    title: "Bharuch Mein Pehla Ghar Khareedne Se Pehle Jaankari",
    date: "June 2026",
    category: "Buying Guide",
    content: `
      <p>Apna pehla ghar khareedna ek exciting aur important decision hai. Bharuch mein property lene se pehle kuch important baatein hain jo aapko pata honi chahiye.</p>
      
      <h2>1. Budget Decide Karein</h2>
      <p>Sabse pehle apna budget fix karein. Yaad rakhein ki ghar ki total cost mein registration charges (approx 6-7%), stamp duty, GST, aur maintenance charges bhi shamil hote hain. Home loan ka option bhi explore karein — banks typically 80-90% funding deti hain.</p>
      
      <h2>2. Location Choose Karein</h2>
      <p>Bharuch mein kafi acchi residential areas hain — Zadeshwar, Bharuch City, Ankleshwar. Har area ke apne advantages hain. Zadeshwar mein naye gated communities hain, City mein connectivity behtar hai, Ankleshwar mein rates comparatively kam hain. NP Realty aapko sahi location choose karne mein help karega.</p>
      
      <h2>3. Legal Check Zaroori Hai</h2>
      <p>Property khareedne se pehle title deed, 7/12 document, encumbrance certificate, aur RERA registration check karna na bhoolen. Hamari team saari legal documentation verify karti hai taki aapko future mein koi problem na ho.</p>
      
      <h2>4. Property Visit Zaroor Karein</h2>
      <p>Photos aur videos dekhne ke baad bhi property visit karna bahut zaroori hai. Construction quality, ventilation, neighborhood check karein. NP Realty site visit arrange karta hai aapki convenience ke hisaab se.</p>
      
      <h2>5. Negotiation</h2>
      <p>Property prices fix nahi hoti — negotiation ka scope hamesha hota hai. Hamari team aapki taraf se best price negotiate karti hai.</p>

      <p>NP Realty ke saath aapka property buying experience smooth aur transparent hoga. Aaj hi humein contact karein!</p>
    `,
  },
  "gidc-industrial-property-guide": {
    title: "GIDC Bharuch Mein Industrial Property Kaise Chune?",
    date: "May 2026",
    category: "Industrial",
    content: `
      <p>GIDC Bharuch Gujarat ke sabse purane aur established industrial estates mein se ek hai. Yahan industrial property lene se pehle kuch important factors hain.</p>
      
      <h2>GIDC Plot Types</h2>
      <p>GIDC mein different sizes ke plots available hain — small scale se lekar large scale industries ke liye. Plot ka size, location aur zoning aapki requirement ke hisaab se choose karein.</p>
      
      <h2>Utilities Check</h2>
      <p>Industrial property mein power connection, water supply, effluent treatment, aur road connectivity check karna important hai. GIDC Bharuch mein sabhi basic utilities available hain.</p>
      
      <h2>Approvals aur Compliance</h2>
      <p>Industry shuru karne se pehle Gujarat Pollution Control Board (GPCB) approval, fire NOC, aur local municipal approvals zaroori hain. NP Realty in sab mein aapki madad karta hai.</p>
    `,
  },
  "commercial-lease-anatomy": {
    title: "Commercial Property Lease: Samajhne Wali Baatein",
    date: "May 2026",
    category: "Commercial",
    content: `
      <p>Shop ya office rent pe lena ek important business decision hai. Bharuch mein commercial property lease karne se pehle yeh 5 cheezein zaroor check karein.</p>
      
      <h2>1. Lease Agreement Length</h2>
      <p>Typically commercial leases 3-5 years ke hote hain. Lock-in period aur termination clause dhyan se padhein.</p>
      
      <h2>2. Rent Escalation</h2>
      <p>Har saal kitna rent increase hoga — yeh clause mein clearly mentioned hona chahiye. Usually 10-15% annual escalation common hai.</p>
      
      <h2>3. Maintenance Charges</h2>
      <p>Building maintenance, common area maintenance, parking charges — yeh sab rent mein shamil hai ya alag? Detail mein check karein.</p>
      
      <h2>4. Security Deposit</h2>
      <p>Commercial properties mein typically 6-12 months ka security deposit hota hai. Refund terms clearly samajh lein.</p>
    `,
  },
}

export async function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = posts[slug]
  if (!post) return {}
  return {
    title: `${post.title} | NP Realty Blog`,
    description: post.content?.replace(/<[^>]+>/g, "").slice(0, 160) || "",
  }
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params
  const post = posts[slug]
  if (!post) {
    return (
      <section className="bg-navy py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-serif font-bold text-white">Post not found</h1>
          <Link href="/blog" className="text-gold hover:underline mt-4 inline-block">&larr; Back to Blog</Link>
        </div>
      </section>
    )
  }

  const postWith = posts[slug]

  return (
    <>
      <section className="bg-navy py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation>
            <Link href="/blog" className="text-gold text-sm hover:underline mb-4 inline-block">&larr; All Articles</Link>
            <div className="flex items-center gap-2 text-xs text-white/50 mb-3">
              <span className="bg-gold/20 text-gold px-2 py-0.5 rounded font-medium">{post.category}</span>
              <span>{post.date}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white">
              {post.title}
            </h1>
          </ScrollAnimation>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation>
            <article
              className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-navy prose-p:text-charcoal/70 prose-a:text-gold"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </ScrollAnimation>

          <ScrollAnimation>
            <div className="mt-12 bg-cream rounded-2xl p-6 sm:p-8 text-center">
              <h3 className="text-lg font-serif font-bold text-navy mb-2">Need Help Finding the Right Property?</h3>
              <p className="text-charcoal/60 text-sm mb-4">NP Realty ke experts aapki har property query mein help karne ke liye ready hain.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={waLink(`Hi NP Realty! I read your article "${post.title}" and I want to know more.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green hover:bg-green/90 text-white px-5 py-3 rounded-xl font-medium text-sm transition-all"
                >
                  Chat on WhatsApp
                </a>
                <a
                  href={`tel:${DISPLAY_PHONE}`}
                  className="inline-flex items-center gap-2 bg-navy hover:bg-navy/90 text-white px-5 py-3 rounded-xl font-medium text-sm transition-all"
                >
                  Call {DISPLAY_PHONE}
                </a>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </>
  )
}
