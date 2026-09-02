export type Category = {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  brand: string;
  sku: string;
  price: number;
  salePrice?: number;
  stock: number;
  lowStockThreshold: number;
  rating: number;
  reviewCount: number;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  requiresQuote?: boolean;
  warranty: string;
  shortDescription: string;
  description: string;
  images: string[];
  specs: { label: string; value: string }[];
  included: string[];
  createdAt: string;
};

import catProduction from "@/assets/cat-production.jpg";
import catTools from "@/assets/cat-tools.jpg";
import catDecoration from "@/assets/cat-decoration.jpg";
import catPackaging from "@/assets/cat-packaging.jpg";
import catCommercial from "@/assets/cat-commercial.jpg";
import catAccessories from "@/assets/cat-accessories.jpg";

const assets: Record<string, string> = {
  "photo-1556910103-1c02745aae4d": catProduction,
  "photo-1584990347449-a40b8d7d9b1d": catTools,
  "photo-1519340241574-2cec6aef0c01": catDecoration,
  "photo-1607083206968-13611e3d76db": catPackaging,
  "photo-1509440159596-0249088772ff": catCommercial,
  "photo-1578985545062-69928b1d9587": catAccessories,
};

const categoryImages: Record<string, string> = {
  "production-equipment": catProduction,
  "baking-tools": catTools,
  "decoration-finishing": catDecoration,
  packaging: catPackaging,
  "commercial-equipment": catCommercial,
  accessories: catAccessories,
};

const img = (q: string, _i = 1) => assets[q] ?? catProduction;

export const categories: Category[] = [
  {
    id: "c1",
    slug: "production-equipment",
    name: "Production Equipment",
    description: "Ovens, mixers, proofers and dough machines built for daily output.",
    image: img("photo-1556910103-1c02745aae4d"),
  },
  {
    id: "c2",
    slug: "baking-tools",
    name: "Baking Tools",
    description: "Pans, whisks, scrapers and measuring tools for precise work.",
    image: img("photo-1584990347449-a40b8d7d9b1d"),
  },
  {
    id: "c3",
    slug: "decoration-finishing",
    name: "Decoration & Finishing",
    description: "Turntables, nozzles, moulds and everything for the final look.",
    image: img("photo-1519340241574-2cec6aef0c01"),
  },
  {
    id: "c4",
    slug: "packaging",
    name: "Packaging",
    description: "Cake boxes, boards, bags and containers that protect your work.",
    image: img("photo-1607083206968-13611e3d76db"),
  },
  {
    id: "c5",
    slug: "commercial-equipment",
    name: "Commercial Equipment",
    description: "Industrial ovens and large-format production lines.",
    image: img("photo-1509440159596-0249088772ff"),
  },
  {
    id: "c6",
    slug: "accessories",
    name: "Accessories",
    description: "Scales, thermometers, racks, trays and storage.",
    image: img("photo-1578985545062-69928b1d9587"),
  },
];

const P = (p: Partial<Product> & Pick<Product, "id" | "name" | "categorySlug" | "price">): Product => ({
  slug: p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  brand: "CANY Pro",
  sku: `CANY-${p.id.toUpperCase()}`,
  stock: 12,
  lowStockThreshold: 5,
  rating: 4.6,
  reviewCount: 24,
  warranty: "12 months",
  shortDescription: "Professional-grade equipment selected for serious bakers.",
  description:
    "Built for consistent daily production, this piece is selected by CANY for reliability, serviceability and long working life in busy bakery environments.",
  images: [categoryImages[p.categorySlug] ?? catProduction],
  specs: [],
  included: ["Main unit", "User manual", "CANY warranty card"],
  createdAt: "2026-01-01",
  ...p,
} as Product);

