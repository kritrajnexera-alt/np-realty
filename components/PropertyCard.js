import Link from "next/link"
import { waLink } from "@/lib/utils"

export default function PropertyCard({ property }) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-lg shadow-black/5 hover:shadow-xl transition-all duration-300 border border-gray-100">
      <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-gray-300">
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <div className="absolute top-3 left-3 bg-navy text-white text-xs font-medium px-2.5 py-1 rounded-lg">
          {property.type}
        </div>
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-navy text-xs font-medium px-2.5 py-1 rounded-lg">
          {property.status}
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex items-center gap-1.5 text-xs text-charcoal/50 mb-2">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>{property.location}</span>
        </div>

        <h3 className="text-base sm:text-lg font-serif font-bold text-navy mb-2">
          <Link href={`/properties/${property.slug}`} className="hover:text-gold transition-colors">
            {property.title}
          </Link>
        </h3>

        <p className="text-sm text-charcoal/60 mb-3 line-clamp-2">{property.description}</p>

        <div className="flex items-center flex-wrap gap-x-4 gap-y-1 text-xs text-charcoal/50 mb-4">
          {property.bedrooms > 0 && (
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
              {property.bedrooms} BHK
            </span>
          )}
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" /></svg>
            {property.area}
          </span>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <span className="text-xl font-bold text-navy font-serif">{property.budget}</span>
          <div className="flex gap-2">
            <Link
              href={`/properties/${property.slug}`}
              className="px-3.5 py-2 text-xs font-medium text-navy bg-navy/5 rounded-lg hover:bg-navy hover:text-white transition-colors"
            >
              Details
            </Link>
            <a
              href={waLink(`Hi NP Realty! I'm interested in "${property.title}" in ${property.location}. Please share more details.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 text-xs font-medium text-white bg-green rounded-lg hover:bg-green/90 transition-colors"
            >
              Enquire
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
