import Image from "next/image";
import { ButtonLink } from "@/components/ui/design-system/button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/container";
import { heroImage } from "@/lib/data/homepage";

export function HeroSection() {
  return (
    <section className="border-b border-border bg-background" aria-labelledby="home-hero-heading">
      <Container className="py-10 sm:py-14 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="max-w-xl lg:py-6">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-accent" aria-hidden="true" />
              <p className="text-eyebrow font-medium tracking-eyebrow text-accent-text uppercase">
                The Devarts Maison
              </p>
            </div>

            <h1
              id="home-hero-heading"
              className="mt-6 font-display text-display-sm leading-[1.02] tracking-display text-foreground sm:text-[3.5rem] lg:text-display"
            >
              Jewellery That
              <span className="block text-accent-text">Defines You</span>
            </h1>

            <p className="mt-6 max-w-lg text-body-lg leading-8 text-muted">
              Discover timeless designs crafted for life&apos;s most beautiful moments.
              Each piece is shaped with care, made to be worn, loved, and remembered.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <ButtonLink href="/products" size="lg" variant="primary">
                Explore Collection
                <ArrowRightIcon className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/info/our-story" size="lg" variant="secondary">
                Discover DEVARTS
              </ButtonLink>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-6">
              {[
                { value: "Hallmarked", label: "Precious metals" },
                { value: "Certified", label: "Natural gemstones" },
                { value: "Hand-finished", label: "Artisan craft" },
              ].map((item) => (
                <div key={item.label} className="min-w-[120px]">
                  <p className="font-display text-xl text-foreground">{item.value}</p>
                  <p className="mt-1 text-caption tracking-label text-muted uppercase">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div
              className="absolute -left-4 -top-4 hidden h-28 w-28 border border-accent/40 lg:block"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-surface-muted shadow-raised">
              <Image
                src={heroImage}
                alt="Fine emerald and gold jewellery from the Devarts collection"
                fill
                priority
                fetchPriority="high"
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#252525]/20 via-transparent to-transparent" aria-hidden="true" />
            </div>
            <div className="absolute bottom-6 left-6 right-6 border border-white/30 bg-surface/92 px-5 py-4 shadow-card backdrop-blur-sm sm:left-auto sm:right-6 sm:max-w-[280px]">
              <p className="text-eyebrow font-medium tracking-eyebrow text-accent-text uppercase">
                Signature selection
              </p>
              <p className="mt-2 font-display text-card-title tracking-display text-foreground">
                Crafted to be cherished
              </p>
              <p className="mt-1 text-body-sm text-muted">
                Fine jewellery for every beautiful chapter.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
