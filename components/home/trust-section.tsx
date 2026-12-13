import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const features = [
  {
    title: "Quality Craftsmanship",
    description: "Every piece is thoughtfully designed and finished with meticulous attention to detail.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 3l2.9 5.88 6.5.94-4.7 4.58 1.1 6.47L12 17.9 6.2 20.87l1.1-6.47L2.6 9.82l6.5-.94L12 3z" />
      </svg>
    ),
  },
  {
    title: "Secure Payments",
    description: "Shop with confidence through safe, trusted checkout and protected payment options.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="3.5" y="10" width="17" height="10" rx="1.5" />
        <path d="M8 10V7a4 4 0 1 1 8 0v3" />
        <circle cx="12" cy="15" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "Easy Returns",
    description: "A straightforward returns process, so you can shop with complete peace of mind.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M7 7l-3 3 3 3" />
        <path d="M4 10h10a5 5 0 0 1 0 10H9" />
      </svg>
    ),
  },
  {
    title: "Reliable Delivery",
    description: "Your jewellery is carefully packed and delivered safely to your doorstep.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M3 7h11v8H3z" />
        <path d="M14 10h4l3 3v2h-7v-5z" />
        <circle cx="8" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
      </svg>
    ),
  },
];

export function WhyChooseSection() {
  return (
    <section className="py-20 sm:py-24" aria-labelledby="why-choose-heading">
      <Container>
        <SectionHeading
          eyebrow="Why Choose Devarts"
          title="A promise you can trust"
          description="Luxury is not only how jewellery looks — it is how it is made, delivered, and cared for."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-card border border-border bg-surface p-8 shadow-card transition duration-[var(--duration-base)] ease-luxury hover:-translate-y-0.5 hover:shadow-raised"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-control border border-border bg-background-secondary text-accent-text">
                {feature.icon}
              </div>
              <h3 className="mt-6 font-display text-card-title tracking-display text-foreground">
                {feature.title}
              </h3>
              <p className="mt-3 text-body-sm leading-7 text-muted">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
