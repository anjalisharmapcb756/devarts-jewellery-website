export type Category = {
  name: string;
  href: string;
  image: string;
  description: string;
};

export type Gemstone = {
  name: string;
  href: string;
  image: string;
};

export type Collection = {
  name: string;
  href: string;
  image: string;
  description: string;
  index: string;
};

const ref = (n: number) => `/images/references/${n}.jpg`;
const photo = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85`;

export const categories: Category[] = [
  {
    name: "Rings",
    href: "/products/rings",
    image: photo("photo-1605100804763-247f67b3557e"),
    description: "Solitaires, halos and everyday bands",
  },
  {
    name: "Earrings",
    href: "/products/earrings",
    image: photo("photo-1619119069152-a2b331eb392a"),
    description: "Drops, studs and luminous details",
  },
  {
    name: "Necklaces",
    href: "/products/necklaces",
    image: photo("photo-1601821765780-754fa98637c1"),
    description: "Pendants drawn close to the light",
  },
  {
    name: "Bracelets",
    href: "/products/bracelets",
    image: photo("photo-1602173574767-37ac01994b2c"),
    description: "Refined lines for the wrist",
  },
  {
    name: "Engagement Rings",
    href: "/products/engagement-rings",
    image: photo("photo-1603561591411-07134e71a2a9"),
    description: "Heirloom beginnings, made forever",
  },
];

export const gemstones: Gemstone[] = [
  {
    name: "Diamond",
    href: "/products?gemstone=diamond",
    image: photo("photo-1605100804763-247f67b3557e"),
  },
  {
    name: "Emerald",
    href: "/products?gemstone=emerald",
    image: photo("photo-1535632066927-ab7c9ab60908"),
  },
  {
    name: "Ruby",
    href: "/products?gemstone=ruby",
    image: photo("photo-1602751584552-8ba73aad10e1"),
  },
  {
    name: "Sapphire",
    href: "/products?gemstone=sapphire",
    image: photo("photo-1600721391776-b5cd0e0048f9"),
  },
  {
    name: "Pearl",
    href: "/products?gemstone=pearl",
    image: photo("photo-1630019852942-f89202989a59"),
  },
];

export const collections: Collection[] = [
  {
    name: "The Bridal Edit",
    href: "/products/wedding-jewellery",
    image: photo("photo-1603561591411-07134e71a2a9"),
    description: "Quietly extraordinary pieces for the beginning of forever.",
    index: "01",
  },
  {
    name: "Golden Hour",
    href: "/collections",
    image: photo("photo-1611591437281-460bfbe1220a"),
    description: "Warm gold, softened light and modern silhouettes.",
    index: "02",
  },
  {
    name: "Celestial Gems",
    href: "/products?gemstone=emerald",
    image: photo("photo-1535632066927-ab7c9ab60908"),
    description: "Rare stones selected for their character and fire.",
    index: "03",
  },
];

export const storyImage = ref(11);
export const craftImages = [ref(3), ref(9)];
