import Image from "next/image";
import { ButtonLink } from "@/components/ui/design-system/button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/container";
import { featuredCollectionImage } from "@/lib/data/homepage";

export function FeaturedCollectionsSection() {
  return (
    <section className="border-y border-border bg-background-secondary py-16 sm:py-20" aria-labelledby="featured-collection-heading">
      <Container>
        <div className="grid items-center gap-10 overflow-hidden rounded-card border border-border bg-surface shadow-card lg:grid-cols-[1.1fr_0.9fr] lg:gap-0">
          <div className="relative min-h-[360px] aspect-[4/5] sm:min-h-[480px] lg:aspect-auto lg:min-h-[640px]">
            <Image
              src={featuredCollectionImage}
              alt="Featured Devarts jewellery collection"
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#252525]/10 to-transparent" aria-hidden="true" />
          </div>
          <div className="px-6 py-10 sm:px-10 lg:px-16 lg:py-14">
            <p className="text-eyebrow font-medium tracking-eyebrow text-accent-text uppercase">
              Featured Collection
            </p>
            <h2
              id="featured-collection-heading"
              className="mt-5 font-display text-display-sm leading-[1.05] tracking-display text-foreground"
            >
              The Signature Edit
            </h2>
            <p className="mt-6 max-w-md text-body-lg leading-8 text-muted">
              A curated selection of our most captivating designs — where luminous gemstones,
              warm gold, and refined silhouettes come together. Discover pieces made to define
              your most unforgettable moments.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href="/collections" size="lg" variant="primary">
                Explore the collection
                <ArrowRightIcon className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/products/wedding-jewellery" size="lg" variant="secondary">
                Shop bridal
              </ButtonLink>
            </div>
            <div className="mt-10 flex gap-10 border-t border-border pt-6">
              <div>
                <p className="font-display text-2xl text-foreground">Handcrafted</p>
                <p className="mt-1 text-caption tracking-label text-muted uppercase">With care</p>
              </div>
              <div>
                <p className="font-display text-2xl text-foreground">Timeless</p>
                <p className="mt-1 text-caption tracking-label text-muted uppercase">By design</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
