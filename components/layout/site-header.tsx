"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useStore } from "@/components/store/store-provider";
import { Container } from "@/components/ui/container";
import {
  BagIcon,
  ChevronDownIcon,
  CloseIcon,
  HeartIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
} from "@/components/ui/icons";
import {
  Badge,
  Button,
  ButtonLink,
  IconButton,
  IconButtonLink,
  Modal,
} from "@/components/ui/design-system";
import {
  eyebrowClass,
  focusRing,
  luxuryTransition,
} from "@/components/ui/design-system/styles";
import { mainNavigation, type NavItem } from "@/lib/navigation";

type MenuState = string | null;

function CounterBadge({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <span
      aria-hidden="true"
      className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-foreground"
    >
      {count > 99 ? "99+" : count}
    </span>
  );
}

function HeaderActionLink({
  href,
  label,
  icon,
  count = 0,
  className = "",
}: {
  href: string;
  label: string;
  icon: ReactNode;
  count?: number;
  className?: string;
}) {
  return (
    <IconButtonLink
      href={href}
      label={`${label}, ${count} items`}
      variant="ghost"
      size="sm"
      className={`relative ${className}`.trim()}
    >
      {icon}
      <CounterBadge count={count} />
    </IconButtonLink>
  );
}

function MegaMenu({
  item,
  open,
  id,
  labelledBy,
  onNavigate,
}: {
  item: NavItem;
  open: boolean;
  id: string;
  labelledBy: string;
  onNavigate: () => void;
}) {
  if (!item.columns?.length && !item.featured) return null;

  return (
    <div
      id={id}
      role="region"
      aria-labelledby={labelledBy}
      aria-hidden={!open}
      className={[
        "absolute inset-x-0 top-full z-[var(--z-overlay)] border-b border-border bg-surface/98 shadow-overlay backdrop-blur-sm",
        "transition duration-[var(--duration-base)] ease-luxury",
        open
          ? "visible translate-y-0 opacity-100 pointer-events-auto"
          : "invisible -translate-y-1 opacity-0 pointer-events-none",
      ].join(" ")}
    >
      <Container className="py-8 lg:py-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr_280px] lg:gap-10">
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-2">
            {item.columns?.map((column) => (
              <div key={column.title}>
                <p className={eyebrowClass}>{column.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.label}-${link.href}`}>
                      <Link
                        href={link.href}
                        onClick={onNavigate}
                        className={`inline-flex py-0.5 text-body-sm text-muted ${luxuryTransition} hover:text-accent-text ${focusRing}`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {item.featured ? (
            <Link
              href={item.featured.href}
              onClick={onNavigate}
              className={`group/feature block ${focusRing}`}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-control border border-border bg-surface-muted">
                <Image
                  src={item.featured.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 280px, 100vw"
                  className="object-cover transition duration-[var(--duration-reveal)] ease-luxury group-hover/feature:scale-[1.03]"
                />
                <Badge variant="dark" className="absolute left-4 top-4">
                  Featured
                </Badge>
              </div>
              <p className="mt-4 font-display text-card-title tracking-display text-foreground">
                {item.featured.title}
              </p>
              <p className="mt-2 text-body-sm text-muted">{item.featured.description}</p>
              <span className="mt-3 inline-flex items-center gap-2 text-caption font-medium tracking-label text-accent-text uppercase">
                Discover
                <span aria-hidden="true">&rarr;</span>
              </span>
            </Link>
          ) : null}
        </div>
      </Container>
    </div>
  );
}

function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const term = query.trim();
    router.push(term ? `/products?q=${encodeURIComponent(term)}` : "/products");
    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Search Devarts"
      description="Find the piece that feels like yours."
      size="md"
    >
      <form onSubmit={handleSubmit} className="flex items-center gap-3 border-b border-border pb-4">
        <SearchIcon className="h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
        <label htmlFor="site-search" className="sr-only">
          Search products
        </label>
        <input
          id="site-search"
          data-autofocus
          name="q"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search rings, necklaces, bracelets..."
          className="w-full bg-transparent text-body-lg text-foreground outline-none placeholder:text-muted"
        />
        <Button type="submit" variant="secondary" size="sm">
          Search
        </Button>
      </form>

      <div className="mt-8">
        <p className={eyebrowClass}>Popular searches</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {[
            { label: "Rings", href: "/products/rings" },
            { label: "Earrings", href: "/products/earrings" },
            { label: "Necklaces", href: "/products/necklaces" },
            { label: "Bracelets", href: "/products/bracelets" },
            { label: "Wedding", href: "/products/wedding-jewellery" },
          ].map((term) => (
            <Link
              key={term.label}
              href={term.href}
              onClick={onClose}
              className={`border border-border px-4 py-2 text-body-sm text-muted ${luxuryTransition} hover:border-accent-strong hover:text-accent-text`}
            >
              {term.label}
            </Link>
          ))}
        </div>
      </div>
    </Modal>
  );
}

function MobileMenu({
  open,
  activeSection,
  onSectionChange,
  onClose,
}: {
  open: boolean;
  activeSection: MenuState;
  onSectionChange: (section: MenuState) => void;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div
      id="mobile-menu"
      className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-border bg-surface md:hidden"
    >
      <Container className="py-5 sm:py-6">
        <nav aria-label="Mobile navigation">
          <ul className="space-y-1">
            {mainNavigation.map((item) => {
              const hasMenu = Boolean(item.columns?.length || item.featured);
              const sectionKey = `mobile-${item.label}`;
              const expanded = activeSection === sectionKey;

              return (
                <li key={item.label} className="border-b border-border/70 py-1">
                  <div className="flex min-h-12 items-center justify-between gap-4">
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={`flex-1 py-3 font-display text-[1.3rem] tracking-display text-foreground ${focusRing}`}
                    >
                      {item.label}
                    </Link>
                    {hasMenu ? (
                      <IconButton
                        label={`${expanded ? "Hide" : "Show"} ${item.label} links`}
                        variant="ghost"
                        size="sm"
                        aria-expanded={expanded}
                        aria-controls={`${sectionKey}-panel`}
                        onClick={() => onSectionChange(expanded ? null : sectionKey)}
                      >
                        <ChevronDownIcon
                          className={`h-4 w-4 transition duration-[var(--duration-base)] ease-luxury ${
                            expanded ? "rotate-180" : ""
                          }`}
                        />
                      </IconButton>
                    ) : null}
                  </div>

                  {hasMenu && expanded ? (
                    <div id={`${sectionKey}-panel`} className="mb-4 mt-1 grid gap-5">
                      {item.columns?.map((column) => (
                        <div key={column.title}>
                          <p className={eyebrowClass}>{column.title}</p>
                          <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
                            {column.links.map((link) => (
                              <li key={`${column.title}-${link.label}-${link.href}`}>
                                <Link
                                  href={link.href}
                                  onClick={onClose}
                                  className={`block py-1.5 text-body-sm text-muted ${luxuryTransition} hover:text-accent-text ${focusRing}`}
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      {item.featured ? (
                        <Link
                          href={item.featured.href}
                          onClick={onClose}
                          className={`flex items-center gap-3 text-body-sm text-accent-text ${focusRing}`}
                        >
                          <span className="relative h-16 w-14 overflow-hidden rounded-control border border-border bg-surface-muted">
                            <Image
                              src={item.featured.image}
                              alt=""
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          </span>
                          <span>{item.featured.title}</span>
                        </Link>
                      ) : null}
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>

          <div className="mt-6 grid gap-3">
            <ButtonLink href="/account" variant="secondary" onClick={onClose}>
              My account
            </ButtonLink>
            <ButtonLink href="/wishlist" variant="ghost" onClick={onClose}>
              Wishlist
            </ButtonLink>
            <ButtonLink href="/cart" variant="ghost" onClick={onClose}>
              Shopping bag
            </ButtonLink>
          </div>
        </nav>
      </Container>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const { wishlist, cartCount } = useStore();
  const [navigationState, setNavigationState] = useState({
    pathname,
    searchOpen: false,
    mobileOpen: false,
    activeMenu: null as MenuState,
    mobileSection: null as MenuState,
  });
  const [scrolled, setScrolled] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const lastScrollY = useRef(0);

  if (navigationState.pathname !== pathname) {
    setNavigationState((current) => ({
      ...current,
      pathname,
      searchOpen: false,
      mobileOpen: false,
      activeMenu: null,
      mobileSection: null,
    }));
  }

  const { searchOpen, mobileOpen, activeMenu, mobileSection } = navigationState;
  const setSearchOpen = (value: boolean) =>
    setNavigationState((current) => ({ ...current, searchOpen: value }));
  const setMobileOpen = (value: boolean | ((current: boolean) => boolean)) =>
    setNavigationState((current) => ({
      ...current,
      mobileOpen: typeof value === "function" ? value(current.mobileOpen) : value,
    }));
  const setActiveMenu = (value: MenuState) =>
    setNavigationState((current) => ({ ...current, activeMenu: value }));
  const setMobileSection = (value: MenuState) =>
    setNavigationState((current) => ({ ...current, mobileSection: value }));

  useEffect(() => {
    function handleScroll() {
      const current = window.scrollY;
      const previous = lastScrollY.current;
      setScrolled(current > 12);

      if (searchOpen || mobileOpen || activeMenu) {
        setHeaderHidden(false);
        lastScrollY.current = current;
        return;
      }

      if (current > 160 && current > previous + 4) {
        setHeaderHidden(true);
      } else if (current < previous - 4) {
        setHeaderHidden(false);
      }
      lastScrollY.current = current;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [searchOpen, mobileOpen, activeMenu]);

  useEffect(() => {
    if (!mobileOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <div className="bg-foreground text-on-dark">
        <Container className="flex min-h-9 items-center justify-center py-2 text-center">
          <p className="text-[11px] font-medium tracking-[0.18em] uppercase sm:text-eyebrow">
            Complimentary insured shipping on qualifying orders &middot; Certified natural gemstones
          </p>
        </Container>
      </div>

      <header
        className={[
          "sticky top-0 z-[var(--z-header)] border-b border-border bg-surface/96 backdrop-blur",
          "transition-[transform,box-shadow] duration-[var(--duration-base)] ease-luxury",
          scrolled ? "shadow-card" : "",
          headerHidden ? "-translate-y-full" : "translate-y-0",
        ]
          .filter(Boolean)
          .join(" ")}
        onMouseLeave={() => setActiveMenu(null)}
      >
        <Container>
          <div className="grid min-h-[76px] grid-cols-[1fr_auto_1fr] items-center gap-4 py-2">
            <div className="flex items-center gap-1 md:gap-2">
              <IconButton
                label={mobileOpen ? "Close menu" : "Open menu"}
                variant="ghost"
                size="sm"
                className="md:hidden"
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                onClick={() => {
                  setActiveMenu(null);
                  setMobileOpen((value) => !value);
                }}
              >
                {mobileOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
              </IconButton>
              <IconButton
                label="Open search"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setActiveMenu(null);
                  setSearchOpen(true);
                }}
              >
                <SearchIcon className="h-5 w-5" />
              </IconButton>
              <button
                type="button"
                onClick={() => {
                  setActiveMenu(null);
                  setSearchOpen(true);
                }}
                className={`hidden items-center gap-2 px-2 py-2 text-[12px] tracking-[0.1em] text-muted uppercase md:inline-flex ${luxuryTransition} hover:text-foreground ${focusRing}`}
              >
                Search
              </button>
            </div>

            <Link
              href="/"
              aria-label="DEVARTS home"
              onClick={() => {
                setMobileOpen(false);
                setActiveMenu(null);
              }}
              className={`inline-flex items-center gap-3 justify-self-center ${focusRing}`}
            >
              <span className="relative hidden h-9 w-9 overflow-hidden rounded-control border border-border bg-surface-muted sm:block">
                <Image src="/icon.svg" alt="" fill sizes="36px" className="object-cover" />
              </span>
              <span className="font-display text-[2rem] leading-none tracking-display text-foreground sm:text-display-sm">
                DEVARTS
              </span>
            </Link>

            <div className="flex items-center justify-end gap-1 md:gap-2">
              <IconButtonLink
                href="/account"
                label="Account"
                variant="ghost"
                size="sm"
                className="hidden sm:inline-flex"
              >
                <UserIcon className="h-5 w-5" />
              </IconButtonLink>
              <HeaderActionLink
                href="/wishlist"
                label="Wishlist"
                icon={<HeartIcon className="h-5 w-5" />}
                count={wishlist.length}
              />
              <HeaderActionLink
                href="/cart"
                label="Shopping bag"
                icon={<BagIcon className="h-5 w-5" />}
                count={cartCount}
              />
            </div>
          </div>

          <nav
            aria-label="Main navigation"
            className="hidden border-t border-border/80 md:block"
            onKeyDown={(event) => {
              if (event.key === "Escape") setActiveMenu(null);
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                setActiveMenu(null);
              }
            }}
          >
            <ul className="flex items-center justify-center gap-x-6 lg:gap-x-8">
              {mainNavigation.map((item) => {
                const hasMenu = Boolean(item.columns?.length || item.featured);
                const menuId = `mega-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
                const triggerId = `nav-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
                const open = activeMenu === item.label;
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);

                return (
                  <li
                    key={item.label}
                    className="static"
                    onMouseEnter={() => setActiveMenu(hasMenu ? item.label : null)}
                  >
                    <div className="flex items-center gap-0.5 py-3">
                      <Link
                        id={triggerId}
                        href={item.href}
                        onFocus={() => setActiveMenu(hasMenu ? item.label : null)}
                        onClick={() => setActiveMenu(null)}
                        aria-haspopup={hasMenu ? "true" : undefined}
                        aria-expanded={hasMenu ? open : undefined}
                        aria-controls={hasMenu ? menuId : undefined}
                        className={[
                          "relative whitespace-nowrap py-1 text-[12px] font-medium tracking-[0.14em] uppercase",
                          luxuryTransition,
                          focusRing,
                          open || isActive
                            ? "text-foreground"
                            : "text-muted hover:text-foreground",
                        ].join(" ")}
                      >
                        {item.label}
                        <span
                          aria-hidden="true"
                          className={[
                            "absolute -bottom-3 left-0 h-px w-full bg-accent transition-opacity duration-[var(--duration-base)] ease-luxury",
                            open || isActive ? "opacity-100" : "opacity-0",
                          ].join(" ")}
                        />
                      </Link>
                      {hasMenu ? (
                        <button
                          type="button"
                          aria-label={`${open ? "Close" : "Open"} ${item.label} menu`}
                          aria-expanded={open}
                          aria-controls={menuId}
                          onClick={() => setActiveMenu(open ? null : item.label)}
                          className={`inline-flex items-center justify-center p-1 text-muted ${luxuryTransition} ${focusRing} hover:text-foreground`}
                        >
                          <ChevronDownIcon
                            className={`h-3.5 w-3.5 transition-transform duration-[var(--duration-base)] ease-luxury ${
                              open ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      ) : null}
                    </div>

                    {hasMenu ? (
                      <MegaMenu
                        item={item}
                        open={open}
                        id={menuId}
                        labelledBy={triggerId}
                        onNavigate={() => setActiveMenu(null)}
                      />
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </nav>
        </Container>

        <MobileMenu
          open={mobileOpen}
          activeSection={mobileSection}
          onSectionChange={setMobileSection}
          onClose={() => setMobileOpen(false)}
        />
      </header>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
