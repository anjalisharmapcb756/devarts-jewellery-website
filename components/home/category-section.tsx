import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/design-system/button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { categories } from "@/lib/data/homepage";

export function CategorySection() {
  return (
    <section className="py-14 sm:py-16" aria-labelledby="shop-by-category-heading">
      <Container>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Shop by Category"
            title="Find your perfect piece"
            description="Explore signature jewellery categories crafted for every style and moment."
            align="left"
            className="max-w-2xl"
          />
          <ButtonLink href="/products" variant="link" className="self-start sm:self-auto">
            View all jewellery
            <ArrowRightIcon className="h-4 w-4" />
          </ButtonLink>
        </div>

        <div className="mx-auto mt-8 grid max-w-[1120px] gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group relative block aspect-[4/5] overflow-hidden rounded-card border border-border bg-surface-muted shadow-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <Image
                src={category.image}
                alt={`${category.name} jewellery collection`}
                fill
                sizes="(min-width: 1280px) 14vw, (min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
                className="object-cover transition duration-[var(--duration-slow)] ease-luxury group-hover:scale-[1.04]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#252525]/82 via-[#252525]/28 to-[#252525]/5"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <p className="text-[10px] font-medium tracking-eyebrow text-accent uppercase">
                  Explore
                </p>
                <h3 className="mt-1.5 font-display text-[1.45rem] leading-tight tracking-display text-on-dark drop-shadow-sm">
                  {category.name}
                </h3>
                <p className="mt-1.5 text-[12px] leading-5 text-white/85">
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
