export type Category = "hoodie" | "crewneck" | "set" | "tee";

export type Product = {
  slug: string;
  name: string;
  price: number;
  category: Category;
  categoryLabel: string;
  color: string;
  colorHex: string;
  fabric: string;
  fit: string;
  blurb: string;
  image: string;
  detail: string;
  badge?: string;
};

export const products: Product[] = [
  {
    slug: "relic-hoodie",
    name: "Relic Hoodie",
    price: 98,
    category: "hoodie",
    categoryLabel: "Hoodie",
    color: "Abyss Navy",
    colorHex: "#232a36",
    fabric: "480 GSM brushed-back fleece, 100% cotton loopback",
    fit: "Oversized. Drops two sizes at the shoulder. Take your usual size.",
    blurb:
      "The one we started with. Heavy enough to hold its own shape after a hundred washes, with a hood that stands up when you pull it.",
    image: "/images/editorial-coast.jpg",
    detail: "/images/detail/relic-hoodie.jpg",
    badge: "Core",
  },
  {
    slug: "bone-hoodie",
    name: "Bone Hoodie",
    price: 98,
    category: "hoodie",
    categoryLabel: "Hoodie",
    color: "Bone",
    colorHex: "#e4ddcf",
    fabric: "480 GSM brushed-back fleece, 100% cotton loopback",
    fit: "Oversized. Drops two sizes at the shoulder. Take your usual size.",
    blurb:
      "A hoodie that reads clean in every photo. Garment-dyed in small batches, so no two are exactly the same shade of off-white.",
    image: "/images/hoodie-bone.jpg",
    detail: "/images/detail/bone-hoodie.jpg",
    badge: "New",
  },
  {
    slug: "signal-hoodie",
    name: "Signal Hoodie",
    price: 105,
    category: "hoodie",
    categoryLabel: "Hoodie",
    color: "Signal Red",
    colorHex: "#c8291f",
    fabric: "480 GSM brushed-back fleece, 100% cotton loopback",
    fit: "Boxy. Cropped body, wide sleeve. Size up for a longer hem.",
    blurb:
      "Our only red, and it does the talking. Double-stitched kangaroo pocket, ribbed cuffs that stay tight.",
    image: "/images/hoodie-red.jpg",
    detail: "/images/detail/signal-hoodie.jpg",
  },
  {
    slug: "olive-oversized-hoodie",
    name: "Olive Oversized Hoodie",
    price: 98,
    category: "hoodie",
    categoryLabel: "Hoodie",
    color: "Faded Olive",
    colorHex: "#8b8b6a",
    fabric: "460 GSM french terry, garment-washed",
    fit: "Oversized. Dropped shoulders, wide body.",
    blurb:
      "Sun-faded olive with a soft hand from the first wear. Works over a tee, under a jacket, or on its own all week.",
    image: "/images/hoodie-olive.jpg",
    detail: "/images/detail/olive-oversized-hoodie.jpg",
  },
  {
    slug: "cement-crewneck",
    name: "Cement Crewneck",
    price: 88,
    category: "crewneck",
    categoryLabel: "Crewneck",
    color: "Cement Grey",
    colorHex: "#9c9c99",
    fabric: "420 GSM loopback cotton, no lining",
    fit: "Relaxed. Straight body, slightly cropped sleeve.",
    blurb:
      "No hood, no pocket, nothing to hide behind. A plain crewneck with a thick ribbed collar that keeps its shape.",
    image: "/images/crew-grey.jpg",
    detail: "/images/detail/cement-crewneck.jpg",
  },
  {
    slug: "marl-sweat-set",
    name: "Marl Sweat Set",
    price: 148,
    category: "set",
    categoryLabel: "Sweatsuit",
    color: "Marl Grey",
    colorHex: "#b3b3ae",
    fabric: "480 GSM fleece hoodie + 380 GSM open-hem sweatpants",
    fit: "Relaxed through the body, tapered at the ankle.",
    blurb:
      "Sold as a set because it only looks right together. Hoodie, drawstring pants, and a waistband that doesn't fold over.",
    image: "/images/set-grey.jpg",
    detail: "/images/detail/marl-sweat-set.jpg",
    badge: "Set",
  },
  {
    slug: "clay-hoodie",
    name: "Clay Hoodie",
    price: 98,
    category: "hoodie",
    categoryLabel: "Hoodie",
    color: "Clay",
    colorHex: "#a97f6b",
    fabric: "480 GSM brushed-back fleece, 100% cotton loopback",
    fit: "Oversized. Drops two sizes at the shoulder.",
    blurb:
      "Warm brown that photographs like sunset. Same heavy fleece as the rest of the line, dyed in one long run.",
    image: "/images/hoodie-clay.jpg",
    detail: "/images/detail/clay-hoodie.jpg",
  },
  {
    slug: "pink-noise-hoodie",
    name: "Pink Noise Hoodie",
    price: 98,
    category: "hoodie",
    categoryLabel: "Hoodie",
    color: "Dusty Pink",
    colorHex: "#d8a99b",
    fabric: "460 GSM french terry, garment-washed",
    fit: "Boxy. Cropped body, wide sleeve.",
    blurb:
      "A soft pink that isn't trying to be cute. Cut boxy and short so it sits right over loose denim.",
    image: "/images/hoodie-pink.jpg",
    detail: "/images/detail/pink-noise-hoodie.jpg",
  },
  {
    slug: "off-duty-tee",
    name: "Off-Duty Tee",
    price: 42,
    category: "tee",
    categoryLabel: "Tee",
    color: "Mint",
    colorHex: "#bcd6c6",
    fabric: "240 GSM heavyweight cotton jersey",
    fit: "Boxy. Wide across the chest, straight hem.",
    blurb:
      "The tee under every hoodie in these photos. Thick enough to wear on its own, cut wide so it doesn't cling.",
    image: "/images/editorial-walk.jpg",
    detail: "/images/detail/off-duty-tee.jpg",
  },
];

export const categories: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "hoodie", label: "Hoodies" },
  { id: "crewneck", label: "Crewnecks" },
  { id: "set", label: "Sets" },
  { id: "tee", label: "Tees" },
];

export const sizes = ["XS", "S", "M", "L", "XL", "2XL", "3XL"];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

