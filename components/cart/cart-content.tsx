"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useStore } from "@/components/store/store-provider";
import { products as mockProducts } from "@/lib/data/products";
import { formatCurrency } from "@/lib/utils";
import { formatSelection, getOriginalUnitPrice } from "@/lib/pricing";
import type { CartItem, Gemstone, MetalType, Product } from "@/types/product";

const FALLBACK_SHIPPING_THRESHOLD = 50000;
const FALLBACK_SHIPPING_FEE = 499;

function OptionButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`border px-3 py-2 text-xs font-medium tracking-[0.08em] uppercase transition ${
        active ? "border-foreground bg-foreground text-on-dark" : "border-border bg-surface text-foreground hover:border-accent-strong"
      }`}
    >
      {children}
    </button>
  );
}

function EditCartModal({ item, onClose }: { item: CartItem & { product: Product }; onClose: () => void }) {
  const { updateCartItem } = useStore();
  const p = item.product;
  const isRing = p.category === "Rings" || p.category === "Engagement Rings";
  const [metal, setMetal] = useState<MetalType>(item.selection.metal);
  const [gemstone, setGemstone] = useState<Gemstone>(item.selection.gemstone);
  const [gemstoneSize, setGemstoneSize] = useState(item.selection.gemstoneSize);
  const [ringSize, setRingSize] = useState(item.selection.ringSize ?? p.ringSizes?.[2] ?? "US 7");
  const [quantity, setQuantity] = useState(item.quantity);

  const save = () => {
    updateCartItem(item.key, {
      quantity,
      selection: { metal, gemstone, gemstoneSize, ...(isRing ? { ringSize } : {}) },
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center bg-overlay/50 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Edit cart item">
      <div className="w-full max-w-2xl rounded-card border border-border bg-surface p-6 shadow-overlay sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-eyebrow tracking-eyebrow text-accent-text uppercase">Edit selection</p>
            <h2 className="mt-2 font-display text-3xl tracking-display text-foreground">{p.name}</h2>
          </div>
          <button type="button" onClick={onClose} className="text-body-sm text-muted hover:text-foreground">Close</button>
        </div>

        <div className="mt-6 space-y-5">
          {(p.availableMetals ?? []).length ? <div><p className="text-caption tracking-label text-muted uppercase">Material</p><div className="mt-2 flex flex-wrap gap-2">{(p.availableMetals ?? []).map((o) => <OptionButton key={o} active={metal === o} onClick={() => setMetal(o)}>{o}</OptionButton>)}</div></div> : null}
          {(p.availableGemstones ?? []).length ? <div><p className="text-caption tracking-label text-muted uppercase">Gemstone</p><div className="mt-2 flex flex-wrap gap-2">{(p.availableGemstones ?? []).map((o) => <OptionButton key={o} active={gemstone === o} onClick={() => setGemstone(o)}>{o}</OptionButton>)}</div></div> : null}
          {(p.gemstoneSizes ?? []).length ? <div><p className="text-caption tracking-label text-muted uppercase">Gemstone size</p><div className="mt-2 flex flex-wrap gap-2">{(p.gemstoneSizes ?? []).map((o) => <OptionButton key={o} active={gemstoneSize === o} onClick={() => setGemstoneSize(o)}>{o}</OptionButton>)}</div></div> : null}
          {isRing && (p.ringSizes ?? []).length ? <div><p className="text-caption tracking-label text-muted uppercase">Ring size</p><div className="mt-2 flex flex-wrap gap-2">{(p.ringSizes ?? []).map((o) => <OptionButton key={o} active={ringSize === o} onClick={() => setRingSize(o)}>{o}</OptionButton>)}</div></div> : null}
          <div>
            <p className="text-caption tracking-label text-muted uppercase">Quantity</p>
            <div className="mt-2 inline-flex items-center border border-border">
              <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="h-10 w-10 hover:bg-surface-muted" aria-label="Decrease quantity">−</button>
              <span className="flex h-10 w-12 items-center justify-center text-sm">{quantity}</span>
              <button type="button" onClick={() => setQuantity((q) => Math.min(10, q + 1))} className="h-10 w-10 hover:bg-surface-muted" aria-label="Increase quantity">+</button>
            </div>
          </div>
        </div>

        <div className="mt-8 flex gap-3">
          <button type="button" onClick={save} className="flex-1 bg-foreground px-6 py-4 text-caption font-medium tracking-label text-on-dark uppercase hover:bg-accent-strong">Save changes</button>
          <button type="button" onClick={onClose} className="border border-border px-6 py-4 text-caption font-medium tracking-label text-foreground uppercase hover:border-accent-strong">Cancel</button>
        </div>
      </div>
    </div>
  );
}

export function CartContent({ products = mockProducts }: { products?: Product[] }) {
  function findProduct(id: string) {
    return products.find((p) => p.id === id);
  }
  const { cart, removeFromCart, updateCartQuantity, isLoaded } = useStore();
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [quote, setQuote] = useState<any>(null);
  const [quoteLoading, setQuoteLoading] = useState(false);

  const items = useMemo(
    () =>
      cart
        .map((item) => {
          const product = findProduct(item.productId);
          if (!product) return null;
          return { ...item, product };
        })
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [cart, products],
  );

  const payloadItems = useMemo(
    () => items.map((item) => ({ productId: item.productId, quantity: item.quantity, selection: item.selection })),
    [items],
  );

  useEffect(() => {
    let cancelled = false;
    async function run() {
      if (!payloadItems.length) { setQuote(null); return; }
      setQuoteLoading(true);
      try {
        const res = await fetch("/api/checkout/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items: payloadItems }) });
        const data = await res.json();
        if (!cancelled && res.ok) setQuote(data.quote);
      } catch {
        // keep local estimate fallback
      } finally {
        if (!cancelled) setQuoteLoading(false);
      }
    }
    if (isLoaded) run();
    return () => { cancelled = true; };
  }, [isLoaded, payloadItems]);

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const productDiscount = items.reduce((sum, item) => {
    const original = getOriginalUnitPrice(item.product, item.selection);
    return sum + Math.max(0, (original ?? item.unitPrice) - item.unitPrice) * item.quantity;
  }, 0);
  const shipping = quote?.shipping ?? (subtotal >= FALLBACK_SHIPPING_THRESHOLD ? 0 : FALLBACK_SHIPPING_FEE);
  const couponDiscount = Number(quote?.couponDiscount ?? 0);
  const total = quote?.total ?? Math.max(0, subtotal - couponDiscount + shipping);
  const editingItem = items.find((item) => item.key === editingKey) ?? null;

  if (isLoaded && !items.length) {
    return (
      <div className="mt-12 border border-border bg-surface p-10 text-center shadow-card">
        <p className="font-display text-3xl tracking-display text-foreground">Your bag is empty</p>
        <p className="mt-3 text-body-sm leading-7 text-muted">Discover timeless pieces crafted for every occasion.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/products" className="inline-flex bg-foreground px-6 py-4 text-caption font-medium tracking-label text-on-dark uppercase transition hover:bg-accent-strong">
            Explore Jewellery
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          {items.map((item) => (
            <article key={item.key} className="grid gap-6 border-b border-border pb-6 sm:grid-cols-[140px_1fr]">
              <Link href={`/products/${item.product.slug}`} className="relative block aspect-square overflow-hidden rounded-control bg-surface-muted border border-border">
                <Image src={item.product.image} alt={item.product.name} fill sizes="140px" className="object-cover" />
              </Link>
              <div className="flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
                  <div>
                    <p className="text-caption tracking-label text-muted uppercase">{item.product.category}</p>
                    <Link href={`/products/${item.product.slug}`} className="mt-1 block font-display text-2xl tracking-display text-foreground hover:text-accent-text">
                      {item.product.name}
                    </Link>
                    <p className="mt-2 text-body-sm leading-6 text-muted">{formatSelection(item.selection)}</p>
                    <p className="mt-2 text-body-sm text-muted">Unit price: <span className="text-foreground">{formatCurrency(item.unitPrice)}</span></p>
                    {!item.product.inStock ? <p className="mt-2 text-body-sm text-danger">This item is currently unavailable.</p> : null}
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-body font-medium text-foreground">{formatCurrency(item.unitPrice * item.quantity)}</p>
                    {getOriginalUnitPrice(item.product, item.selection) ? (
                      <p className="text-body-sm text-muted line-through">{formatCurrency((getOriginalUnitPrice(item.product, item.selection) ?? 0) * item.quantity)}</p>
                    ) : null}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <div className="inline-flex items-center border border-border bg-surface">
                    <button type="button" onClick={() => updateCartQuantity(item.key, item.quantity - 1)} className="h-10 w-10 text-foreground hover:bg-surface-muted" aria-label="Decrease quantity">−</button>
                    <span className="flex h-10 w-12 items-center justify-center text-sm">{item.quantity}</span>
                    <button type="button" onClick={() => updateCartQuantity(item.key, item.quantity + 1)} className="h-10 w-10 text-foreground hover:bg-surface-muted" aria-label="Increase quantity">+</button>
                  </div>
                  <button type="button" onClick={() => setEditingKey(item.key)} className="text-caption tracking-label text-muted uppercase transition hover:text-foreground">Edit</button>
                  <button type="button" onClick={() => removeFromCart(item.key)} className="text-caption tracking-label text-muted uppercase transition hover:text-foreground">Remove</button>
                </div>
              </div>
            </article>
          ))}
          <div>
            <Link href="/products" className="inline-flex items-center border border-border px-5 py-3 text-caption font-medium tracking-label text-foreground uppercase transition hover:border-accent-strong">
              Continue Shopping
            </Link>
          </div>
        </div>

        <aside className="h-fit rounded-card border border-border bg-surface-muted/30 p-6 shadow-card lg:sticky lg:top-32">
          <p className="text-eyebrow font-medium tracking-eyebrow text-accent-text uppercase">Order Summary</p>
          <div className="mt-6 space-y-4 text-body-sm">
            <div className="flex justify-between gap-4"><span className="text-muted">Subtotal</span><span className="text-foreground">{formatCurrency(subtotal)}</span></div>
            <div className="flex justify-between gap-4"><span className="text-muted">Product savings</span><span className="text-foreground">{productDiscount > 0 ? `- ${formatCurrency(productDiscount)}` : formatCurrency(0)}</span></div>
            {couponDiscount > 0 ? <div className="flex justify-between gap-4"><span className="text-muted">Coupon discount</span><span className="text-foreground">- {formatCurrency(couponDiscount)}</span></div> : null}
            <div className="flex justify-between gap-4"><span className="text-muted">Shipping</span><span className="text-foreground">{shipping === 0 ? "Complimentary" : formatCurrency(shipping)}</span></div>
            <div className="flex justify-between gap-4 border-t border-border pt-4 text-body"><span className="text-foreground">Estimated total</span><span className="font-medium text-foreground">{formatCurrency(total)}</span></div>
          </div>
          <p className="mt-4 text-caption leading-6 text-muted">
            {quoteLoading ? "Updating totals..." : "Shipping and final totals are confirmed securely at checkout."}
          </p>
          <Link href="/checkout" className="mt-6 block w-full bg-foreground px-6 py-4 text-center text-caption font-medium tracking-label text-on-dark uppercase transition hover:bg-accent-strong">
            Proceed to Checkout
          </Link>
          <p className="mt-4 text-caption leading-6 text-muted">Selected material, gemstone, size, and quantity are preserved for each item.</p>
        </aside>
      </div>
      {editingItem ? <EditCartModal item={editingItem} onClose={() => setEditingKey(null)} /> : null}
    </>
  );
}
