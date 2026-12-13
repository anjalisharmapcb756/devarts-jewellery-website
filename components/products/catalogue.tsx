"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ProductCard } from "@/components/products/product-card";
import { FilterSidebar, defaultFilters, type Filters } from "@/components/products/filter-sidebar";
import { QuickViewModal } from "@/components/products/quick-view-modal";
import { Breadcrumbs } from "@/components/ui/design-system";
import { Container } from "@/components/ui/container";
import type { Product } from "@/types/product";

type CatalogueProps = {
  products: Product[];
  title: string;
  description: string;
  lockedCategory?: string;
  initialJewelleryType?: string;
  initialQuery?: string;
};

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "newest", label: "Newest" },
];

function matchesPrice(price: number, range: string) {
  if (!range) return true;
  const [minRaw, maxRaw] = range.split("-");
  const min = minRaw === "" ? 0 : Number(minRaw);
  const max = maxRaw === "" || maxRaw === undefined ? Infinity : Number(maxRaw);
  return price >= min && price <= max;
}

function unique(values: Array<string | undefined | null>) {
  return Array.from(new Set(values.filter((v): v is string => Boolean(v && v.trim()))));
}

export function Catalogue({
  products,
  title,
  description,
  lockedCategory,
  initialJewelleryType,
  initialQuery = "",
}: CatalogueProps) {
  const [filters, setFilters] = useState<Filters>({
    ...defaultFilters,
    jewelleryType: lockedCategory
      ? [lockedCategory]
      : initialJewelleryType
        ? [initialJewelleryType]
        : [],
  });
  const [sort, setSort] = useState("featured");
  const [visible, setVisible] = useState(12);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [mobileFilters, setMobileFilters] = useState(false);
  const [query, setQuery] = useState(initialQuery);

  const filterOptions = useMemo(() => {
    const source = lockedCategory ? products.filter((p) => p.jewelleryType === lockedCategory) : products;
    const prices = source.map((p) => p.price).filter((n) => Number.isFinite(n));
    const maxPrice = prices.length ? Math.max(...prices) : 0;
    const ranges = [
      { label: "Under ₹50,000", value: "0-50000" },
      { label: "₹50,000 – ₹1,00,000", value: "50000-100000" },
      { label: "₹1,00,000 – ₹2,00,000", value: "100000-200000" },
      { label: "Above ₹2,00,000", value: "200000-" },
    ].filter((r) => {
      const [minRaw, maxRaw] = r.value.split("-");
      const min = Number(minRaw || 0);
      const max = maxRaw === "" || maxRaw === undefined ? Infinity : Number(maxRaw);
      return maxPrice >= min || min === 0;
    });

    return {
      jewelleryTypes: unique(source.map((p) => p.jewelleryType)),
      metals: unique(source.flatMap((p) => [p.metal, ...(p.availableMetals ?? [])])),
      gemstones: unique(source.map((p) => p.gemstone)),
      occasions: unique(source.map((p) => p.occasion)),
      priceRanges: ranges,
      hasInStock: source.some((p) => p.inStock),
      hasOutOfStock: source.some((p) => !p.inStock),
    };
  }, [products, lockedCategory]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const result = products.filter((p) => {
      if (lockedCategory && p.jewelleryType !== lockedCategory) return false;
      if (filters.jewelleryType.length && !filters.jewelleryType.includes(p.jewelleryType)) return false;
      if (!matchesPrice(p.price, filters.priceRange)) return false;
      if (filters.gemstone.length && !filters.gemstone.includes(p.gemstone)) return false;
      if (filters.metal.length && !filters.metal.includes(p.metal) && !(p.availableMetals ?? []).some((m) => filters.metal.includes(m))) return false;
      if (filters.occasion.length && !filters.occasion.includes(p.occasion)) return false;
      if (filters.availability.length) {
        const stockLabel = p.inStock ? "In Stock" : "Out of Stock";
        if (!filters.availability.includes(stockLabel)) return false;
      }
      if (q) {
        const hay = `${p.name} ${p.category} ${p.gemstone} ${p.metal} ${p.occasion} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    result.sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "newest") return String(b.id).localeCompare(String(a.id), undefined, { numeric: true });
      // featured: bestsellers/high rating first, then in-stock
      const score = (p: Product) => (p.badge === "Bestseller" ? 4 : 0) + (p.badge === "New" ? 2 : 0) + (p.inStock ? 1 : 0) + (p.rating ?? 0) / 10;
      return score(b) - score(a);
    });
    return result;
  }, [products, filters, sort, lockedCategory, query]);

  const shown = filtered.slice(0, visible);
  const canLoadMore = visible < filtered.length;
  const activeFilterCount =
    (lockedCategory ? 0 : filters.jewelleryType.length) +
    (filters.priceRange ? 1 : 0) +
    filters.metal.length +
    filters.availability.length +
    filters.gemstone.length +
    filters.occasion.length;

  return (
    <section className="bg-background">
      <div className="border-b border-border bg-background-secondary">
        <Container className="py-10 sm:py-14">
          <Breadcrumbs
            className="mb-6"
            items={[
              { label: "Home", href: "/" },
              { label: "Jewellery", href: "/products" },
              ...(lockedCategory && lockedCategory !== title ? [{ label: title }] : lockedCategory ? [{ label: lockedCategory }] : []),
              ...(!lockedCategory && title !== "All Jewellery" ? [{ label: title }] : []),
            ]}
          />
          <p className="text-eyebrow font-medium tracking-eyebrow text-accent-text uppercase">The Devarts Collection</p>
          <h1 className="mt-4 font-display text-display-sm tracking-display text-foreground sm:text-[3.25rem]">{title}</h1>
          <p className="mt-4 max-w-2xl text-body leading-8 text-muted sm:text-body-lg">{description}</p>
        </Container>
      </div>

      <Container className="py-10 sm:py-14">
        <div className="flex flex-col gap-4 border-y border-border py-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setMobileFilters(true)}
              className="inline-flex items-center border border-border bg-surface px-4 py-2.5 text-caption font-medium tracking-label text-foreground uppercase transition hover:border-accent-strong lg:hidden"
            >
              Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
            </button>
            <p className="text-body-sm text-muted">
              Showing <span className="text-foreground">{shown.length}</span> of{" "}
              <span className="text-foreground">{filtered.length}</span> piece{filtered.length !== 1 ? "s" : ""}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="block">
              <span className="sr-only">Search within collection</span>
              <input
                value={query}
                onChange={(e) => { setQuery(e.target.value); setVisible(12); }}
                placeholder="Search within collection"
                className="w-full border border-border bg-surface px-4 py-2.5 text-body-sm text-foreground outline-none transition focus:border-accent-strong sm:w-64"
                aria-label="Search products"
                type="search"
              />
            </label>
            <label className="flex items-center gap-3 text-body-sm text-muted">
              <span className="whitespace-nowrap">Sort by</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="border border-border bg-surface px-3 py-2.5 text-body-sm text-foreground outline-none transition focus:border-accent-strong"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[280px_1fr]">
          <div className="hidden lg:block">
            <FilterSidebar
              filters={filters}
              options={filterOptions}
              lockedCategory={lockedCategory}
              onChange={(next) => { setFilters(next); setVisible(12); }}
            />
          </div>

          <div>
            {shown.length ? (
              <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
                {shown.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={(p) => {
                      const full = products.find((x) => x.id === p.id);
                      if (full) setQuickView(full);
                    }}
                  />
                ))}
              </div>
            ) : (
              <div className="border border-border bg-surface px-6 py-16 text-center shadow-card">
                <p className="font-display text-3xl tracking-display text-foreground">No pieces match your selection</p>
                <p className="mx-auto mt-3 max-w-md text-body-sm leading-7 text-muted">
                  Try adjusting or clearing filters to discover more jewellery.
                </p>
                <button
                  type="button"
                  onClick={() => { setFilters({ ...defaultFilters, jewelleryType: lockedCategory ? [lockedCategory] : [] }); setQuery(""); setVisible(12); }}
                  className="mt-6 border border-foreground px-6 py-3 text-caption font-medium tracking-label text-foreground uppercase transition hover:bg-foreground hover:text-on-dark"
                >
                  Clear filters
                </button>
              </div>
            )}

            {canLoadMore ? (
              <div className="mt-14 text-center">
                <button
                  type="button"
                  onClick={() => setVisible((v) => v + 9)}
                  className="border border-foreground px-10 py-4 text-caption font-medium tracking-label text-foreground uppercase transition hover:bg-foreground hover:text-on-dark"
                >
                  Load more
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </Container>

      {mobileFilters ? (
        <div className="fixed inset-0 z-[var(--z-modal)] bg-overlay/40 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <div className="absolute inset-y-0 left-0 w-full max-w-md overflow-auto bg-surface p-6 shadow-overlay">
            <div className="mb-4 flex items-center justify-between border-b border-border pb-4">
              <p className="text-eyebrow font-medium tracking-label text-muted uppercase">Refine</p>
              <button type="button" onClick={() => setMobileFilters(false)} className="text-body-sm text-muted underline underline-offset-4">Close</button>
            </div>
            <FilterSidebar
              filters={filters}
              options={filterOptions}
              lockedCategory={lockedCategory}
              onChange={(next) => { setFilters(next); setVisible(12); }}
            />
            <button type="button" onClick={() => setMobileFilters(false)} className="mt-6 w-full bg-foreground px-6 py-3.5 text-caption font-medium tracking-label text-on-dark uppercase">
              Show results
            </button>
          </div>
        </div>
      ) : null}

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </section>
  );
}
