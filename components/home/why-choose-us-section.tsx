import Image from "next/image";
import { ButtonLink } from "@/components/ui/design-system/button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/container";
import { storyImage } from "@/lib/data/homepage";

export function BrandStorySection() {
  return (
    <section id="story" className="border-y border-border bg-surface-muted/35 py-20 sm:py-24" aria-labelledby="brand-story-heading">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="relative">
          <div className="relative aspect-[5/4] overflow-hidden rounded-card bg-surface-muted shadow-card">
            <Image
              src={storyImage}
              alt="Devarts fine jewellery styled in warm natural light"
              fill
              sizes="(min-width: 1024px) 54vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 right-6 hidden border border-border bg-surface px-6 py-5 shadow-card sm:block">
            <p className="font-display text-card-title tracking-display text-foreground">Made with intention.</p>
            <p className="mt-1 text-caption tracking-label text-muted uppercase">Worn for a lifetime</p>
          </div>
        </div>

        <div className="max-w-xl">
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-accent" aria-hidden="true" />
            <p className="text-eyebrow font-medium tracking-eyebrow text-accent-text uppercase">
              The Devarts Story
            </p>
          </div>
          <h2
            id="brand-story-heading"
            className="mt-5 font-display text-display-sm leading-[1.06] tracking-display text-foreground"
          >
            The Art of Timeless Beauty
          </h2>
          <p className="mt-6 text-body-lg leading-8 text-muted">
            Devarts is a celebration of fine craftsmanship and quiet luxury. We create jewellery
            that feels personal — thoughtfully designed, beautifully finished, and made to honour
            life&apos;s most meaningful moments. From everyday elegance to once-in-a-lifetime
            treasures, every Devarts piece is crafted to be cherished today and for generations.
          </p>
          <div className="mt-8 grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
            <div>
              <p className="font-display text-xl text-foreground">Considered craft</p>
              <p className="mt-2 text-body-sm leading-7 text-muted">Each design is refined by hand for balance, comfort, and lasting beauty.</p>
            </div>
            <div>
              <p className="font-display text-xl text-foreground">Made to last</p>
              <p className="mt-2 text-body-sm leading-7 text-muted">Precious materials and enduring forms, chosen to stay with you.</p>
            </div>
          </div>
          <ButtonLink href="/info/our-story" variant="link" className="mt-8">
            Discover our story
            <ArrowRightIcon className="h-4 w-4" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