export const products: Product[] = [
  P({
    id: "p1",
    name: "20L Commercial Planetary Mixer",
    categorySlug: "production-equipment",
    price: 950000,
    salePrice: 850000,
    rating: 4.8,
    reviewCount: 63,
    isFeatured: true,
    isBestSeller: true,
    stock: 6,
    shortDescription: "Three-speed 20L planetary mixer with stainless bowl and safety guard.",
    images: [
      img("photo-1556910103-1c02745aae4d"),
      img("photo-1509440159596-0249088772ff", 2),
      img("photo-1578985545062-69928b1d9587", 3),
    ],
    specs: [
      { label: "Capacity", value: "20L" },
      { label: "Power", value: "1.5kW" },
      { label: "Speeds", value: "3" },
      { label: "Material", value: "Stainless steel" },
      { label: "Voltage", value: "220–240V" },
      { label: "Warranty", value: "12 months" },
    ],
    included: ["Mixer unit", "Stainless bowl", "Whisk, beater, dough hook", "Safety guard"],
  }),
  P({
    id: "p2",
    name: "10L Stand Mixer",
    categorySlug: "production-equipment",
    price: 420000,
    salePrice: 385000,
    isBestSeller: true,
    rating: 4.7,
    reviewCount: 41,
    specs: [
      { label: "Capacity", value: "10L" },
      { label: "Power", value: "0.75kW" },
      { label: "Speeds", value: "3" },
    ],
  }),
  P({
    id: "p3",
    name: "Electric Deck Oven",
    categorySlug: "commercial-equipment",
    price: 3200000,
    requiresQuote: true,
    isFeatured: true,
    rating: 4.9,
    reviewCount: 18,
    stock: 3,
    shortDescription: "Two-deck electric oven with steam injection for bread and pastry.",
    specs: [
      { label: "Decks", value: "2" },
      { label: "Trays", value: "4 per deck" },
      { label: "Power", value: "12kW" },
      { label: "Temperature", value: "50–350°C" },
    ],
  }),
  P({
    id: "p4",
    name: "Industrial Spiral Dough Mixer",
    categorySlug: "commercial-equipment",
    price: 2450000,
    requiresQuote: true,
    rating: 4.8,
    reviewCount: 11,
    stock: 2,
  }),
  P({
    id: "p5",
    name: "Digital Kitchen Scale",
    categorySlug: "accessories",
    price: 28000,
    salePrice: 22000,
    isBestSeller: true,
    rating: 4.5,
    reviewCount: 132,
    stock: 48,
    specs: [
      { label: "Max load", value: "10kg" },
      { label: "Precision", value: "1g" },
      { label: "Power", value: "2 x AAA" },
    ],
  }),
  P({
    id: "p6",
    name: "Stainless Steel Cake Pan",
    categorySlug: "baking-tools",
    price: 15500,
    rating: 4.6,
    reviewCount: 87,
    stock: 60,
  }),
  P({
    id: "p7",
    name: "Cake Turntable",
    categorySlug: "decoration-finishing",
    price: 24000,
    salePrice: 19500,
    isFeatured: true,
    rating: 4.7,
    reviewCount: 95,
    stock: 4,
  }),
  P({
    id: "p8",
    name: "Professional Piping Nozzle Set",
    categorySlug: "decoration-finishing",
    price: 32000,
    rating: 4.8,
    reviewCount: 76,
    stock: 25,
  }),
  P({
    id: "p9",
    name: "Cake Scraper Set",
    categorySlug: "decoration-finishing",
    price: 11000,
    rating: 4.4,
    reviewCount: 39,
    stock: 0,
  }),
  P({
    id: "p10",
    name: "Cupcake Packaging Box",
    categorySlug: "packaging",
    price: 4500,
    salePrice: 3600,
    isBestSeller: true,
    rating: 4.5,
    reviewCount: 210,
    stock: 500,
  }),
  P({
    id: "p11",
    name: "Premium Cake Box",
    categorySlug: "packaging",
    price: 6500,
    rating: 4.6,
    reviewCount: 148,
    stock: 320,
  }),
  P({
    id: "p12",
    name: "Bread Packaging Bags",
    categorySlug: "packaging",
    price: 9000,
    salePrice: 7200,
    rating: 4.3,
    reviewCount: 64,
    stock: 210,
  }),
  P({
    id: "p13",
    name: "Cooling Rack",
    categorySlug: "accessories",
    price: 18500,
    rating: 4.5,
    reviewCount: 52,
    stock: 30,
  }),
  P({
    id: "p14",
    name: "Dough Scraper",
    categorySlug: "baking-tools",
    price: 5000,
    rating: 4.4,
    reviewCount: 118,
    stock: 90,
  }),
  P({
    id: "p15",
    name: "Commercial Baking Tray",
    categorySlug: "baking-tools",
    price: 13500,
    isFeatured: true,
    rating: 4.7,
    reviewCount: 71,
    stock: 75,
  }),
  P({
    id: "p16",
    name: "Dough Proofer Cabinet",
    categorySlug: "production-equipment",
    price: 1250000,
    requiresQuote: true,
    rating: 4.7,
    reviewCount: 9,
    stock: 4,
  }),
];

export const formatNaira = (value: number) =>
  new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(value);

export const effectivePrice = (p: Product) => p.salePrice ?? p.price;
export const discountPercent = (p: Product) =>
  p.salePrice ? Math.round(((p.price - p.salePrice) / p.price) * 100) : 0;

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const countByCategory = (slug: string) => products.filter((p) => p.categorySlug === slug).length;
export const dealProducts = () => products.filter((p) => p.salePrice);
export const relatedProducts = (p: Product) =>
  products.filter((x) => x.id !== p.id && (x.categorySlug === p.categorySlug || x.price < p.price / 5)).slice(0, 4);

export const searchProducts = (q: string) => {
  const t = q.trim().toLowerCase();
  if (!t) return [];
  return products.filter((p) =>
    [p.name, p.sku, p.brand, p.categorySlug].some((f) => f.toLowerCase().includes(t)),
  );
};

export const bakeryBundles = [
  {
    slug: "cake-business",
    title: "Starting a Cake Business",
    blurb: "Everything to produce, decorate and package cakes for paying customers.",
    productIds: ["p2", "p6", "p5", "p7", "p8", "p11"],
  },
  {
    slug: "bread-bakery",
    title: "Starting a Bread Bakery",
    blurb: "Dough handling, proofing, baking and packaging for daily bread output.",
    productIds: ["p4", "p16", "p3", "p13", "p12"],
  },
  {
    slug: "pastry-business",
    title: "Starting a Pastry Business",
    blurb: "Precision tools and trays for laminated doughs and pastries.",
    productIds: ["p1", "p3", "p15", "p13", "p10"],
  },
  {
    slug: "home-baking",
    title: "Home Baking",
    blurb: "A compact kit for baking beautifully from a home kitchen.",
    productIds: ["p2", "p6", "p5", "p14", "p10"],
  },
];
