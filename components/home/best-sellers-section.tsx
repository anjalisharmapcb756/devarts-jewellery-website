import { ButtonLink } from "@/components/ui/design-system/button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { BestSellersCarousel } from "@/components/home/best-sellers-carousel";
import { products as catalogueProducts } from "@/lib/data/products";
import { getProductsAsync } from "@/lib/data/products-db";
import type { Product } from "@/types/product";

function buildPool(products: Product[]): Product[] {
  const keys = new Set(products.map((product) => `${product.slug}|${product.name}`));
  return [
    ...products,
    ...catalogueProducts.filter(
      (product) => !keys.has(`${product.slug}|${product.name}`),
    ),
  ];
}

function pickProducts(products: Product[], count = 6): Product[] {
  const seen = new Set<string>();
  const picked: Product[] = [];
  for (const product of products) {
    const key = `${product.slug}|${product.name}`;
    if (seen.has(key)) continue;
    seen.add(key);
    picked.push(product);
    if (picked.length === count) break;
  }
  return picked;
}

export async function BestSellersSection() {
  const pool = buildPool(await getProductsAsync());
  const rankedBest = [...pool].sort((a, b) => {
    const score = (product: Product) =>
      (product.badge === "Bestseller" ? 10 : 0) + (product.rating ?? 0);
    return score(b) - score(a);
  });
  const rankedNew = [...pool].sort(
    (a, b) => Number(b.badge === "New") - Number(a.badge === "New"),
  );
  const bestSellers = pickProducts(rankedBest);
  const newArrivals = pickProducts(rankedNew);

  return (
    <section
      id="best-sellers"
      className="bg-background py-20 sm:py-24"
      aria-labelledby="best-sellers-heading"
    >
      <span id="new-arrivals" className="block scroll-mt-28" aria-hidden="true" />
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Bestsellers"
            title="Loved, chosen, cherished"
            description="Discover the pieces our clients return to — crafted with brilliance, designed for every day and every occasion."
            align="left"
            className="max-w-2xl"
          />
          <ButtonLink href="/products" variant="link" className="self-start sm:self-auto">
            Shop all jewellery
            <ArrowRightIcon className="h-4 w-4" />
          </ButtonLink>
        </div>

        <div className="mt-10">
          <BestSellersCarousel bestSellers={bestSellers} newArrivals={newArrivals} />
        </div>
      </Container>
    </section>
  );
}
