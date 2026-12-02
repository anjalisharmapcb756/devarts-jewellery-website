import { BestSellersSection } from "@/components/home/best-sellers-section";
import { CategorySection } from "@/components/home/category-section";
import { CraftsmanshipSection } from "@/components/home/exclusive-section";
import { FeaturedCollectionsSection } from "@/components/home/featured-collections-section";
import { GemstoneSection } from "@/components/home/gemstone-section";
import { HeroSection } from "@/components/home/hero-section";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { BrandStorySection } from "@/components/home/why-choose-us-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";

export const instant = false;

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <FeaturedCollectionsSection />
      <BestSellersSection />
      <GemstoneSection />
      <BrandStorySection />
      <CraftsmanshipSection />
      <TestimonialsSection />
      <NewsletterSection />
    </>
  );
}
