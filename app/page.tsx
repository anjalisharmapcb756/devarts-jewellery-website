import { BestSellersSection } from "@/components/home/best-sellers-section";
import { CategorySection } from "@/components/home/category-section";
import { FeaturedCollectionsSection } from "@/components/home/featured-collections-section";
import { HeroSection } from "@/components/home/hero-section";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { OccasionSection } from "@/components/home/occasion-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { WhyChooseSection } from "@/components/home/trust-section";
import { BrandStorySection } from "@/components/home/why-choose-us-section";

export const instant = false;

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <BestSellersSection />
      <BrandStorySection />
      <OccasionSection />
      <FeaturedCollectionsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <NewsletterSection />
    </>
  );
}
