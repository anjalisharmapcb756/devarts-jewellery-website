import Image from "next/image";
import { ButtonLink } from "@/components/ui/design-system/button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/container";
import { storyImage } from "@/lib/data/homepage";

export function BrandStorySection() {
  return (
    <section id="story" className="border-t border-border py-20 sm:py-24" aria-labelledby="brand-story-heading">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="relative">
          <div className="relative aspect-[5/4] overflow-hidden bg-surface-muted">
            <Image
              src={storyImage}
              alt="Devarts bridal jewellery styled in warm, natural light"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 right-6 hidden border border-border bg-surface px-6 py-5 shadow-card sm:block">
            <p className="font-display text-card-title text-foreground">Made slowly.</p>
            <p className="mt-1 text-caption tracking-label text-muted uppercase">
              Worn for a lifetime
            </p>
          </div>
        </div>

        <div className="max-w-xl">
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-accent" aria-hidden="true" />
            <p className="text-eyebrow font-medium tracking-eyebrow text-accent-text uppercase">
              Our Story
            </p>
          </div>
          <h2
            id="brand-story-heading"
            className="mt-5 font-display text-display-sm leading-[1.06] tracking-display text-foreground"
          >
            A house built on patience, precision and wonder.
          </h2>
          <p className="mt-6 text-body-lg leading-8 text-muted">
            Devarts began with a simple belief: fine jewellery should feel as
            considered as the moments it marks. We work in small batches,
           choosing each stone for its character and finishing every setting by hand.
          </p>
          <blockquote className="mt-8 border-l border-accent pl-6 font-display text-2xl italic leading-snug text-foreground">
            “A piece should feel inevitable — as though it was always meant to
            be yours.”
          </blockquote>
          <ButtonLink href="/info/our-story" variant="link" className="mt-8">
            Read our story
            <ArrowRightIcon className="h-4 w-4" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
