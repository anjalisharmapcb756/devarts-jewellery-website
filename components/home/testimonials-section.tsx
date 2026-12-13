import Link from "next/link";
import { ArrowRightIcon, CheckIcon, StarIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { getProductsAsync } from "@/lib/data/products-db";

export async function TestimonialsSection() {
  const products = await getProductsAsync();
  const reviews = products
    .flatMap((product, productIndex) => {
      const productReviews = product.reviews ?? [];
      if (!productReviews.length) return [];
      const review = productReviews[productIndex % productReviews.length];
      return [
        {
          ...review,
          productName: product.name,
          productSlug: product.slug,
        },
      ];
    })
    .filter((review) => review.rating >= 4 && review.content?.trim())
    .slice(0, 3);

  return (
    <section className="border-t border-border bg-surface-muted/35 py-20 sm:py-24" aria-labelledby="reviews-heading">
      <Container>
        <SectionHeading
          eyebrow="Customer Reviews"
          title="Loved by those who wear it"
          description="Genuine notes from Devarts customers on the pieces they chose."
        />

        {reviews.length > 0 ? (
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {reviews.map((review) => (
              <blockquote
                key={review.id}
                className="flex h-full flex-col rounded-card border border-border bg-surface p-8 shadow-card sm:p-10"
              >
                <div className="flex gap-1 text-accent" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: Math.max(0, Math.min(5, review.rating)) }).map((_, index) => (
                    <StarIcon key={index} className="h-4 w-4" />
                  ))}
                </div>
                <p className="mt-5 text-eyebrow font-medium tracking-label text-accent-text uppercase">
                  {review.title}
                </p>
                <p className="mt-3 font-display text-[1.6rem] italic leading-snug tracking-display text-foreground">
                  “{review.content}”
                </p>
                <div className="mt-auto pt-8">
                  <div className="flex items-center gap-2 text-caption text-muted">
                    <span className="font-medium tracking-label text-foreground uppercase">
                      {review.author}
                    </span>
                    {review.verified ? (
                      <span className="inline-flex items-center gap-1 text-accent-text">
                        <CheckIcon className="h-3.5 w-3.5" />
                        Verified purchase
                      </span>
                    ) : null}
                  </div>
                  <Link
                    href={`/products/${review.productSlug}`}
                    className="mt-3 inline-flex items-center gap-2 text-eyebrow font-medium tracking-label text-accent-text uppercase transition-colors hover:text-foreground"
                  >
                    {review.productName}
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </blockquote>
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-card border border-border bg-surface p-10 text-center shadow-card">
            <p className="font-display text-2xl tracking-display text-foreground">Reviews coming soon</p>
            <p className="mx-auto mt-3 max-w-md text-body-sm leading-7 text-muted">
              As our community grows, genuine customer stories will be shared here.
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}
