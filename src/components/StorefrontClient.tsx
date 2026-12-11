"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import {
  Search,
  MapPin,
  ShoppingBag,
  X,
  Check,
  Sparkles,
  Store,
  ChevronRight,
  Copy,
  Trash2,
  SlidersHorizontal,
  Home,
  Grid2X2,
  Clock,
  ExternalLink,
  ShieldCheck,
  Truck,
  Award,
  BellRing,
} from "lucide-react";
import { MbrCrest, InstagramIcon } from "./MbrCrest";
import {
  BRAND_PROFILE,
  CATEGORIES,
  INVENTORY_ITEMS,
  Product,
  ProductCategory,
  STORE_BRANCHES,
} from "@/data/inventory";

interface BagItem {
  product: Product;
  size: string;
  quantity: number;
}

export function StorefrontClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>("All");
  const [selectedBranchId, setSelectedBranchId] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>("L");
  const [bag, setBag] = useState<BagItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [preferredPickupBranch, setPreferredPickupBranch] =
    useState<string>("anakapalli");
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [vipContact, setVipContact] = useState("");
  const [vipSubscribed, setVipSubscribed] = useState(false);

  const filteredProducts = useMemo(() => {
    return INVENTORY_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesBranch =
        selectedBranchId === "all" ||
        item.inStockBranches.includes(selectedBranchId);
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.color.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q);
      return matchesCategory && matchesBranch && matchesQuery;
    });
  }, [selectedCategory, selectedBranchId, searchQuery]);

  const bagCount = useMemo(
    () => bag.reduce((sum, entry) => sum + entry.quantity, 0),
    [bag]
  );

  const bagTotal = useMemo(
    () =>
      bag.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0),
    [bag]
  );

  const openProductModal = (product: Product) => {
    setActiveProduct(product);
    setSelectedSize(
      product.sizes.includes("L") ? "L" : (product.sizes[0] ?? "M")
    );
  };

  const addToBag = (product: Product, size: string) => {
    setBag((prev) => {
      const idx = prev.findIndex(
        (item) => item.product.id === product.id && item.size === size
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: updated[idx].quantity + 1,
        };
        return updated;
      }
      return [...prev, { product, size, quantity: 1 }];
    });
    setActiveProduct(null);
    setIsBagOpen(true);
  };

  const removeFromBag = (productId: string, size: string) => {
    setBag((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.size === size)
      )
    );
  };

  const buildOrderSummaryText = () => {
    const branchObj = STORE_BRANCHES.find(
      (b) => b.id === preferredPickupBranch
    );
    const branchLabel = branchObj
      ? `${branchObj.number} ${branchObj.name}`
      : "Anakapalli";
    const lines = bag.map(
      (entry, i) =>
        `${i + 1}. ${entry.product.name} (${entry.product.sku}) — Size: ${entry.size} × ${entry.quantity} — ₹${(entry.product.price * entry.quantity).toLocaleString("en-IN")}`
    );
    return [
      `Hi MBR Fashion Hub (${BRAND_PROFILE.handle}),`,
      `I would like to check availability / reserve:`,
      ...lines,
      `Estimated Total: ₹${bagTotal.toLocaleString("en-IN")}`,
      `Preferred Store: ${branchLabel}`,
    ].join("\n");
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderSummaryText());
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col pb-20 md:pb-0">
      {/* Top Announcement Strip */}
      <div className="bg-[#9e0b22] text-white text-xs sm:text-sm py-2 px-4 text-center font-medium tracking-wide">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>
              <strong>5 Branches:</strong> Anakapalli • Gajuwaka • Chodavaram •
              Atchutapuram • Yellamanchili
            </span>
          </span>
          <span className="hidden sm:inline opacity-60">|</span>
          <span className="hidden sm:inline">
            Prop: {BRAND_PROFILE.proprietor} (#MBR) • {BRAND_PROFILE.followers}{" "}
            Instagram Community
          </span>
        </div>
      </div>

      {/* Sticky Header (Desktop & Mobile) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <a href="#top" className="flex items-center gap-2.5 shrink-0">
            <MbrCrest className="w-10 h-10 sm:w-11 sm:h-11" />
            <div className="leading-none">
              <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#141414] block">
                MBR <span className="text-[#9e0b22]">FASHION HUB</span>
              </span>
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] text-[#2e5247] uppercase">
                THE MEN&apos;S WEAR
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-neutral-700">
            <a
              href="#collection"
              className="hover:text-[#9e0b22] transition-colors"
            >
              Collection
            </a>
            <a
              href="#branches"
              className="hover:text-[#9e0b22] transition-colors"
            >
              5 Branches
            </a>
            <a
              href="#about"
              className="hover:text-[#9e0b22] transition-colors"
            >
              About #MBR
            </a>
          </nav>

          {/* Desktop Search + Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden lg:flex items-center relative">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search shirts, co-ords, SKU..."
                className="pl-9 pr-3 py-1.5 w-60 rounded-full bg-neutral-100 border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#9e0b22]/30 focus:border-[#9e0b22] transition"
              />
            </div>

            <a
              href={BRAND_PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-neutral-200 text-xs font-semibold text-neutral-700 hover:border-[#9e0b22] hover:text-[#9e0b22] transition"
            >
              <InstagramIcon className="w-3.5 h-3.5" />
              <span>30K</span>
            </a>

            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#141414] text-white text-xs sm:text-sm font-semibold hover:bg-[#9e0b22] transition cursor-pointer"
              aria-label="Open inquiry bag"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Inquiry Bag</span>
              {bagCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-[#9e0b22] text-white text-[11px] font-bold border border-white/20">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section — Echoing the Crimson/White Diagonal Split of the MBR Logo */}
      <section className="relative overflow-hidden bg-white border-b border-neutral-200">
        {/* Diagonal Crimson Accent Backdrop on Desktop */}
        <div
          className="hidden lg:block absolute inset-y-0 right-0 w-[46%] bg-[#9e0b22]"
          style={{
            clipPath: "polygon(18% 0, 100% 0, 100% 100%, 0% 100%)",
          }}
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#9e0b22]/8 border border-[#9e0b22]/20 text-[#9e0b22] text-xs font-bold uppercase tracking-wider">
                <span>Prop: {BRAND_PROFILE.proprietor}</span>
                <span>•</span>
                <span>#MBR</span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.95] text-[#141414]">
                THE{" "}
                <span className="text-[#9e0b22]">FASHION HUB</span>
                <span className="block text-2xl sm:text-3xl lg:text-4xl mt-2 text-[#2e5247] tracking-wide">
                  CURATED MEN&apos;S WEAR &amp; FOOTWEAR
                </span>
              </h1>

              <p className="text-neutral-600 text-sm sm:text-base lg:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
                From crisp satin formals and breathable resort co-ords to
                street-smart casuals and sneakers — discover fresh drops across
                all <strong>5 MBR Fashion Hub</strong> showrooms.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
                <a
                  href="#collection"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#9e0b22] text-white font-semibold text-sm sm:text-base shadow-md shadow-[#9e0b22]/20 hover:bg-[#780719] transition"
                >
                  <span>Explore Lookbook</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
                <a
                  href="#branches"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white border-2 border-neutral-900 text-neutral-900 font-semibold text-sm sm:text-base hover:bg-neutral-900 hover:text-white transition"
                >
                  <MapPin className="w-4 h-4" />
                  <span>5 Store Locations</span>
                </a>
              </div>

              {/* Trust / Social Proof Metrics */}
              <div className="grid grid-cols-3 gap-3 pt-4 max-w-md mx-auto lg:mx-0 border-t border-neutral-200">
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#141414]">
                    5
                  </p>
                  <p className="text-xs text-neutral-500 font-medium">
                    Showrooms
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#9e0b22]">
                    30K+
                  </p>
                  <p className="text-xs text-neutral-500 font-medium">
                    IG Followers
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#2e5247]">
                    476+
                  </p>
                  <p className="text-xs text-neutral-500 font-medium">
                    Style Posts
                  </p>
                </div>
              </div>
            </div>

            {/* Official Logo Poster Showcase */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[340px] sm:max-w-[380px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-[#9e0b22]">
                <Image
                  src={BRAND_PROFILE.logoImage}
                  alt="MBR Fashion Hub — The Men's Wear Official Logo"
                  width={600}
                  height={600}
                  priority
                  className="w-full h-auto object-cover"
                />
                <div className="bg-[#141414] text-white px-4 py-2.5 flex items-center justify-between text-xs">
                  <span className="font-semibold tracking-wide">
                    {BRAND_PROFILE.handle}
                  </span>
                  <span className="text-amber-300 font-semibold">
                    Est. Anakapalli
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Highlights / Trust Bar */}
      <section className="bg-[#141414] text-white border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#9e0b22]/20 border border-[#9e0b22]/40 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold">Curated Men&apos;s Fits</p>
                <p className="text-[11px] text-neutral-400">Handpicked fabrics &amp; cuts</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#9e0b22]/20 border border-[#9e0b22]/40 flex items-center justify-center shrink-0">
                <Store className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold">5 Local Showrooms</p>
                <p className="text-[11px] text-neutral-400">Anakapalli to Yellamanchili</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#9e0b22]/20 border border-[#9e0b22]/40 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold">30K+ Community</p>
                <p className="text-[11px] text-neutral-400">Trusted across Vizag dist.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#9e0b22]/20 border border-[#9e0b22]/40 flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold">Reserve &amp; Pickup</p>
                <p className="text-[11px] text-neutral-400">Try in-store before you buy</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category Quick Cards */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            {
              title: "Formals",
              desc: "Satin Shirts & Trousers",
              category: "Formals" as ProductCategory,
              accent: "from-[#9e0b22]/90 to-[#5e0614]",
            },
            {
              title: "Co-Ord Sets",
              desc: "Resort & Lounge Pairs",
              category: "Co-Ord Sets" as ProductCategory,
              accent: "from-[#2e5247]/95 to-[#182e27]",
            },
            {
              title: "Casuals",
              desc: "Linen & Street-Smart",
              category: "Casuals" as ProductCategory,
              accent: "from-neutral-800 to-neutral-950",
            },
            {
              title: "Footwear",
              desc: "Sneakers & Formal Shoes",
              category: "Footwear" as ProductCategory,
              accent: "from-amber-700 to-amber-950",
            },
          ].map((card) => (
            <a
              key={card.title}
              href="#collection"
              onClick={() => setSelectedCategory(card.category)}
              className={`rounded-2xl bg-gradient-to-br ${card.accent} text-white p-4 sm:p-5 flex items-center justify-between gap-2 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition`}
            >
              <div>
                <p className="font-display text-lg sm:text-xl font-bold tracking-wide">
                  {card.title}
                </p>
                <p className="text-[11px] sm:text-xs text-white/80 mt-0.5">
                  {card.desc}
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-white/80 shrink-0" />
            </a>
          ))}
        </div>
      </section>

      {/* Mobile Search Bar */}
      <div className="lg:hidden bg-white border-b border-neutral-200 px-4 py-3">
        <div className="relative">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search formals, co-ords, linen shirts..."
            className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-neutral-100 border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#9e0b22]/30 focus:border-[#9e0b22]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Collection & Filters Section */}
      <section
        id="collection"
        className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9e0b22]">
              Latest Inventory
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#141414] mt-1">
              NEW ARRIVALS &amp; LOOKBOOK
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs text-neutral-500">
            <SlidersHorizontal className="w-4 h-4 text-[#9e0b22]" />
            <span>
              Showing <strong>{filteredProducts.length}</strong>{" "}
              {filteredProducts.length === 1 ? "style" : "styles"}
            </span>
          </div>
        </div>

        {/* Category Pills (Swipeable on Mobile) */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  active
                    ? "bg-[#9e0b22] text-white shadow-sm"
                    : "bg-white text-neutral-700 border border-neutral-200 hover:border-[#9e0b22]/50"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Branch Availability Filter Strip */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-6">
          <span className="shrink-0 text-xs font-semibold text-neutral-500 inline-flex items-center gap-1 mr-1">
            <Store className="w-3.5 h-3.5 text-[#2e5247]" />
            Branch:
          </span>
          <button
            type="button"
            onClick={() => setSelectedBranchId("all")}
            className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              selectedBranchId === "all"
                ? "bg-[#2e5247] text-white"
                : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
            }`}
          >
            All 5 Branches
          </button>
          {STORE_BRANCHES.map((branch) => {
            const active = selectedBranchId === branch.id;
            return (
              <button
                key={branch.id}
                type="button"
                onClick={() => setSelectedBranchId(branch.id)}
                className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  active
                    ? "bg-[#2e5247] text-white"
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                }`}
              >
                {branch.number} {branch.name}
              </button>
            );
          })}
        </div>

        {/* Product Grid: 2 Columns on Mobile, 3-4 Columns on PC */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
            {filteredProducts.map((product) => {
              const discountPct = product.originalPrice
                ? Math.round(
                    ((product.originalPrice - product.price) /
                      product.originalPrice) *
                      100
                  )
                : 0;

              return (
                <article
                  key={product.id}
                  className="group bg-white rounded-2xl border border-neutral-200/90 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col"
                >
                  {/* Image */}
                  <button
                    type="button"
                    onClick={() => openProductModal(product)}
                    className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100 cursor-pointer text-left"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    {product.badge && (
                      <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#9e0b22] text-white text-[10px] sm:text-xs font-bold tracking-wide shadow">
                        {product.badge}
                      </span>
                    )}
                    {discountPct > 0 && (
                      <span className="absolute top-2.5 right-2.5 px-2 py-1 rounded-full bg-[#141414]/85 text-amber-300 text-[10px] sm:text-xs font-bold">
                        -{discountPct}%
                      </span>
                    )}
                  </button>

                  {/* Details */}
                  <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between gap-2.5">
                    <div>
                      <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#2e5247]">
                        {product.category}
                      </p>
                      <h3 className="font-semibold text-sm sm:text-base text-[#141414] line-clamp-1 mt-0.5">
                        {product.name}
                      </h3>
                      <p className="text-xs text-neutral-500 line-clamp-1 mt-0.5">
                        {product.subtitle}
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex items-baseline gap-2">
                        <span className="font-display text-lg sm:text-xl font-bold text-[#141414]">
                          ₹{product.price.toLocaleString("en-IN")}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-neutral-400 line-through">
                            ₹{product.originalPrice.toLocaleString("en-IN")}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] text-neutral-500 truncate">
                          Sizes: {product.sizes.join(" ")}
                        </span>
                        <button
                          type="button"
                          onClick={() => openProductModal(product)}
                          className="shrink-0 px-3 py-1.5 rounded-lg bg-[#141414] text-white text-xs font-semibold hover:bg-[#9e0b22] transition cursor-pointer"
                        >
                          Select
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-dashed border-neutral-300 p-8 sm:p-12 text-center max-w-xl mx-auto">
            <Store className="w-10 h-10 text-[#9e0b22] mx-auto mb-3" />
            <h3 className="font-display text-2xl font-bold text-[#141414]">
              {selectedCategory === "Footwear"
                ? "Footwear Drops Uploading Soon"
                : "No Matching Styles Found"}
            </h3>
            <p className="text-sm text-neutral-600 mt-2">
              {selectedCategory === "Footwear"
                ? "Sneakers, loafers, and formal shoes are available in-store across all 5 branches. Online catalog photos are being added shortly!"
                : "Try clearing your search or switching branch filters to view all available men's wear."}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSelectedBranchId("all");
                setSearchQuery("");
              }}
              className="mt-5 px-5 py-2.5 rounded-full bg-[#9e0b22] text-white text-sm font-semibold hover:bg-[#780719] transition cursor-pointer"
            >
              Show All Styles
            </button>
          </div>
        )}
      </section>

      {/* 5 Store Branches Section */}
      <section
        id="branches"
        className="bg-white border-y border-neutral-200 py-12 sm:py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9e0b22]">
              Visit Us In-Store
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#141414] mt-1">
              5 SHOWROOMS ACROSS ANDHRA PRADESH
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 mt-2">
              Walk into any of our five MBR Fashion Hub locations for trial,
              custom styling, and instant pickup.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {STORE_BRANCHES.map((branch) => (
              <div
                key={branch.id}
                className="rounded-2xl border border-neutral-200 bg-[#faf9f7] p-5 flex flex-col justify-between gap-4 hover:border-[#9e0b22]/50 transition"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#9e0b22] text-white text-xs font-bold">
                      {branch.number}
                    </span>
                    <span className="text-xs font-semibold text-[#2e5247] inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      Open Daily
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#141414]">
                    {branch.name}
                  </h3>
                  <p className="text-sm text-neutral-600">{branch.area}</p>
                  <p className="text-xs text-neutral-500">{branch.timings}</p>
                </div>

                <div className="pt-3 border-t border-neutral-200 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-neutral-700">
                    {branch.highlights}
                  </span>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${branch.mapQuery}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-1 text-xs font-bold text-[#9e0b22] hover:underline"
                  >
                    <span>Map</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About & Instagram Community Section */}
      <section
        id="about"
        className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
      >
        <div className="rounded-3xl bg-[#141414] text-white p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#9e0b22] text-white text-xs font-bold uppercase tracking-wider">
              Entrepreneur • #MBR
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
              LED BY {BRAND_PROFILE.proprietor.toUpperCase()} — TRUSTED BY{" "}
              <span className="text-amber-300">30,000+</span> MEN
            </h2>
            <p className="text-neutral-300 text-sm sm:text-base max-w-2xl leading-relaxed">
              With over 476+ curated style drops and 5 thriving branches in
              Anakapalli, Gajuwaka, Chodavaram, Atchutapuram, and Yellamanchili,
              MBR Fashion Hub delivers sharp fits, honest pricing, and standout
              men&apos;s fashion every single day.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={BRAND_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#141414] text-sm font-bold hover:bg-amber-300 transition"
              >
                <InstagramIcon className="w-4 h-4 text-[#9e0b22]" />
                <span>Follow {BRAND_PROFILE.handle}</span>
              </a>
              <a
                href={BRAND_PROFILE.ownerInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition"
              >
                <span>Prop: {BRAND_PROFILE.ownerHandle}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="bg-white/5 border border-white/15 rounded-2xl p-5 text-center w-full max-w-xs space-y-3">
              <MbrCrest className="w-16 h-16 mx-auto" />
              <p className="font-display text-xl font-bold tracking-wide">
                MBR FASHION HUB
              </p>
              <p className="text-xs text-neutral-400">
                #1 Anakapalli • #2 Gajuwaka • #3 Chodavaram • #4 Atchutapuram •
                #5 Yellamanchili
              </p>
            </div>
          </div>
        </div>

        {/* VIP New Drop Alerts Banner */}
        <div className="mt-8 rounded-3xl bg-white border border-neutral-200 p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xs">
          <div className="space-y-1.5 max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9e0b22]">
              <BellRing className="w-3.5 h-3.5" />
              New Inventory Alerts
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#141414]">
              GET FIRST ACCESS TO FRESH STOCK DROPS
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600">
              Leave your WhatsApp number or Instagram handle to get notified when
              new shirts, co-ord sets, and sneakers arrive at your branch.
            </p>
          </div>

          {vipSubscribed ? (
            <div className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#2e5247]/10 text-[#2e5247] text-sm font-bold border border-[#2e5247]/20">
              <Check className="w-4 h-4" />
              <span>You&apos;re on the #MBR VIP Drop List!</span>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (vipContact.trim()) {
                  setVipSubscribed(true);
                  setVipContact("");
                }
              }}
              className="w-full lg:w-auto flex flex-col sm:flex-row gap-2.5"
            >
              <input
                type="text"
                required
                value={vipContact}
                onChange={(e) => setVipContact(e.target.value)}
                placeholder="WhatsApp No. or @instagram"
                className="w-full sm:w-64 px-4 py-3 rounded-xl border border-neutral-300 bg-[#faf9f7] text-sm focus:outline-none focus:ring-2 focus:ring-[#9e0b22]/30 focus:border-[#9e0b22]"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#9e0b22] text-white text-sm font-bold hover:bg-[#780719] transition cursor-pointer shrink-0"
              >
                Notify Me
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Full Multi-Column Website Footer */}
      <footer className="mt-auto bg-[#0f0f0f] text-neutral-300 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Column 1: Brand Identity */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <MbrCrest className="w-11 h-11" />
                <div>
                  <p className="font-display text-xl font-bold text-white tracking-wide">
                    MBR <span className="text-[#e11d3c]">FASHION HUB</span>
                  </p>
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-emerald-400 uppercase">
                    THE MEN&apos;S WEAR
                  </p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-sm">
                Destination for modern men&apos;s formals, casuals, co-ord sets,
                and footwear across 5 showrooms in Anakapalli &amp; Visakhapatnam
                districts.
              </p>
              <div className="text-xs text-neutral-400">
                Proprietor:{" "}
                <strong className="text-white">
                  {BRAND_PROFILE.proprietor} (#MBR)
                </strong>
              </div>
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href={BRAND_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-[#9e0b22] text-white text-xs font-semibold transition"
                >
                  <InstagramIcon className="w-3.5 h-3.5" />
                  <span>{BRAND_PROFILE.handle}</span>
                </a>
                <a
                  href={BRAND_PROFILE.ownerInstagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition"
                >
                  <span>{BRAND_PROFILE.ownerHandle}</span>
                </a>
              </div>
            </div>

            {/* Column 2: Quick Shop Links */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Collections
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-neutral-400">
                {CATEGORIES.map((cat) => (
                  <li key={cat}>
                    <a
                      href="#collection"
                      onClick={() => setSelectedCategory(cat)}
                      className="hover:text-white transition"
                    >
                      {cat === "All" ? "All New Arrivals" : cat}
                    </a>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => setIsBagOpen(true)}
                    className="hover:text-white transition cursor-pointer"
                  >
                    Inquiry Bag ({bagCount})
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: 5 Showrooms */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Our 5 Branches
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-neutral-400">
                {STORE_BRANCHES.map((branch) => (
                  <li key={branch.id}>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${branch.mapQuery}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-white transition"
                    >
                      <span className="text-[#e11d3c] font-bold">
                        {branch.number}
                      </span>
                      <span>{branch.name}</span>
                      <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Store Hours & Support */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                Showroom Hours
              </h4>
              <div className="space-y-2 text-xs sm:text-sm text-neutral-400">
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#e11d3c] shrink-0" />
                  <span>Monday – Sunday: 10:00 AM – 9:30 PM</span>
                </p>
                <p>
                  Walk-in styling, size trials, and multi-branch stock checks
                  available daily.
                </p>
                <a
                  href="#branches"
                  className="inline-flex items-center gap-1.5 text-amber-300 font-semibold hover:underline pt-1"
                >
                  <MapPin className="w-4 h-4" />
                  <span>View All Store Directions</span>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Legal / Copyright Bar */}
          <div className="mt-10 pt-6 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
            <p>
              © 2026 <strong className="text-neutral-300">MBR Fashion Hub</strong>{" "}
              (Prop: {BRAND_PROFILE.proprietor}). All rights reserved.
            </p>
            <p>
              #1 Anakapalli • #2 Gajuwaka • #3 Chodavaram • #4 Atchutapuram • #5
              Yellamanchili
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Navigation */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-neutral-200 px-2 py-1.5 flex items-center justify-around"
        aria-label="Mobile Navigation"
      >
        <a
          href="#top"
          className="flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] font-semibold text-neutral-700 hover:text-[#9e0b22]"
        >
          <Home className="w-5 h-5" />
          <span>Home</span>
        </a>
        <a
          href="#collection"
          className="flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] font-semibold text-neutral-700 hover:text-[#9e0b22]"
        >
          <Grid2X2 className="w-5 h-5" />
          <span>Catalog</span>
        </a>
        <a
          href="#branches"
          className="flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] font-semibold text-neutral-700 hover:text-[#9e0b22]"
        >
          <MapPin className="w-5 h-5" />
          <span>Stores</span>
        </a>
        <button
          type="button"
          onClick={() => setIsBagOpen(true)}
          className="relative flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] font-semibold text-neutral-700 hover:text-[#9e0b22] cursor-pointer"
        >
          <ShoppingBag className="w-5 h-5" />
          <span>Bag</span>
          {bagCount > 0 && (
            <span className="absolute top-0.5 right-2 min-w-4 h-4 px-1 rounded-full bg-[#9e0b22] text-white text-[10px] font-bold flex items-center justify-center">
              {bagCount}
            </span>
          )}
        </button>
      </nav>

      {/* Product Quick-View & Size Selector Modal */}
      {activeProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeProduct.name}
        >
          <div className="bg-white w-full sm:max-w-2xl rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl max-h-[92vh] overflow-y-auto grid grid-cols-1 sm:grid-cols-2">
            <div className="relative aspect-[3/4] sm:aspect-auto bg-neutral-100">
              <Image
                src={activeProduct.image}
                alt={activeProduct.name}
                fill
                className="object-cover object-top"
              />
              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                className="sm:hidden absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-neutral-900 flex items-center justify-center shadow"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#9e0b22]">
                      {activeProduct.category} • {activeProduct.sku}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-[#141414] mt-0.5">
                      {activeProduct.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveProduct(null)}
                    className="hidden sm:flex w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 items-center justify-center cursor-pointer"
                    aria-label="Close modal"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-baseline gap-2.5">
                  <span className="font-display text-2xl font-bold text-[#141414]">
                    ₹{activeProduct.price.toLocaleString("en-IN")}
                  </span>
                  {activeProduct.originalPrice && (
                    <span className="text-sm text-neutral-400 line-through">
                      ₹{activeProduct.originalPrice.toLocaleString("en-IN")}
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {activeProduct.description}
                </p>

                <div className="text-xs text-neutral-600 space-y-1 bg-neutral-50 p-3 rounded-xl border border-neutral-200">
                  <p>
                    <strong>Color:</strong> {activeProduct.color}
                  </p>
                  <p>
                    <strong>Fabric:</strong> {activeProduct.fabric}
                  </p>
                </div>

                {/* Size Selector */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2">
                    Select Size
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeProduct.sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-11 px-3 py-2 rounded-lg text-xs font-bold border transition cursor-pointer ${
                          selectedSize === size
                            ? "bg-[#9e0b22] text-white border-[#9e0b22]"
                            : "bg-white text-neutral-800 border-neutral-300 hover:border-[#9e0b22]"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Branch Availability */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Available at Branches
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {STORE_BRANCHES.filter((b) =>
                      activeProduct.inStockBranches.includes(b.id)
                    ).map((b) => (
                      <span
                        key={b.id}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#2e5247]/10 text-[#2e5247] text-[11px] font-semibold"
                      >
                        <Check className="w-3 h-3" />
                        {b.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => addToBag(activeProduct, selectedSize)}
                className="w-full py-3.5 rounded-xl bg-[#9e0b22] text-white font-bold text-sm hover:bg-[#780719] transition cursor-pointer"
              >
                Add to Inquiry Bag — ₹
                {activeProduct.price.toLocaleString("en-IN")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Slide-Over Inquiry Bag Drawer */}
      {isBagOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Inquiry Bag"
        >
          <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
            <div className="p-4 sm:p-5 border-b border-neutral-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#9e0b22]" />
                <h3 className="font-display text-xl font-bold">
                  INQUIRY BAG ({bagCount})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsBagOpen(false)}
                className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center cursor-pointer"
                aria-label="Close bag"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
              {bag.length === 0 ? (
                <div className="text-center py-12 space-y-3">
                  <ShoppingBag className="w-10 h-10 text-neutral-300 mx-auto" />
                  <p className="font-semibold text-neutral-700">
                    Your inquiry bag is empty
                  </p>
                  <p className="text-xs text-neutral-500 max-w-xs mx-auto">
                    Select outfits from our lookbook to reserve at your nearest
                    MBR Fashion Hub branch.
                  </p>
                </div>
              ) : (
                <>
                  {bag.map((entry) => (
                    <div
                      key={`${entry.product.id}-${entry.size}`}
                      className="flex gap-3 p-3 rounded-xl border border-neutral-200 bg-[#faf9f7]"
                    >
                      <div className="relative w-16 h-20 rounded-lg overflow-hidden shrink-0 bg-neutral-200">
                        <Image
                          src={entry.product.image}
                          alt={entry.product.name}
                          fill
                          className="object-cover object-top"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm text-[#141414] truncate">
                          {entry.product.name}
                        </h4>
                        <p className="text-xs text-neutral-500 mt-0.5">
                          Size: <strong>{entry.size}</strong> • Qty:{" "}
                          <strong>{entry.quantity}</strong>
                        </p>
                        <p className="font-display text-base font-bold text-[#9e0b22] mt-1">
                          ₹
                          {(
                            entry.product.price * entry.quantity
                          ).toLocaleString("en-IN")}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          removeFromBag(entry.product.id, entry.size)
                        }
                        className="text-neutral-400 hover:text-red-600 self-start p-1 cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}

                  {/* Preferred Store Branch Selector */}
                  <div className="pt-2">
                    <label
                      htmlFor="pickup-branch"
                      className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5"
                    >
                      Preferred Store Branch
                    </label>
                    <select
                      id="pickup-branch"
                      value={preferredPickupBranch}
                      onChange={(e) => setPreferredPickupBranch(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#9e0b22]/30 focus:border-[#9e0b22]"
                    >
                      {STORE_BRANCHES.map((branch) => (
                        <option key={branch.id} value={branch.id}>
                          {branch.number} {branch.name} — {branch.area}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}
            </div>

            {bag.length > 0 && (
              <div className="p-4 sm:p-5 border-t border-neutral-200 bg-neutral-50 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-neutral-600">
                    Estimated Total
                  </span>
                  <span className="font-display text-2xl font-bold text-[#141414]">
                    ₹{bagTotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="w-full py-3 rounded-xl bg-[#141414] text-white text-sm font-bold inline-flex items-center justify-center gap-2 hover:bg-neutral-800 transition cursor-pointer"
                >
                  {copiedSummary ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>Order List Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Order Summary</span>
                    </>
                  )}
                </button>

                <a
                  href={BRAND_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-[#9e0b22] text-white text-sm font-bold inline-flex items-center justify-center gap-2 hover:bg-[#780719] transition"
                >
                  <InstagramIcon className="w-4 h-4" />
                  <span>Message {BRAND_PROFILE.handle} on Instagram</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
