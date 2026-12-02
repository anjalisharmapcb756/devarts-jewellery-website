import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/design-system/button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { collections } from "@/lib/data/homepage";

export function FeaturedCollectionsSection() {
  return (
    <section className="border-y border-border bg-surface-muted/35 py-20 sm:py-24" aria-labelledby="featured-collections-heading">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Featured Collections"
            title="Curated for every chapter"
            description="Considered edits of the pieces our clients return to again and again."
            align="left"
            className="max-w-2xl"
          />
          <ButtonLink href="/collections" variant="link" className="self-start sm:self-auto">
            All collections
            <ArrowRightIcon className="h-4 w-4" />
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {collections.map((collection) => (
            <Link
              key={collection.name}
              href={collection.href}
              className="group flex h-full flex-col border border-border bg-surface"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-surface-muted">
                <Image
                  src={collection.image}
                  alt={`${collection.name} jewellery edit`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-[var(--duration-slow)] ease-luxury group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between text-eyebrow font-medium tracking-eyebrow text-accent-text uppercase">
                  <span>{collection.index}</span>
                  <span>Signature edit</span>
                </div>
                <h3 className="mt-4 font-display text-card-title text-foreground">
                  {collection.name}
                </h3>
                <p className="mt-2 text-body-sm leading-7 text-muted">
                  {collection.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-eyebrow font-medium tracking-label text-accent-text uppercase">
                  Explore collection
                  <ArrowRightIcon className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
