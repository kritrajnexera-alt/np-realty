"use client"

import { useState, useMemo } from "react"
import PropertyCard from "@/components/PropertyCard"
import ScrollAnimation from "@/components/ScrollAnimation"
import properties, { propertyTypes, locations, statuses } from "@/data/properties"

export default function PropertiesPage() {
  const [typeFilter, setTypeFilter] = useState("")
  const [locationFilter, setLocationFilter] = useState("")
  const [statusFilter, setStatusFilter] = useState("")

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (typeFilter && p.type !== typeFilter) return false
      if (locationFilter && !p.location.toLowerCase().includes(locationFilter.toLowerCase())) return false
      if (statusFilter && p.status !== statusFilter) return false
      return true
    })
  }, [typeFilter, locationFilter, statusFilter])

  return (
    <>
      <section className="bg-navy py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-4">
              Our <span className="text-gold">Properties</span>
            </h1>
            <p className="text-white/60 text-lg max-w-2xl">
              Browse our handpicked properties across Bharuch, GIDC, Ankleshwar, Dahej aur Zadeshwar.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      <section className="py-8 -mt-4 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation>
            <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg border border-gray-100">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-charcoal bg-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                >
                  <option value="">All Types</option>
                  {propertyTypes.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <select
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-charcoal bg-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                >
                  <option value="">All Locations</option>
                  {locations.map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-charcoal bg-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                >
                  <option value="">All Status</option>
                  {statuses.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      <section className="py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-charcoal/50 text-lg">No properties match your filters. Try a different combination.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((p, i) => (
                <ScrollAnimation key={p.id} delay={i * 80}>
                  <PropertyCard property={p} />
                </ScrollAnimation>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
