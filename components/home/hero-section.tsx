import Image from "next/image";
import { ButtonLink } from "@/components/ui/design-system/button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/container";

export function HeroSection() {
  return (
    <section className="border-b border-border bg-background" aria-labelledby="home-hero-heading">
      <Container className="py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="max-w-xl">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-accent" aria-hidden="true" />
              <p className="text-eyebrow font-medium tracking-eyebrow text-accent-text uppercase">
                The Devarts Edit · 2026
              </p>
            </div>

            <h1
              id="home-hero-heading"
              className="mt-6 font-display text-display-sm leading-[1.02] tracking-display text-foreground lg:text-display"
            >
              Jewellery that holds the light — and the moment.
            </h1>

            <p className="mt-6 max-w-lg text-body-lg leading-8 text-muted">
              An intimate collection of hand-finished pieces, shaped by rare
              gemstones and the quiet discipline of master craftsmanship.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <ButtonLink href="/products" size="lg" variant="primary">
                Explore the collection
                <ArrowRightIcon className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/info/our-story" size="lg" variant="secondary">
                Discover our story
              </ButtonLink>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-6 text-caption tracking-label text-muted uppercase">
              <span>Hand-finished</span>
              <span className="h-3 w-px bg-border" aria-hidden="true" />
              <span>Certified gemstones</span>
              <span className="h-3 w-px bg-border" aria-hidden="true" />
              <span>Made in small batches</span>
            </div>
          </div>

          <div className="relative">
            <div
              className="absolute -bottom-5 -left-5 hidden h-32 w-32 border border-accent/40 lg:block"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] overflow-hidden bg-surface-muted">
              <Image
                src="/images/references/10.jpg"
                alt="Emerald jewellery photographed in soft, warm light"
                fill
                priority
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-6 left-6 right-6 border border-white/20 bg-foreground/90 px-5 py-4 text-on-dark backdrop-blur-sm sm:left-auto sm:right-6 sm:w-72">
              <p className="text-eyebrow font-medium tracking-eyebrow text-accent uppercase">
                The signature piece
              </p>
              <p className="mt-2 font-display text-card-title text-on-dark">
                Noor Emerald Ring
              </p>
              <p className="mt-1 text-caption text-on-dark/70">
                Rare green, held in warm gold.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
