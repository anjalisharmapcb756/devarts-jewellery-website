import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/design-system/button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { categories } from "@/lib/data/homepage";

export function CategorySection() {
  return (
    <section className="py-20 sm:py-24" aria-labelledby="shop-by-category-heading">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Shop by Category"
            title="Find your signature"
            description="From everyday essentials to heirloom treasures, explore jewellery made for every style and story."
            align="left"
            className="max-w-2xl"
          />
          <ButtonLink href="/products" variant="link" className="self-start sm:self-auto">
            View all jewellery
            <ArrowRightIcon className="h-4 w-4" />
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group relative block aspect-[3/4] overflow-hidden rounded-card border border-border bg-surface-muted shadow-card"
            >
              <Image
                src={category.image}
                alt={`${category.name} jewellery collection`}
                fill
                sizes="(min-width: 1280px) 16vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition duration-[var(--duration-slow)] ease-luxury group-hover:scale-[1.04]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#252525]/80 via-[#252525]/15 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-eyebrow font-medium tracking-eyebrow text-accent uppercase">
                  Explore
                </p>
                <h3 className="mt-2 font-display text-card-title tracking-display text-on-dark">
                  {category.name}
                </h3>
                <p className="mt-1 text-caption leading-6 text-on-dark/75">
                  {category.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
