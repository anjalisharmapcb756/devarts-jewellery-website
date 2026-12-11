import { NewsletterForm } from "@/components/newsletter/newsletter-form";
import { Container } from "@/components/ui/container";

export function NewsletterSection() {
  return (
    <section className="py-20 sm:py-24" aria-labelledby="newsletter-heading">
      <Container className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="max-w-xl">
          <p className="text-eyebrow font-medium tracking-eyebrow text-accent-text uppercase">
            Private Letters
          </p>
          <h2
            id="newsletter-heading"
            className="mt-5 font-display text-display-sm leading-[1.05] tracking-display text-foreground"
          >
            A quieter kind of invitation.
          </h2>
          <p className="mt-6 text-body-lg leading-8 text-muted">
            New collections, atelier stories and first views — sent with care,
            never in excess.
          </p>
        </div>

        <div className="border border-border bg-surface p-8 shadow-card sm:p-10">
          <div className="flex items-center justify-between border-b border-border pb-5">
            <p className="text-eyebrow font-medium tracking-label text-muted uppercase">
              The Devarts Letter
            </p>
            <span className="text-caption text-accent-text">Monthly</span>
          </div>
          <NewsletterForm />
          <p className="mt-6 text-caption leading-6 text-muted">
            By subscribing, you agree to receive occasional email from Devarts.
            Unsubscribe at any time.
          </p>
        </div>
      </Container>
    </section>
  );
}
