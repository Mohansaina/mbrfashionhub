export type ProductCategory =
  | "All"
  | "Formals"
  | "Casuals"
  | "Co-Ord Sets"
  | "Footwear";

export interface StoreBranch {
  id: string;
  number: string;
  name: string;
  area: string;
  timings: string;
  highlights: string;
  mapQuery: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  category: Exclude<ProductCategory, "All">;
  price: number;
  originalPrice?: number;
  image: string;
  sizes: string[];
  color: string;
  fabric: string;
  badge?: string;
  inStockBranches: string[];
  description: string;
}

export const BRAND_PROFILE = {
  name: "MBR Fashion Hub",
  tagline: "THE MEN'S WEAR",
  proprietor: "M Bhupathi Raj",
  handle: "@mbr_fashion_hub_akp",
  ownerHandle: "@m_bhupath____raj",
  instagramUrl: "https://www.instagram.com/mbr_fashion_hub_akp/?hl=en",
  ownerInstagramUrl: "https://www.instagram.com/m_bhupath____raj/?hl=en",
  followers: "30K+",
  posts: "476+",
  branchesCount: 5,
  logoImage: "/images/mbr-logo.jpg",
};

export const STORE_BRANCHES: StoreBranch[] = [
  {
    id: "anakapalli",
    number: "#1",
    name: "Anakapalli",
    area: "Main Flagship Store, Anakapalli",
    timings: "10:00 AM – 9:30 PM (Open Daily)",
    highlights: "Flagship Showroom • Full Men's Wear & Footwear",
    mapQuery: "MBR+Fashion+Hub+Anakapalli",
  },
  {
    id: "gajuwaka",
    number: "#2",
    name: "Gajuwaka",
    area: "Gajuwaka Main Road, Visakhapatnam",
    timings: "10:00 AM – 9:30 PM (Open Daily)",
    highlights: "Trendy Casuals, Co-Ords & Party Formals",
    mapQuery: "MBR+Fashion+Hub+Gajuwaka",
  },
  {
    id: "chodavaram",
    number: "#3",
    name: "Chodavaram",
    area: "Chodavaram Center, Anakapalli Dist.",
    timings: "10:00 AM – 9:00 PM (Open Daily)",
    highlights: "Everyday Formals, Denim & Footwear",
    mapQuery: "MBR+Fashion+Hub+Chodavaram",
  },
  {
    id: "atchutapuram",
    number: "#4",
    name: "Atchutapuram",
    area: "Atchutapuram Junction, Anakapalli Dist.",
    timings: "10:00 AM – 9:00 PM (Open Daily)",
    highlights: "Smart Office Wear & Weekend Essentials",
    mapQuery: "MBR+Fashion+Hub+Atchutapuram",
  },
  {
    id: "yellamanchili",
    number: "#5",
    name: "Yellamanchili",
    area: "Yellamanchili Main Bazaar",
    timings: "10:00 AM – 9:00 PM (Open Daily)",
    highlights: "Complete Men's Wardrobe & Festive Edit",
    mapQuery: "MBR+Fashion+Hub+Yellamanchili",
  },
];

/**
 * Initial lookbook & catalog inventory.
 * Add new inventory items here — the UI automatically updates filters,
 * branch availability, search, and inquiry bag support.
 */
