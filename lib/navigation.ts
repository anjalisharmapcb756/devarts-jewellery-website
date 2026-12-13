export type NavItem = {
  label: string;
  href: string;
  featured?: {
    title: string;
    description: string;
    href: string;
    image: string;
  };
  columns?: Array<{
    title: string;
    links: Array<{ label: string; href: string }>;
  }>;
};

export const mainNavigation: NavItem[] = [
  {
    label: "Rings",
    href: "/products/rings",
    columns: [
      {
        title: "Shop Rings",
        links: [
          { label: "All Rings", href: "/products/rings" },
          { label: "Engagement Rings", href: "/products/engagement-rings" },
          { label: "Wedding Rings", href: "/products/wedding-jewellery" },
          { label: "Diamond Rings", href: "/products/rings" },
        ],
      },
      {
        title: "Discover",
        links: [
          { label: "Bestsellers", href: "/#best-sellers" },
          { label: "New Arrivals", href: "/#new-arrivals" },
          { label: "All Jewellery", href: "/products" },
        ],
      },
    ],
    featured: {
      title: "The Ring Edit",
      description: "Signatures made for the moments that matter.",
      href: "/products/rings",
      image: "/images/references/1.jpg",
    },
  },
  {
    label: "Earrings",
    href: "/products/earrings",
    columns: [
      {
        title: "Shop Earrings",
        links: [
          { label: "All Earrings", href: "/products/earrings" },
          { label: "Studs & Drops", href: "/products/earrings" },
          { label: "Everyday Earrings", href: "/products/earrings" },
          { label: "Statement Earrings", href: "/products/earrings" },
        ],
      },
      {
        title: "Discover",
        links: [
          { label: "Bestsellers", href: "/#best-sellers" },
          { label: "Wedding Jewellery", href: "/products/wedding-jewellery" },
          { label: "All Jewellery", href: "/products" },
        ],
      },
    ],
    featured: {
      title: "Light & Lustre",
      description: "Refined earrings for every hour of the day.",
      href: "/products/earrings",
      image: "/images/references/4.jpg",
    },
  },
  {
    label: "Necklaces",
    href: "/products/necklaces",
    columns: [
      {
        title: "Shop Necklaces",
        links: [
          { label: "All Necklaces", href: "/products/necklaces" },
          { label: "Diamond Necklaces", href: "/products/necklaces" },
          { label: "Pearl Necklaces", href: "/products/necklaces" },
          { label: "Everyday Necklaces", href: "/products/necklaces" },
        ],
      },
      {
        title: "Discover",
        links: [
          { label: "Pendants", href: "/products/necklaces" },
          { label: "Wedding Jewellery", href: "/products/wedding-jewellery" },
          { label: "All Jewellery", href: "/products" },
        ],
      },
    ],
    featured: {
      title: "The Celeste Pendant",
      description: "A luminous layer, close to the heart.",
      href: "/products/celeste-pearl-pendant",
      image: "/images/references/2.jpg",
    },
  },
  {
    label: "Pendants",
    href: "/products/necklaces",
    columns: [
      {
        title: "Shop Pendants",
        links: [
          { label: "All Pendants", href: "/products/necklaces" },
          { label: "Diamond Pendants", href: "/products/necklaces" },
          { label: "Pearl Pendants", href: "/products/necklaces" },
          { label: "Gift Pendants", href: "/products/necklaces" },
        ],
      },
      {
        title: "Discover",
        links: [
          { label: "Necklaces", href: "/products/necklaces" },
          { label: "Bestsellers", href: "/#best-sellers" },
          { label: "All Jewellery", href: "/products" },
        ],
      },
    ],
    featured: {
      title: "A Personal Detail",
      description: "Small treasures with lasting meaning.",
      href: "/products/necklaces",
      image: "/images/references/8.jpg",
    },
  },
  {
    label: "Bracelets",
    href: "/products/bracelets",
    columns: [
      {
        title: "Shop Bracelets",
        links: [
          { label: "All Bracelets", href: "/products/bracelets" },
          { label: "Gold Bracelets", href: "/products/bracelets" },
          { label: "Tennis Bracelets", href: "/products/bracelets" },
          { label: "Bangles", href: "/products/bracelets" },
        ],
      },
      {
        title: "Discover",
        links: [
          { label: "Bestsellers", href: "/#best-sellers" },
          { label: "Wedding Jewellery", href: "/products/wedding-jewellery" },
          { label: "All Jewellery", href: "/products" },
        ],
      },
    ],
    featured: {
      title: "The Finer Line",
      description: "A delicate finishing touch, worn alone or layered.",
      href: "/products/bracelets",
      image: "/images/references/5.jpg",
    },
  },
  {
    label: "Collections",
    href: "/collections",
    columns: [
      {
        title: "Collections",
        links: [
          { label: "All Collections", href: "/collections" },
          { label: "Wedding Jewellery", href: "/products/wedding-jewellery" },
          { label: "Engagement Rings", href: "/products/engagement-rings" },
          { label: "Bestsellers", href: "/#best-sellers" },
        ],
      },
      {
        title: "Explore",
        links: [
          { label: "All Jewellery", href: "/products" },
          { label: "New Arrivals", href: "/#new-arrivals" },
          { label: "Gallery", href: "/gallery" },
        ],
      },
    ],
    featured: {
      title: "The Devarts Edit",
      description: "A curated portrait of the house's most loved pieces.",
      href: "/collections",
      image: "/images/references/7.jpg",
    },
  },
  {
    label: "About DEVARTS",
    href: "/info/our-story",
    columns: [
      {
        title: "The House",
        links: [
          { label: "Our Story", href: "/info/our-story" },
          { label: "Craftsmanship", href: "/info/our-story" },
          { label: "Gallery", href: "/gallery" },
          { label: "Contact Us", href: "/info/contact" },
        ],
      },
      {
        title: "Customer Care",
        links: [
          { label: "Shipping Information", href: "/info/shipping" },
          { label: "Returns & Exchange", href: "/info/returns" },
          { label: "Jewellery Care", href: "/info/care" },
          { label: "FAQs", href: "/info/faqs" },
        ],
      },
    ],
    featured: {
      title: "Made with Intention",
      description: "Discover the story and craft behind Devarts.",
      href: "/info/our-story",
      image: "/images/references/11.jpg",
    },
  },
];
