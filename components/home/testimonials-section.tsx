import Link from "next/link";
import { ArrowRightIcon, CheckIcon, StarIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { products as mockProducts } from "@/lib/data/products";
import { getProductsAsync } from "@/lib/data/products-db";

export async function TestimonialsSection() {
  const products = await getProductsAsync();
  const reviewSource = products.some((product) => (product.reviews ?? []).length)
    ? products
    : mockProducts;
  const reviews = reviewSource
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
    .filter((review) => review.rating >= 4)
    .slice(0, 3);

  return (
    <section className="border-t border-border bg-surface-muted/35 py-20 sm:py-24" aria-labelledby="reviews-heading">
      <Container>
        <SectionHeading
          eyebrow="Customer Reviews"
          title="Words from those who wear it"
          description="Verified notes from clients on the pieces they chose."
        />

        {reviews.length ? (
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {reviews.map((review) => (
              <blockquote
                key={review.id}
                className="flex h-full flex-col border border-border bg-surface p-8 sm:p-10"
              >
                <div className="flex gap-1 text-accent-text" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, index) => (
                    <StarIcon key={index} className="h-4 w-4" />
                  ))}
                </div>
                <p className="mt-5 text-eyebrow font-medium tracking-label text-accent-text uppercase">
                  {review.title}
                </p>
                <p className="mt-3 font-display text-card-title italic leading-snug text-foreground">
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
                        Verified
                      </span>
                    ) : null}
                  </div>
                  <Link
                    href={`/products/${review.productSlug}`}
                    className="mt-3 inline-flex items-center gap-2 text-eyebrow font-medium tracking-label text-accent-text uppercase"
                  >
                    {review.productName}
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </blockquote>
            ))}
          </div>
        ) : (
          <p className="mt-12 border border-border bg-surface p-8 text-center text-body-sm text-muted">
            Verified reviews will appear here once available.
          </p>
        )}
      </Container>
    </section>
  );
}
