import Link from "next/link"
import ScrollAnimation from "@/components/ScrollAnimation"

export const metadata = {
  title: "Blog & Guides",
  description: "Read NP Realty's blog for real estate guides, property tips, and market insights about Bharuch, GIDC, Ankleshwar, Dahej, and Zadeshwar.",
}

const posts = [
  {
    slug: "buying-first-home-bharuch",
    title: "Bharuch Mein Pehla Ghar Khareedne Se Pehle Jaankari",
    excerpt: "Ghar khareedna bada decision hai. Sahi jagah, budget aur legal cheezein — ek beginner's guide.",
    date: "June 2026",
    category: "Buying Guide",
    readTime: "5 min read",
  },
  {
    slug: "gidc-industrial-property-guide",
    title: "GIDC Bharuch Mein Industrial Property Kaise Chune?",
    excerpt: "Industrial plot, warehouse ya factory shed — GIDC mein property lene ke liye important tips.",
    date: "May 2026",
    category: "Industrial",
    readTime: "7 min read",
  },
  {
    slug: "commercial-lease-anatomy",
    title: "Commercial Property Lease: Samajhne Wali Baatein",
    excerpt: "Shop ya office rent pe lene se pehle yeh 5 cheezein zaroor check karein. Legal aur financial tips.",
    date: "May 2026",
    category: "Commercial",
    readTime: "6 min read",
  },
  {
    slug: "agricultural-land-laws-gujarat",
    title: "Gujarat Mein Kheti Ki Zameen Khareedne Ke Niyam",
    excerpt: "Agricultural land purchase ke liye Gujarat ke kanoon, 7/12 document, NA conversion aur other details.",
    date: "April 2026",
    category: "Land & Legal",
    readTime: "8 min read",
  },
  {
    slug: "real-estate-trends-bharuch-2026",
    title: "Bharuch Real Estate Trends 2026: Kahan Invest Karein?",
    excerpt: "Bharuch, Ankleshwar aur Dahej mein property rates ka trend aur future growth areas.",
    date: "April 2026",
    category: "Market Insights",
    readTime: "6 min read",
  },
  {
    slug: "home-loan-process-india",
    title: "Home Loan Process: Application Se Approval Tak",
    excerpt: "Home loan ke liye documents, eligibility, aur processing time — complete guide in simple language.",
    date: "March 2026",
    category: "Buying Guide",
    readTime: "5 min read",
  },
]

export default function BlogPage() {
  return (
    <>
      <section className="bg-navy py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-4">
              Blog & <span className="text-gold">Guides</span>
            </h1>
            <p className="text-white/60 text-lg max-w-2xl">
              Real estate tips, guides, aur market insights — sab kuch ek jagah. Samajhne mein aasan, apply karne mein useful.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, i) => (
              <ScrollAnimation key={post.slug} delay={i * 80}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="block group bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl hover:border-gold/30 transition-all duration-300 h-full"
                >
                  <div className="aspect-[16/9] bg-gray-100 flex items-center justify-center">
                    <svg className="w-12 h-12 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                    </svg>
                  </div>
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center gap-2 text-xs text-charcoal/50 mb-2">
                      <span className="bg-gold/10 text-gold px-2 py-0.5 rounded font-medium">{post.category}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="text-base sm:text-lg font-serif font-bold text-navy mb-2 group-hover:text-gold transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-sm text-charcoal/60 leading-relaxed">{post.excerpt}</p>
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                      <span className="text-xs text-charcoal/50">{post.date}</span>
                      <span className="text-xs text-navy group-hover:text-gold font-medium transition-colors">Read More</span>
                    </div>
                  </div>
                </Link>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
