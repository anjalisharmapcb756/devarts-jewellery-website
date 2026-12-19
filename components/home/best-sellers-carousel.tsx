"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ProductCard } from "@/components/products/product-card";
import { QuickViewModal } from "@/components/products/quick-view-modal";
import { IconButton } from "@/components/ui/design-system/icon-button";
import { ChevronRightIcon } from "@/components/ui/icons";
import type { Product } from "@/types/product";

type BestSellersCarouselProps = {
  bestSellers: Product[];
  newArrivals: Product[];
};

export function BestSellersCarousel({
  bestSellers,
  newArrivals,
}: BestSellersCarouselProps) {
  const [activeTab, setActiveTab] = useState<"best" | "new">("best");
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const items = activeTab === "best" ? bestSellers : newArrivals;

  const updateArrows = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanPrev(track.scrollLeft > 4);
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: 0, behavior: "auto" });
    updateArrows();
  }, [activeTab, updateArrows]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    updateArrows();
    return () => {
      track.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [updateArrows]);

  function scroll(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;
    const distance = Math.max(track.clientWidth * 0.8, 280);
    track.scrollBy({ left: direction * distance, behavior: "smooth" });
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          className="inline-flex border border-border bg-surface p-1"
          aria-label="Product selection"
        >
          <button
            type="button"
            aria-pressed={activeTab === "best"}
            onClick={() => setActiveTab("best")}
            className={`px-4 py-2 text-eyebrow font-medium tracking-label uppercase transition duration-[var(--duration-base)] ease-luxury ${
              activeTab === "best"
                ? "bg-foreground text-on-dark"
                : "text-muted hover:text-foreground"
            }`}
          >
            Best Sellers
          </button>
          <button
            type="button"
            aria-pressed={activeTab === "new"}
            onClick={() => setActiveTab("new")}
            className={`px-4 py-2 text-eyebrow font-medium tracking-label uppercase transition duration-[var(--duration-base)] ease-luxury ${
              activeTab === "new"
                ? "bg-foreground text-on-dark"
                : "text-muted hover:text-foreground"
            }`}
          >
            New Arrivals
          </button>
        </div>

        <div className="flex gap-2">
          <IconButton
            label="Previous products"
            variant="outline"
            size="sm"
            onClick={() => scroll(-1)}
            disabled={!canPrev}
          >
            <ChevronRightIcon className="h-4 w-4 rotate-180" />
          </IconButton>
          <IconButton
            label="Next products"
            variant="outline"
            size="sm"
            onClick={() => scroll(1)}
            disabled={!canNext}
          >
            <ChevronRightIcon className="h-4 w-4" />
          </IconButton>
        </div>
      </div>

      <div
        ref={trackRef}
        role="region"
        aria-label={activeTab === "best" ? "Best sellers" : "New arrivals"}
        className="mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.length > 0 ? (
          items.map((product) => (
            <div
              key={product.id}
              className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[23%]"
            >
              <ProductCard
                product={product}
                onQuickView={(selected) => {
                  const full = items.find((item) => item.id === selected.id);
                  setQuickView(full ?? null);
                }}
              />
            </div>
          ))
        ) : (
          <div className="w-full rounded-card border border-border bg-surface px-6 py-12 text-center shadow-card">
            <p className="font-display text-2xl tracking-display text-foreground">
              {activeTab === "best" ? "Best sellers coming soon" : "New arrivals coming soon"}
            </p>
            <p className="mt-3 text-body-sm leading-7 text-muted">
              Explore our full jewellery collection while we curate this selection.
            </p>
          </div>
        )}
      </div>

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}
