"use client";

import { useCallback, useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/design-system/button";
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/container";

const heroSlides = [
  {
    src: "/images/banner/state-awards-hd-2026.png",
    alt: "Dev Arts state award recognition banner",
  },
  {
    src: "/images/banner/National award (2).png",
    alt: "Dev Arts national award recognition banner",
  },
  {
    src: "/images/banner/State Award 02-03.jpg",
    alt: "Dev Arts state award achievement banner",
  },
] as const;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = heroSlides.length;

  const goTo = useCallback((index: number) => {
    setActiveIndex((index + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((current) => (current + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((current) => (current - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % total);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [total, activeIndex]);

  return (
    <section className="border-b border-border bg-background" aria-labelledby="home-hero-heading">
      <Container className="py-10 sm:py-12 lg:py-14">
        <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          <div className="max-w-xl">
            <p className="text-eyebrow font-medium tracking-eyebrow text-accent-text uppercase">
              Award-Winning Fine Jewellery
            </p>

            <h1
              id="home-hero-heading"
              className="mt-4 max-w-xl font-display text-[2.4rem] leading-[0.96] tracking-display text-foreground sm:text-[3.25rem] lg:text-[4.25rem]"
            >
              Jewellery that
              <span className="block">lives beyond time.</span>
            </h1>

            <p className="mt-6 max-w-lg text-body leading-7 text-muted sm:text-body-lg sm:leading-8">
              Discover handcrafted diamond and gemstone jewellery by Devarts — a
              State &amp; National Award-recognised house, made for the moments you never forget.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonLink href="/products" size="lg" variant="primary" className="min-w-[180px]">
                Shop Jewellery
                <ArrowRightIcon className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/products/rings" size="lg" variant="secondary" className="min-w-[180px]">
                Shop Rings
              </ButtonLink>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-caption tracking-label text-muted uppercase">
              <span>Certified Gemstones</span>
              <span className="text-border" aria-hidden="true">|</span>
              <span>Handcrafted in India</span>
              <span className="text-border" aria-hidden="true">|</span>
              <span>Award-Winning Craft</span>
            </div>
          </div>

          <div className="relative w-full">
            <div
              className="relative w-full overflow-hidden rounded-card bg-surface-muted shadow-raised"
              aria-roledescription="carousel"
              aria-label="Hero banner images"
            >
              {heroSlides.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <div
                    key={slide.src}
                    className={[
                      "w-full transition-opacity duration-700 ease-luxury",
                      isActive ? "relative opacity-100" : "pointer-events-none absolute inset-0 opacity-0",
                    ].join(" ")}
                    aria-hidden={!isActive}
                  >
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      className="hero-image"
                      loading={index === 0 ? "eager" : "lazy"}
                      decoding="async"
                      fetchPriority={index === 0 ? "high" : "auto"}
                      draggable={false}
                    />
                  </div>
                );
              })}

              <button
                type="button"
                aria-label="Previous slide"
                onClick={goPrev}
                className="absolute left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-surface/85 text-foreground shadow-card backdrop-blur-sm transition-colors duration-[var(--duration-base)] ease-luxury hover:border-accent hover:text-accent-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                <ChevronLeftIcon className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={goNext}
                className="absolute right-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-surface/85 text-foreground shadow-card backdrop-blur-sm transition-colors duration-[var(--duration-base)] ease-luxury hover:border-accent hover:text-accent-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                <ChevronRightIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2" aria-label="Slide navigation">
              {heroSlides.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    aria-label={`Go to slide ${index + 1}`}
                    aria-pressed={isActive}
                    onClick={() => goTo(index)}
                    className={[
                      "h-2.5 rounded-full transition-all duration-[var(--duration-base)] ease-luxury focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
                      isActive ? "w-7 bg-accent" : "w-2.5 bg-border hover:bg-accent/60",
                    ].join(" ")}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
