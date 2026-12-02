import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { gemstones } from "@/lib/data/homepage";

export function GemstoneSection() {
  return (
    <section className="py-20 sm:py-24" aria-labelledby="gemstone-heading">
      <Container>
        <SectionHeading
          eyebrow="Shop By Gemstone"
          title="A spectrum of rare beauty"
          description="From the clarity of diamonds to the hush of pearls, find the stone that feels like yours."
        />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {gemstones.map((gem) => (
            <Link
              key={gem.name}
              href={gem.href}
              className="group relative block aspect-[3/4] overflow-hidden border border-border bg-surface-muted"
            >
              <Image
                src={gem.image}
                alt={`${gem.name} jewellery`}
                fill
                sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                className="object-cover transition duration-[var(--duration-slow)] ease-luxury group-hover:scale-[1.04]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#292521]/85 via-[#292521]/5 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
                <div>
                  <h3 className="font-display text-card-title text-on-dark">
                    {gem.name}
                  </h3>
                  <p className="mt-1 text-eyebrow font-medium tracking-label text-accent uppercase">
                    Explore
                  </p>
                </div>
                <ArrowRightIcon className="h-4 w-4 shrink-0 text-on-dark/80 transition group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
