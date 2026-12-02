import Image from "next/image";
import { ButtonLink } from "@/components/ui/design-system/button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/container";
import { craftImages } from "@/lib/data/homepage";

const values = [
  {
    title: "Considered materials",
    description: "Hallmarked precious metals and gemstones chosen for character, not just carat.",
  },
  {
    title: "Hand-finished detail",
    description: "Settings shaped and polished by artisans who know when to stop.",
  },
  {
    title: "Certified confidence",
    description: "Transparent quality standards and documentation with every piece.",
  },
];

export function CraftsmanshipSection() {
  return (
    <section className="bg-foreground py-20 text-on-dark sm:py-24" aria-labelledby="craftsmanship-heading">
      <Container className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <p className="text-eyebrow font-medium tracking-eyebrow text-accent uppercase">
            Craftsmanship
          </p>
          <h2
            id="craftsmanship-heading"
            className="mt-5 font-display text-display-sm leading-[1.05] tracking-display text-on-dark"
          >
            Beauty you can feel in the making.
          </h2>
          <p className="mt-6 max-w-lg text-body-lg leading-8 text-on-dark/70">
            Great jewellery is measured in millimetres and moments. We balance
            proportion, weight and light until a piece feels effortless.
          </p>

          <dl className="mt-10 border-t border-white/20">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="flex gap-5 border-b border-white/20 py-5"
              >
                <dt className="w-8 shrink-0 text-eyebrow font-medium tracking-label text-accent">
                  {String(index + 1).padStart(2, "0")}
                </dt>
                <dd>
                  <p className="font-display text-card-title text-on-dark">
                    {value.title}
                  </p>
                  <p className="mt-2 text-body-sm leading-7 text-on-dark/65">
                    {value.description}
                  </p>
                </dd>
              </div>
            ))}
          </dl>

          <ButtonLink
            href="/info/our-story"
            variant="link"
            className="mt-8 text-accent hover:text-on-dark"
          >
            Explore our craft
            <ArrowRightIcon className="h-4 w-4" />
          </ButtonLink>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="relative aspect-[3/4] overflow-hidden bg-foreground/20">
            <Image
              src={craftImages[0]}
              alt="Finely detailed earrings crafted by hand"
              fill
              sizes="(min-width: 1024px) 28vw, 45vw"
              className="object-cover"
            />
          </div>
          <div className="relative mt-12 aspect-[3/4] overflow-hidden bg-foreground/20">
            <Image
              src={craftImages[1]}
              alt="A delicate bracelet in polished precious metal"
              fill
              sizes="(min-width: 1024px) 28vw, 45vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