export const INVENTORY_ITEMS: Product[] = [
  {
    id: "mbr-wine-formal-01",
    sku: "MBR-FRM-101",
    name: "Royal Wine Satin Formal Combo",
    subtitle: "Deep Plum Shirt + Sand Beige Tailored Trousers",
    category: "Formals",
    price: 1899,
    originalPrice: 2499,
    image: "/images/catalog/wine-formal-set.jpg",
    sizes: ["S", "M", "L", "XL", "XXL"],
    color: "Wine / Sand Beige",
    fabric: "Premium Cotton Satin Blend",
    badge: "Bestseller",
    inStockBranches: [
      "anakapalli",
      "gajuwaka",
      "chodavaram",
      "atchutapuram",
      "yellamanchili",
    ],
    description:
      "Sharp tailored formal pairing featuring a rich wine-plum button-down shirt and crisp sand-beige slim trousers. Ideal for receptions, office leadership, and evening events.",
  },
  {
    id: "mbr-tropical-coord-02",
    sku: "MBR-CRD-204",
    name: "Azure Palm Resort Co-Ord Set",
    subtitle: "Printed Half-Sleeve Shirt + Matching Drawstring Shorts",
    category: "Co-Ord Sets",
    price: 1499,
    originalPrice: 1999,
    image: "/images/catalog/tropical-coord.jpg",
    sizes: ["S", "M", "L", "XL"],
    color: "Sky Blue / White Palm",
    fabric: "Breathable Viscose Linen",
    badge: "New Drop",
    inStockBranches: ["anakapalli", "gajuwaka", "yellamanchili"],
    description:
      "Lightweight coastal co-ord set with all-over azure palm print. Designed for beach getaways, summer weekends, and effortless street style.",
  },
  {
    id: "mbr-sage-linen-03",
    sku: "MBR-CAS-308",
    name: "Olive Sage Linen & White Denim Edit",
    subtitle: "Washed Sage Casual Shirt + Pure White Slim Fit",
    category: "Casuals",
    price: 1699,
    originalPrice: 2199,
    image: "/images/catalog/sage-linen-look.jpg",
    sizes: ["M", "L", "XL", "XXL"],
    color: "Sage Olive / Crisp White",
    fabric: "100% Washed Cotton-Linen",
    badge: "Trending",
    inStockBranches: [
      "anakapalli",
      "gajuwaka",
      "chodavaram",
      "atchutapuram",
    ],
    description:
      "Relaxed yet refined olive-sage textured shirt styled with stretch white slim-fit denim. Roll up the sleeves for an effortless smart-casual silhouette.",
  },
  {
    id: "mbr-espresso-coord-04",
    sku: "MBR-CRD-212",
    name: "Espresso Relaxed Lounge Co-Ord",
    subtitle: "Dark Mocha Rolled-Sleeve Shirt + Jet Black Track Chinos",
    category: "Co-Ord Sets",
    price: 1599,
    originalPrice: 2099,
    image: "/images/catalog/espresso-coord.png",
    sizes: ["S", "M", "L", "XL", "XXL"],
    color: "Espresso Brown / Jet Black",
    fabric: "Heavyweight Combed Cotton Twill",
    badge: "Limited Stock",
    inStockBranches: ["anakapalli", "gajuwaka", "atchutapuram", "yellamanchili"],
    description:
      "Minimalist two-piece set combining an espresso button-down with tailored black drawstring trousers. Built for all-day comfort with a clean, structured drape.",
  },
  {
    id: "mbr-rust-casual-05",
    sku: "MBR-CAS-315",
    name: "Terracotta Rust Street-Smart Look",
    subtitle: "Rust Linen-Look Shirt + Jet Black Tapered Trousers",
    category: "Casuals",
    price: 1749,
    originalPrice: 2299,
    image: "/images/catalog/rust-casual-look.jpg",
    sizes: ["S", "M", "L", "XL"],
    color: "Terracotta Rust / Black",
    fabric: "Soft-Touch Slub Cotton",
    badge: "30K Special",
    inStockBranches: [
      "anakapalli",
      "gajuwaka",
      "chodavaram",
      "atchutapuram",
      "yellamanchili",
    ],
    description:
      "Standout terracotta rust shirt paired with black tapered ankle-length trousers. Pairs cleanly with white high-top sneakers for an urban statement.",
  },
];

export const CATEGORIES: ProductCategory[] = [
  "All",
  "Formals",
  "Casuals",
  "Co-Ord Sets",
  "Footwear",
];
