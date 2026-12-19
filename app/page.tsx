import { Suspense } from "react";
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

function BestSellersFallback() {
  return (
    <section className="bg-background-secondary/40 py-16 sm:py-20" aria-label="Best sellers loading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="h-4 w-28 rounded bg-surface-muted" />
        <div className="mt-5 h-10 w-full max-w-md rounded bg-surface-muted" />
        <div className="mt-4 h-4 w-full max-w-2xl rounded bg-surface-muted" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="aspect-[4/5] rounded-card border border-border bg-surface-muted" />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <Suspense fallback={<BestSellersFallback />}>
        <BestSellersSection />
      </Suspense>
      <BrandStorySection />
      <OccasionSection />
      <FeaturedCollectionsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <NewsletterSection />
    </>
  );
}
