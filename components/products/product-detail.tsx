"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ProductGallery } from "@/components/products/product-gallery";
import { RelatedProducts } from "@/components/products/related-products";
import { RecentlyViewed } from "@/components/products/recently-viewed";
import { useStore } from "@/components/store/store-provider";
import { Breadcrumbs } from "@/components/ui/design-system";
import { BagIcon, CheckIcon, HeartIcon, StarIcon } from "@/components/ui/icons";
import { formatCurrency } from "@/lib/utils";
import { getUnitPrice } from "@/lib/pricing";
import type { CartItemSelection, Gemstone, MetalType, Product } from "@/types/product";

type ProductDetailProps = {
  product: Product;
  relatedProducts: Product[];
  allProducts: Product[];
};

function RatingStars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = rating >= star - 0.25;
        return (
          <StarIcon
            key={star}
            className={`h-4 w-4 ${filled ? "fill-accent stroke-accent" : "fill-transparent stroke-border"}`}
          />
        );
      })}
    </div>
  );
}

function OptionGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-medium tracking-[0.2em] text-muted uppercase">{label}</p>
      <div className="mt-3 flex flex-wrap gap-3">{children}</div>
    </div>
  );
}

function OptionButton({
  active,
  onClick,
  children,
  disabled,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      className={`min-w-[52px] border px-4 py-3 text-xs font-medium tracking-[0.08em] uppercase transition ${
        active
          ? "border-foreground bg-foreground text-on-dark"
          : "border-border bg-surface text-foreground hover:border-accent-strong hover:text-accent-text"
      } disabled:cursor-not-allowed disabled:opacity-40`}
    >
      {children}
    </button>
  );
}

