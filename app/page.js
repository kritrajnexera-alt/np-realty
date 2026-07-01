import HeroSection from "@/components/HeroSection"
import CategoryTiles from "@/components/CategoryTiles"
import FeaturedProperties from "@/components/FeaturedProperties"
import WhyChooseUs from "@/components/WhyChooseUs"
import ProcessSection from "@/components/ProcessSection"
import TestimonialsCarousel from "@/components/TestimonialsCarousel"
import AreasWeServe from "@/components/AreasWeServe"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryTiles />
      <FeaturedProperties />
      <WhyChooseUs />
      <ProcessSection />
      <TestimonialsCarousel />
      <AreasWeServe />
    </>
  )
}
