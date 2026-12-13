import { NewsletterForm } from "@/components/newsletter/newsletter-form";
import { Container } from "@/components/ui/container";

export function NewsletterSection() {
  return (
    <section className="border-t border-border bg-background-secondary py-20 sm:py-24" aria-labelledby="newsletter-heading">
      <Container className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="max-w-xl">
          <p className="text-eyebrow font-medium tracking-eyebrow text-accent-text uppercase">
            Join the Devarts World
          </p>
          <h2
            id="newsletter-heading"
            className="mt-5 font-display text-display-sm leading-[1.05] tracking-display text-foreground"
          >
            Be the first to discover
          </h2>
          <p className="mt-6 text-body-lg leading-8 text-muted">
            Receive new arrivals, exclusive previews, and stories from the Devarts atelier —
            delivered with care to your inbox.
          </p>
        </div>

        <div className="rounded-card border border-border bg-surface p-8 shadow-card sm:p-10">
          <div className="flex items-center justify-between border-b border-border pb-5">
            <p className="text-eyebrow font-medium tracking-label text-muted uppercase">
              Newsletter
            </p>
            <span className="text-caption text-accent-text">Occasional &amp; thoughtful</span>
          </div>
          <NewsletterForm />
          <p className="mt-6 text-caption leading-6 text-muted">
            By subscribing, you agree to receive occasional emails from Devarts. You can unsubscribe at any time.
          </p>
        </div>
      </Container>
    </section>
  );
}
