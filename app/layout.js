import { Playfair_Display, Inter } from "next/font/google"
import "./globals.css"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import MobileBottomBar from "@/components/MobileBottomBar"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata = {
  title: {
    default: "NP Realty — Best Real Estate Consultant in Bharuch, Gujarat",
    template: "%s | NP Realty",
  },
  description: "NP Realty is a trusted real estate consultant in Bharuch, Gujarat. Specializing in residential, commercial, industrial, and agricultural properties. 4.7★ rated.",
  keywords: ["real estate consultant Bharuch", "property in Bharuch", "commercial shop for rent Bharuch", "plot for sale Bharuch", "retail space Bharuch GIDC", "industrial plot GIDC", "NP Realty"],
  authors: [{ name: "NP Realty" }],
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "NP Realty",
    title: "NP Realty — Best Real Estate Consultant in Bharuch",
    description: "Bharuch mein ghar, dukaan ya zameen — sahi salah, sahi keemat.",
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} scroll-smooth`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "RealEstateAgent",
              name: "NP Realty",
              url: "https://nprealty.com",
              telephone: "+918160034559",
              email: "info@nprealty.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Bharuch",
                addressRegion: "Gujarat",
                addressCountry: "IN",
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.7",
                reviewCount: "18",
                bestRating: "5",
              },
              areaServed: ["Bharuch", "GIDC Bharuch", "Ankleshwar", "Dahej", "Zadeshwar"],
              priceRange: "₹25L - ₹5Cr+",
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-cream text-charcoal font-sans antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileBottomBar />
      </body>
    </html>
  )
}
