import Image from "next/image";
import Link from "next/link";
import { NewsletterForm } from "@/components/newsletter/newsletter-form";
import { Container } from "@/components/ui/container";
import {
  FacebookIcon,
  InstagramIcon,
  PinterestIcon,
} from "@/components/ui/icons";
import {
  eyebrowClass,
  focusRing,
  iconButtonStyles,
  luxuryTransition,
} from "@/components/ui/design-system";

const aboutLinks = [
  { label: "About DEVARTS", href: "/info/our-story" },
  { label: "Our Story", href: "/info/our-story" },
  { label: "Collections", href: "/collections" },
  { label: "Gallery", href: "/gallery" },
];

const serviceLinks = [
  { label: "Contact Us", href: "/info/contact" },
  { label: "Customer Support", href: "/info/contact" },
  { label: "Shipping Policy", href: "/info/shipping" },
  { label: "Return Policy", href: "/info/returns" },
  { label: "FAQs", href: "/info/faqs" },
  { label: "Jewellery Care", href: "/info/care" },
];

const policyLinks = [
  { label: "Privacy Policy", href: "/info/privacy" },
  { label: "Terms & Conditions", href: "/info/terms" },
  { label: "Shipping Policy", href: "/info/shipping" },
  { label: "Return Policy", href: "/info/returns" },
];

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com", icon: InstagramIcon },
  { label: "Facebook", href: "https://www.facebook.com", icon: FacebookIcon },
  { label: "Pinterest", href: "https://www.pinterest.com", icon: PinterestIcon },
];

const paymentMarks = [
  { label: "Cash on delivery", short: "COD" },
  { label: "Visa", short: "VISA" },
  { label: "Mastercard", short: "MC" },
  { label: "UPI", short: "UPI" },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: Array<{ label: string; href: string }>;
}) {
  return (
    <div>
      <h2 className={eyebrowClass}>{title}</h2>
      <ul className="mt-6 space-y-3">
        {links.map((link) => (
          <li key={`${title}-${link.label}`}>
            <Link
              href={link.href}
              className={`text-body-sm text-white/65 ${luxuryTransition} hover:text-accent`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const copyrightYear = "2026";

  return (
    <footer className="bg-foreground text-on-dark">
      <Container className="py-section">
        <div className="grid gap-12 border-b border-white/15 pb-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label="DEVARTS home"
              className={`inline-flex items-center gap-3 ${focusRing}`}
            >
              <span className="relative h-10 w-10 overflow-hidden rounded-control border border-white/15 bg-white/5">
                <Image src="/icon.svg" alt="" fill sizes="40px" className="object-cover" />
              </span>
              <span className="font-display text-[2rem] leading-none tracking-display text-on-dark">DEVARTS</span>
            </Link>
            <p className="mt-6 max-w-sm text-body-sm leading-7 text-white/70">
              Devarts is a fine jewellery house devoted to timeless design, thoughtful craftsmanship,
              and a trusted luxury shopping experience.
            </p>

            <div className="mt-8 space-y-3 text-body-sm text-white/70">
              <p className="text-caption tracking-label text-white/45 uppercase">Contact</p>
              <p>
                <Link href="/info/contact" className={`${luxuryTransition} hover:text-accent`}>
                  Contact Us
                </Link>
              </p>
              <p>
                <Link href="/info/faqs" className={`${luxuryTransition} hover:text-accent`}>
                  Customer Support &amp; FAQs
                </Link>
              </p>
            </div>

            <div className="mt-8">
              <p className="text-caption tracking-label text-white/45 uppercase">Follow Devarts</p>
              <div className="mt-3 flex items-center gap-3">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={iconButtonStyles({
                      size: "sm",
                      variant: "ghost",
                      className: "border-white/20 text-white/80 hover:text-accent",
                    })}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <FooterColumn title="About DEVARTS" links={aboutLinks} />
          <FooterColumn title="Customer Service" links={serviceLinks} />
          <FooterColumn title="Policies" links={policyLinks} />

          <div>
            <h2 className={eyebrowClass}>Newsletter</h2>
            <p className="mt-6 text-body-sm leading-7 text-white/70">
              Subscribe for new arrivals, collection previews, and Devarts stories.
            </p>
            <NewsletterForm variant="footer" />
            <div className="mt-8">
              <p className="text-caption tracking-label text-white/45 uppercase">Payment Information</p>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label="Payment methods">
                {paymentMarks.map((mark) => (
                  <li
                    key={mark.short}
                    title={mark.label}
                    className="rounded-control border border-white/20 px-2.5 py-1.5 text-caption font-medium tracking-label text-white/70"
                  >
                    {mark.short}
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-caption text-white/45">
                Available payment methods are shown securely at checkout.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 pt-8 text-caption text-white/50 lg:flex-row lg:items-center lg:justify-between">
          <p>&copy; {copyrightYear} Devarts. All rights reserved.</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
            {policyLinks.map((link) => (
              <Link
                key={`legal-${link.label}`}
                href={link.href}
                className={`${luxuryTransition} hover:text-accent`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