export function ProductDetail({ product, relatedProducts, allProducts }: ProductDetailProps) {
  const router = useRouter();
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const wished = wishlist.includes(product.id);
  const isRing = product.category === "Rings" || product.category === "Engagement Rings";

  const availableMetals = (product.availableMetals && product.availableMetals.length ? product.availableMetals : [product.metal]) as MetalType[];
  const availableGemstones = (product.availableGemstones && product.availableGemstones.length ? product.availableGemstones : [product.gemstone]) as Gemstone[];
  const gemstoneSizes = product.gemstoneSizes && product.gemstoneSizes.length ? product.gemstoneSizes : undefined;
  const ringSizes = product.ringSizes && product.ringSizes.length ? product.ringSizes : undefined;

  const [metal, setMetal] = useState<MetalType>(product.metal);
  const [gemstone, setGemstone] = useState<Gemstone>(product.gemstone);
  const [gemstoneSize, setGemstoneSize] = useState(gemstoneSizes?.[0] ?? "");
  const [ringSize, setRingSize] = useState(ringSizes?.[0] ?? "");
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"description" | "specs" | "delivery" | "care">("description");
  const [added, setAdded] = useState(false);

  const selection: CartItemSelection = useMemo(
    () => ({
      metal,
      gemstone,
      gemstoneSize: gemstoneSize || gemstoneSizes?.[0] || "",
      ...(isRing && ringSize ? { ringSize } : {}),
    }),
    [metal, gemstone, gemstoneSize, gemstoneSizes, ringSize, isRing],
  );

  const unitPrice = useMemo(() => getUnitPrice(product, selection), [product, selection]);
  const baseDelta = unitPrice - product.price;
  const originalUnitPrice = product.originalPrice ? Math.max(0, product.originalPrice + baseDelta) : undefined;
  const discount =
    originalUnitPrice && originalUnitPrice > unitPrice
      ? Math.round(((originalUnitPrice - unitPrice) / originalUnitPrice) * 100)
      : 0;

  const images = (product.images?.length ? product.images : [product.image, product.hoverImage]).filter(Boolean) as string[];
  const rating = Number(product.rating ?? 0);
  const reviewCount = Number(product.reviewCount ?? 0);

  const handleAddToCart = () => {
    if (!product.inStock) return;
    addToCart({ productId: product.id, quantity, unitPrice, selection });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  const handleBuyNow = () => {
    if (!product.inStock) return;
    addToCart({ productId: product.id, quantity, unitPrice, selection });
    router.push("/cart");
  };

  const specRows = [
    ["Metal", selection.metal || undefined],
    ["Metal Purity", product.specifications?.metalPurity],
    ["Metal Weight", product.specifications?.metalWeight],
    ["Gemstone", selection.gemstone || undefined],
    ["Gemstone Weight", product.specifications?.gemstoneWeight],
    ["Gemstone Size", selection.gemstoneSize || undefined],
    ["Gemstone Quality", product.specifications?.gemstoneQuality],
    ["Setting", product.specifications?.setting],
    ["Certification", product.specifications?.certification],
  ].filter(([, value]) => Boolean(value && String(value).trim() && String(value).trim() !== "-"));

  return (
    <div>
      <Breadcrumbs
        className="mb-8"
        items={[
          { label: "Home", href: "/" },
          { label: "Jewellery", href: "/products" },
          { label: product.category, href: `/products/${(
            {
              Rings: "rings",
              Earrings: "earrings",
              Necklaces: "necklaces",
              Bracelets: "bracelets",
              "Engagement Rings": "engagement-rings",
              "Wedding Jewellery": "wedding-jewellery",
              "Men's Jewellery": "mens-jewellery",
            } as Record<string, string>
          )[product.category] ?? "rings"}` },
          { label: product.name },
        ]}
      />

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={images} name={product.name} badge={product.badge} discount={discount} />

        <div className="flex flex-col">
          <p className="text-eyebrow font-medium tracking-eyebrow text-accent-text uppercase">
            {product.category}
          </p>
          <h1 className="mt-4 font-display text-display-sm tracking-display text-foreground sm:text-[3.25rem]">
            {product.name}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-body-sm">
            {rating > 0 ? (
              <>
                <RatingStars rating={rating} />
                <span className="text-foreground">{rating.toFixed(1)}</span>
                {reviewCount > 0 ? <span className="text-muted">({reviewCount} review{reviewCount !== 1 ? "s" : ""})</span> : null}
                <span className="text-border">|</span>
              </>
            ) : null}
            <span className={product.inStock ? "text-accent-text" : "text-muted"}>
              {product.inStock ? "In stock" : "Currently unavailable"}
            </span>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <p className="font-display text-3xl tracking-display text-foreground">{formatCurrency(unitPrice)}</p>
            {originalUnitPrice && originalUnitPrice > unitPrice ? (
              <p className="text-body text-muted line-through">{formatCurrency(originalUnitPrice)}</p>
            ) : null}
            {discount > 0 ? (
              <span className="border border-border bg-surface-muted px-3 py-1 text-caption font-medium tracking-label text-accent-text uppercase">
                Save {discount}%
              </span>
            ) : null}
          </div>
          <p className="mt-2 text-caption tracking-label text-muted uppercase">Price inclusive of taxes</p>

          <p className="mt-6 max-w-xl text-body leading-8 text-muted">{product.description}</p>

          <div className="mt-8 space-y-6 border-y border-border py-8">
            {availableMetals.length > 1 ? (
              <OptionGroup label="Material">
                {availableMetals.map((option) => (
                  <OptionButton key={option} active={metal === option} onClick={() => setMetal(option)}>
                    {option}
                  </OptionButton>
                ))}
              </OptionGroup>
            ) : null}

            {availableGemstones.length > 1 ? (
              <OptionGroup label="Gemstone">
                {availableGemstones.map((option) => (
                  <OptionButton key={option} active={gemstone === option} onClick={() => setGemstone(option)}>
                    {option}
                  </OptionButton>
                ))}
              </OptionGroup>
            ) : null}

            {gemstoneSizes && gemstoneSizes.length > 0 ? (
              <OptionGroup label="Gemstone Size">
                {gemstoneSizes.map((option) => (
                  <OptionButton key={option} active={gemstoneSize === option} onClick={() => setGemstoneSize(option)}>
                    {option}
                  </OptionButton>
                ))}
              </OptionGroup>
            ) : null}

            {isRing && ringSizes && ringSizes.length > 0 ? (
              <OptionGroup label="Ring Size">
                {ringSizes.map((option) => (
                  <OptionButton key={option} active={ringSize === option} onClick={() => setRingSize(option)}>
                    {option}
                  </OptionButton>
                ))}
              </OptionGroup>
            ) : null}

            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-muted uppercase">Quantity</p>
              <div className="mt-3 inline-flex items-center border border-border bg-surface">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="h-12 w-12 text-lg text-foreground transition hover:bg-surface-muted"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="flex h-12 w-14 items-center justify-center text-body-sm font-medium text-foreground">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="h-12 w-12 text-lg text-foreground transition hover:bg-surface-muted"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="inline-flex flex-1 items-center justify-center gap-2 bg-foreground px-6 py-4 text-sm font-medium tracking-[0.14em] text-on-dark uppercase transition hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-45"
              >
                <BagIcon className="h-4 w-4" />
                {added ? "Added to Cart" : "Add to Cart"}
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
                className="inline-flex items-center justify-center gap-2 border border-border px-6 py-4 text-sm font-medium tracking-[0.14em] text-foreground uppercase transition hover:border-accent-strong hover:text-accent-text"
              >
                <HeartIcon className={`h-4 w-4 ${wished ? "fill-accent stroke-accent" : ""}`} />
                {wished ? "Wishlisted" : "Wishlist"}
              </button>
            </div>
            <button
              type="button"
              onClick={handleBuyNow}
              disabled={!product.inStock}
              className="inline-flex w-full items-center justify-center border border-accent px-6 py-4 text-sm font-medium tracking-[0.14em] text-accent-text uppercase transition hover:bg-accent hover:text-foreground disabled:cursor-not-allowed disabled:opacity-45"
            >
              Buy Now
            </button>
            {!product.inStock ? (
              <p className="text-body-sm text-muted">This piece is currently unavailable. Explore similar designs below.</p>
            ) : null}
          </div>

          <div className="mt-8 grid gap-4 border-t border-border pt-8 text-body-sm sm:grid-cols-2">
            <div className="flex gap-3">
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" />
              <div>
                <p className="text-foreground">Secure checkout</p>
                <p className="mt-1 text-muted">Your payment details are processed securely.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" />
              <div>
                <p className="text-foreground">Customer support</p>
                <p className="mt-1 text-muted">Need help? <Link href="/info/contact" className="underline underline-offset-4 hover:text-accent-text">Contact us</Link>.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1fr]">
        <div>
          <div className="flex flex-wrap gap-3 border-b border-border">
            {[
              { key: "description", label: "Description" },
              { key: "specs", label: "Specifications" },
              { key: "delivery", label: "Delivery & Returns" },
              { key: "care", label: "Care" },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key as typeof activeTab)}
                className={`px-1 py-4 text-xs font-medium tracking-[0.18em] uppercase transition ${
                  activeTab === tab.key
                    ? "border-b border-foreground text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="py-8 text-body-sm leading-7 text-muted">
            {activeTab === "description" ? (
              <div className="space-y-4">
                <p>{product.description}</p>
                {product.details ? <p>{product.details}</p> : null}
              </div>
            ) : null}

            {activeTab === "specs" ? (
              specRows.length ? (
                <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {specRows.map(([label, value]) => (
                    <div key={label} className="border-b border-border/60 pb-4">
                      <dt className="text-caption tracking-label text-muted uppercase">{label}</dt>
                      <dd className="mt-1 text-foreground">{value}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p>Product specifications will be confirmed on the product label/invoice where applicable.</p>
              )
            ) : null}

            {activeTab === "delivery" ? (
              <div className="space-y-4">
                {product.shippingInfo ? <p>{product.shippingInfo}</p> : <p>Delivery details are shown at checkout based on your order and address.</p>}
                {product.returnPolicy ? <p>{product.returnPolicy}</p> : null}
                <p>
                  For full details, see our <Link href="/info/shipping" className="underline underline-offset-4 hover:text-accent-text">Shipping Policy</Link> and <Link href="/info/returns" className="underline underline-offset-4 hover:text-accent-text">Return Policy</Link>.
                </p>
              </div>
            ) : null}

            {activeTab === "care" ? (
              <div className="space-y-4">
                <p>Store your jewellery separately in a soft pouch or box, away from moisture, perfume, and harsh chemicals. Wipe gently with a soft cloth after wear.</p>
                <p>
                  For detailed guidance, visit our <Link href="/info/care" className="underline underline-offset-4 hover:text-accent-text">Jewellery Care</Link> page.
                </p>
              </div>
            ) : null}
          </div>
        </div>

        <div className="rounded-card border border-border bg-surface-muted/35 p-8">
          <p className="text-eyebrow font-medium tracking-eyebrow text-accent-text uppercase">
            Customer Reviews
          </p>
          {rating > 0 ? (
            <>
              <h2 className="mt-4 font-display text-3xl tracking-tight text-foreground">
                {rating.toFixed(1)} / 5
              </h2>
              <div className="mt-3 flex items-center gap-3">
                <RatingStars rating={rating} />
                {reviewCount > 0 ? <span className="text-body-sm text-muted">Based on {reviewCount} review{reviewCount !== 1 ? "s" : ""}</span> : null}
              </div>
            </>
          ) : (
            <p className="mt-4 text-body-sm text-muted">No reviews yet.</p>
          )}
          <div className="mt-8 space-y-6">
            {(product.reviews ?? []).length ? (
              (product.reviews ?? []).map((review) => (
                <article key={review.id} className="border-t border-border pt-6">
                  <div className="flex items-center justify-between gap-4">
                    <RatingStars rating={review.rating} />
                    <span className="text-caption text-muted">{review.date}</span>
                  </div>
                  <h3 className="mt-3 text-body font-medium text-foreground">{review.title}</h3>
                  <p className="mt-2 text-body-sm leading-7 text-muted">{review.content}</p>
                  <p className="mt-3 text-caption tracking-label text-muted uppercase">
                    {review.author} {review.verified ? "· Verified Buyer" : ""}
                  </p>
                </article>
              ))
            ) : (
              <p className="border-t border-border pt-6 text-body-sm text-muted">Be the first to discover this piece.</p>
            )}
          </div>
        </div>
      </div>

      <RelatedProducts products={relatedProducts} />
      <RecentlyViewed currentProductId={product.id} products={allProducts} />
    </div>
  );
}



