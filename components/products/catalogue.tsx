"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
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

const BASE_SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
] as const;

const PAGE_SIZE = 12;
const LOAD_MORE_SIZE = 9;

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

function parseList(value: string | null) {
  if (!value) return [];
  return value.split(",").map((v) => v.trim()).filter(Boolean);
}

function sameList(a: string[], b: string[]) {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

function filtersEqual(a: Filters, b: Filters) {
  return (
    sameList(a.jewelleryType, b.jewelleryType) &&
    a.priceRange === b.priceRange &&
    sameList(a.gemstone, b.gemstone) &&
    sameList(a.metal, b.metal) &&
    sameList(a.occasion, b.occasion) &&
    sameList(a.availability, b.availability)
  );
}

function parseFiltersFromParams(params: URLSearchParams, lockedCategory?: string, initialJewelleryType?: string): Filters {
  const jewelleryType = lockedCategory
    ? [lockedCategory]
    : parseList(params.get("type")).length
      ? parseList(params.get("type"))
      : initialJewelleryType
        ? [initialJewelleryType]
        : [];
  return {
    jewelleryType,
    priceRange: params.get("price") || "",
    gemstone: parseList(params.get("gemstone")),
    metal: parseList(params.get("metal")),
    occasion: parseList(params.get("occasion")),
    availability: parseList(params.get("availability")),
  };
}

function filtersToParams(filters: Filters, lockedCategory?: string) {
  const params: Record<string, string> = {};
  if (!lockedCategory && filters.jewelleryType.length) params.type = filters.jewelleryType.join(",");
  if (filters.priceRange) params.price = filters.priceRange;
  if (filters.gemstone.length) params.gemstone = filters.gemstone.join(",");
  if (filters.metal.length) params.metal = filters.metal.join(",");
  if (filters.occasion.length) params.occasion = filters.occasion.join(",");
  if (filters.availability.length) params.availability = filters.availability.join(",");
  return params;
}

export function Catalogue({
  products,
  title,
  description,
  lockedCategory,
  initialJewelleryType,
  initialQuery = "",
}: CatalogueProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchParamsString = searchParams.toString();

  const urlQuery = searchParams.get("q") ?? initialQuery;
  const urlSort = searchParams.get("sort") || "featured";
  const urlVisible = Math.max(PAGE_SIZE, Number(searchParams.get("show") || PAGE_SIZE) || PAGE_SIZE);
  const urlFilters = useMemo(
    () => parseFiltersFromParams(new URLSearchParams(searchParamsString), lockedCategory, initialJewelleryType),
    [searchParamsString, lockedCategory, initialJewelleryType],
  );

  const [queryInput, setQueryInput] = useState(urlQuery);
  const [debouncedQuery, setDebouncedQuery] = useState(urlQuery);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [mobileFilters, setMobileFilters] = useState(false);
  const [mobileDraft, setMobileDraft] = useState<Filters>(urlFilters);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const loadMoreTimer = useRef<number | null>(null);

  // Keep input in sync with URL (back/forward/refresh/external links).
  useEffect(() => {
    setQueryInput(urlQuery);
    setDebouncedQuery(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    if (!mobileFilters) setMobileDraft(urlFilters);
  }, [mobileFilters, urlFilters]);

  useEffect(() => {
    const t = window.setTimeout(() => setDebouncedQuery(queryInput), 350);
    return () => window.clearTimeout(t);
  }, [queryInput]);

  useEffect(() => {
    return () => {
      if (loadMoreTimer.current) window.clearTimeout(loadMoreTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!mobileFilters) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileFilters(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileFilters]);

  const replaceParams = (updates: Record<string, string | null | undefined>, resetVisible = false) => {
    const params = new URLSearchParams(searchParamsString);
    for (const [key, value] of Object.entries(updates)) {
      if (value === null || value === undefined || value === "") params.delete(key);
      else params.set(key, value);
    }
    if (resetVisible) params.delete("show");
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  // Sync debounced search to URL.
  useEffect(() => {
    const normalized = debouncedQuery.trim();
    if (normalized === (searchParams.get("q") ?? "")) return;
    replaceParams({ q: normalized || null }, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery, pathname, router, searchParamsString]);

  const sortOptions = useMemo(() => {
    const hasRatings = products.some((p) => Number(p.rating ?? 0) > 0 || Number(p.reviewCount ?? 0) > 0);
    return hasRatings ? [...BASE_SORT_OPTIONS, { value: "rating", label: "Customer Rating" }] : [...BASE_SORT_OPTIONS];
  }, [products]);

  const activeSort = sortOptions.some((o) => o.value === urlSort) ? urlSort : "featured";

  const filterOptions = useMemo(() => {
    const source = lockedCategory ? products.filter((p) => p.jewelleryType === lockedCategory) : products;
    const prices = source.map((p) => p.price).filter((n) => Number.isFinite(n));
    const maxPrice = prices.length ? Math.max(...prices) : 0;
    const ranges = [
      { label: "Under ₹50,000", value: "0-50000" },
      { label: "₹50,000 - ₹1,00,000", value: "50000-100000" },
      { label: "₹1,00,000 - ₹2,00,000", value: "100000-200000" },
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
    const q = (searchParams.get("q") ?? "").trim().toLowerCase();
    const result = products.filter((p) => {
      if (lockedCategory && p.jewelleryType !== lockedCategory) return false;
      if (urlFilters.jewelleryType.length && !urlFilters.jewelleryType.includes(p.jewelleryType)) return false;
      if (!matchesPrice(p.price, urlFilters.priceRange)) return false;
      if (urlFilters.gemstone.length && !urlFilters.gemstone.includes(p.gemstone)) return false;
      if (urlFilters.metal.length && !urlFilters.metal.includes(p.metal) && !(p.availableMetals ?? []).some((m) => urlFilters.metal.includes(m))) return false;
      if (urlFilters.occasion.length && !urlFilters.occasion.includes(p.occasion)) return false;
      if (urlFilters.availability.length) {
        const stockLabel = p.inStock ? "In Stock" : "Out of Stock";
        if (!urlFilters.availability.includes(stockLabel)) return false;
      }
      if (q) {
        const hay = `${p.name} ${p.category} ${p.gemstone} ${p.metal} ${p.occasion} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    result.sort((a, b) => {
      if (activeSort === "price-asc") return a.price - b.price;
      if (activeSort === "price-desc") return b.price - a.price;
      if (activeSort === "newest") return String(b.id).localeCompare(String(a.id), undefined, { numeric: true });
      if (activeSort === "rating") return (Number(b.rating ?? 0) - Number(a.rating ?? 0)) || (Number(b.reviewCount ?? 0) - Number(a.reviewCount ?? 0));
      const score = (p: Product) => (p.badge === "Bestseller" ? 4 : 0) + (p.badge === "New" ? 2 : 0) + (p.inStock ? 1 : 0) + (Number(p.rating ?? 0) / 10);
      return score(b) - score(a);
    });
    return result;
  }, [products, urlFilters, activeSort, lockedCategory, searchParams]);

  const shown = useMemo(() => {
    const seen = new Set<string>();
    const out: Product[] = [];
    for (const p of filtered) {
      const key = p.id || p.slug;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(p);
      if (out.length >= urlVisible) break;
    }
    return out;
  }, [filtered, urlVisible]);

  const canLoadMore = shown.length < filtered.length;
  const activeFilterCount =
    (lockedCategory ? 0 : urlFilters.jewelleryType.length) +
    (urlFilters.priceRange ? 1 : 0) +
    urlFilters.metal.length +
    urlFilters.availability.length +
    urlFilters.gemstone.length +
    urlFilters.occasion.length;
  const mobileDraftCount =
    (lockedCategory ? 0 : mobileDraft.jewelleryType.length) +
    (mobileDraft.priceRange ? 1 : 0) +
    mobileDraft.metal.length +
    mobileDraft.availability.length +
    mobileDraft.gemstone.length +
    mobileDraft.occasion.length;

  const activeChips: Array<{ key: keyof Filters | "q"; label: string; value?: string }> = [];
  if ((searchParams.get("q") ?? "").trim()) activeChips.push({ key: "q", label: `Search: “${(searchParams.get("q") ?? "").trim()}”` });
  if (!lockedCategory) urlFilters.jewelleryType.forEach((v) => activeChips.push({ key: "jewelleryType", label: v, value: v }));
  if (urlFilters.priceRange) {
    const found = filterOptions.priceRanges.find((r) => r.value === urlFilters.priceRange);
    activeChips.push({ key: "priceRange", label: found?.label ?? "Price" });
  }
  urlFilters.metal.forEach((v) => activeChips.push({ key: "metal", label: v, value: v }));
  urlFilters.gemstone.forEach((v) => activeChips.push({ key: "gemstone", label: v, value: v }));
  urlFilters.occasion.forEach((v) => activeChips.push({ key: "occasion", label: v, value: v }));
  urlFilters.availability.forEach((v) => activeChips.push({ key: "availability", label: v, value: v }));

  const clearAll = () => {
    setQueryInput("");
    setDebouncedQuery("");
    const base = lockedCategory ? { type: lockedCategory } : {};
    const qs = new URLSearchParams(base as any).toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const removeChip = (chip: { key: keyof Filters | "q"; value?: string }) => {
    if (chip.key === "q") {
      setQueryInput("");
      setDebouncedQuery("");
      replaceParams({ q: null }, true);
      return;
    }
    const next: Filters = { ...urlFilters };
    if (chip.key === "priceRange") next.priceRange = "";
    else {
      const arr = next[chip.key] as string[];
      (next[chip.key] as string[]) = arr.filter((v) => v !== chip.value);
    }
    replaceParams(filtersToParams(next, lockedCategory), true);
  };

  const applyFilters = (next: Filters) => replaceParams(filtersToParams(next, lockedCategory), true);
  const onDesktopFilterChange = (next: Filters) => applyFilters(next);
  const onMobileApply = () => { applyFilters(mobileDraft); setMobileFilters(false); };
  const onMobileReset = () => {
    const reset = { ...defaultFilters, jewelleryType: lockedCategory ? [lockedCategory] : [] };
    setMobileDraft(reset);
  };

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
              onClick={() => { setMobileDraft(urlFilters); setMobileFilters(true); }}
              className="inline-flex items-center border border-border bg-surface px-4 py-2.5 text-caption font-medium tracking-label text-foreground uppercase transition hover:border-accent-strong lg:hidden"
              aria-haspopup="dialog"
              aria-expanded={mobileFilters}
            >
              Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
            </button>
            <p className="text-body-sm text-muted" aria-live="polite">
              Showing <span className="text-foreground">{shown.length}</span> of{" "}
              <span className="text-foreground">{filtered.length}</span> piece{filtered.length !== 1 ? "s" : ""}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <form
              className="flex items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                setDebouncedQuery(queryInput);
                replaceParams({ q: queryInput.trim() || null }, true);
              }}
            >
              <label className="block">
                <span className="sr-only">Search within collection</span>
                <input
                  value={queryInput}
                  onChange={(e) => { setQueryInput(e.target.value); }}
                  placeholder="Search within collection"
                  className="w-full border border-border bg-surface px-4 py-2.5 text-body-sm text-foreground outline-none transition focus:border-accent-strong sm:w-64"
                  aria-label="Search products"
                  type="search"
                  name="q"
                />
              </label>
              {queryInput ? (
                <button type="button" onClick={() => { setQueryInput(""); setDebouncedQuery(""); replaceParams({ q: null }, true); }} className="px-2 py-2 text-caption tracking-label text-muted uppercase underline underline-offset-4 hover:text-foreground">
                  Clear
                </button>
              ) : null}
              <button type="submit" className="border border-border bg-surface px-3 py-2.5 text-caption font-medium tracking-label text-foreground uppercase transition hover:border-accent-strong">
                Search
              </button>
            </form>
            <label className="flex items-center gap-3 text-body-sm text-muted">
              <span className="whitespace-nowrap">Sort by</span>
              <select
                value={activeSort}
                onChange={(e) => replaceParams({ sort: e.target.value === "featured" ? null : e.target.value }, true)}
                className="border border-border bg-surface px-3 py-2.5 text-body-sm text-foreground outline-none transition focus:border-accent-strong"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {activeChips.length > 0 ? (
          <div className="mt-5 flex flex-wrap items-center gap-2" aria-label="Selected filters">
            {activeChips.map((chip, idx) => (
              <button
                key={`${chip.key}-${chip.value ?? chip.label}-${idx}`}
                type="button"
                onClick={() => removeChip(chip)}
                className="inline-flex items-center gap-2 border border-border bg-surface px-3 py-1.5 text-caption text-foreground transition hover:border-accent-strong"
                aria-label={`Remove filter ${chip.label}`}
              >
                <span>{chip.label}</span>
                <span aria-hidden="true">×</span>
              </button>
            ))}
            <button type="button" onClick={clearAll} className="ml-1 text-caption tracking-label text-accent-text uppercase underline underline-offset-4">
              Clear all
            </button>
          </div>
        ) : null}

        <div className="mt-10 grid gap-10 lg:grid-cols-[280px_1fr]">
          <div className="hidden lg:block">
            <FilterSidebar
              filters={urlFilters}
              options={filterOptions}
              lockedCategory={lockedCategory}
              onChange={onDesktopFilterChange}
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
                  { (searchParams.get("q") ?? "").trim()
                    ? `We couldn't find results for “${(searchParams.get("q") ?? "").trim()}”. Try a different search or clear filters.`
                    : "Try adjusting or clearing filters to discover more jewellery."}
                </p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="mt-6 border border-foreground px-6 py-3 text-caption font-medium tracking-label text-foreground uppercase transition hover:bg-foreground hover:text-on-dark"
                >
                  Clear filters
                </button>
              </div>
            )}

            {isLoadingMore ? (
              <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="aspect-[4/5] rounded-card bg-surface-muted" />
                    <div className="mt-4 h-3 w-24 bg-surface-muted" />
                    <div className="mt-3 h-5 w-3/4 bg-surface-muted" />
                    <div className="mt-3 h-4 w-28 bg-surface-muted" />
                  </div>
                ))}
              </div>
            ) : null}

            {canLoadMore ? (
              <div className="mt-14 text-center">
                <button
                  type="button"
                  onClick={() => {
                    if (isLoadingMore) return;
                    setIsLoadingMore(true);
                    loadMoreTimer.current = window.setTimeout(() => {
                      const next = shown.length + LOAD_MORE_SIZE;
                      replaceParams({ show: String(next) });
                      setIsLoadingMore(false);
                    }, 250);
                  }}
                  disabled={isLoadingMore}
                  className="border border-foreground px-10 py-4 text-caption font-medium tracking-label text-foreground uppercase transition hover:bg-foreground hover:text-on-dark disabled:opacity-60"
                >
                  {isLoadingMore ? "Loading..." : "Load more"}
                </button>
                <p className="mt-3 text-caption text-muted">Showing {shown.length} of {filtered.length}</p>
              </div>
            ) : filtered.length > 0 ? (
              <p className="mt-14 text-center text-caption tracking-label text-muted uppercase">You’ve viewed all {filtered.length} piece{filtered.length !== 1 ? "s" : ""}</p>
            ) : null}
          </div>
        </div>
      </Container>

      {mobileFilters ? (
        <div className="fixed inset-0 z-[var(--z-modal)] bg-overlay/40 lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <button type="button" className="absolute inset-0" aria-label="Close filters" onClick={() => setMobileFilters(false)} />
          <div className="absolute inset-y-0 left-0 flex w-full max-w-md flex-col overflow-hidden bg-surface shadow-overlay">
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <p className="text-eyebrow font-medium tracking-label text-muted uppercase">Refine{mobileDraftCount > 0 ? ` (${mobileDraftCount})` : ""}</p>
              <button type="button" onClick={() => setMobileFilters(false)} className="text-body-sm text-muted underline underline-offset-4">Close</button>
            </div>
            <div className="flex-1 overflow-auto px-6 py-2">
              <FilterSidebar
                filters={mobileDraft}
                options={filterOptions}
                lockedCategory={lockedCategory}
                onChange={setMobileDraft}
              />
            </div>
            <div className="border-t border-border bg-surface px-6 py-4">
              <div className="flex gap-3">
                <button type="button" onClick={onMobileReset} className="flex-1 border border-border px-4 py-3 text-caption font-medium tracking-label text-foreground uppercase">
                  Reset
                </button>
                <button type="button" onClick={onMobileApply} className="flex-1 bg-foreground px-4 py-3 text-caption font-medium tracking-label text-on-dark uppercase">
                  Apply filters
                </button>
              </div>
              <button type="button" onClick={() => { onMobileReset(); clearAll(); setMobileFilters(false); }} className="mt-3 w-full text-caption tracking-label text-muted uppercase underline underline-offset-4">
                Clear all
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </section>
  );
}
