import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { occasions } from "@/lib/data/homepage";

export function OccasionSection() {
  return (
    <section className="py-20 sm:py-24" aria-labelledby="shop-by-occasion-heading">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Shop by Occasion"
            title="Jewellery for every moment"
            description="Mark the milestones and elevate the everyday with pieces chosen for the occasion."
            align="left"
            className="max-w-2xl"
          />
          <Link href="/products" className="inline-flex items-center gap-2 text-caption font-medium tracking-label text-accent-text uppercase transition-colors duration-[var(--duration-base)] hover:text-foreground">
            Shop all
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {occasions.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="group relative block aspect-[4/5] overflow-hidden rounded-card border border-border bg-surface-muted shadow-card"
            >
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition duration-[var(--duration-slow)] ease-luxury group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#252525]/75 via-[#252525]/10 to-transparent" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-[1.75rem] leading-tight tracking-display text-on-dark">{item.name}</h3>
                <p className="mt-2 max-w-[260px] text-body-sm leading-6 text-on-dark/75">{item.description}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-eyebrow font-medium tracking-label text-accent uppercase">
                  Shop now
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-[var(--duration-base)] group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
