"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { PRODUCTS, useShop } from "@/components/ShopState";
import { WishlistButton } from "@/components/WishlistButton";
import { ProductQuantityControl } from "@/components/ProductQuantityControl";

const IMG = {
  whey:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDSoNiZ7UItSyZXAbFFVA7wttFAWvUbk3U2f9bE1w2wZpbk4W7EJX6R6HqjaBax6IP6zkqcmzQRUosoa9aUDLiFZtuPE0rsyVGu7Rxl155HujsUfvnw3wqwNz5l6NMmrl6T9qp8yiQlVmw8Q_TWDj0E6LD924K88J73lG9vvIJXFcS8YSox2u6-ihcpKnJZPG0R-SWFsThu4VDnEo32v6jkLRjFAizEcZig70Fxn5I",
  oats:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDGwhsWA3_mHttjMr1a6QQh8hI29TpnPFn-4VavybrIA8P1Slt7P1E4GoBo0puYERNCjbW4OZVAWd9lsutWfvxhGNn2HtuNu1HCQ9yX8DrHbSfBkytYQQF2IyEbR93vxG1q0vdv9D3cdesIVbdz9AJ3ic8vzfPz3gxwxvxgbhacHWAnm8yD7lxq--FtvxG6G93WgYsEjMYBEguvZFCJoVU2oqNjklXc5uJ2QJomoog",
  rtd:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAjln6_um2fL00YWQlSdKTwpH3JVdCMcyThy8zCH5APdeeRKodcHXOZ4JNIi4aOX2rPugAxcVGgN8igHpgCjCDcDSSHqDItT7zPh_HHrqXQtxIuGBtknGYo3vsFkddffqfh34tSvirc5jdnAnm93wx24shEZ4DVUrLtne5zEdXPTxvU86UXoAegBdmDBOKpLSTlMmZKKYrgi1H73yr26DXZWrBmK0FTOE1Eftk-N5M",
  multi:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuC7TQzKVZKiOIMi9RYqNFNn8g5Jt0vrcHLcFj-xvh5DxmJABE1TTi01XkiClh88PoRvA3TbY9XsIYsNV5dglG6RjS5qS7M8EC1ZhXLBGQqV7HCoYyz--I5NEjhWgtLXDVfYWthZqrMJYVQaNLor5GS5OPfnTj8-0Ry0veCVz0O5PGMl2EbcuJw015tkyZRbOA8Ve0qtAif_YM9skqWiCAiGTwY4OG1ROJl6Rh7k_Lk",
  fiber:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuC8Hz64FsFvYfr4iKykyk-igaMzzrtkDpu0WPh5uVU1SVCRyKHiW8frd9hE-uJxLWWSK3wqeKK_iCFM8h3FTYcn0C9nbJgcfr-vpR03kPItdFbyUcdwsWPape_8lmUUyGTwVPnnU3sC3NsPP5vk_9vSvDf0NCzZ4imR8O-0U3pAdFHjLx3sdVCCB6UdjN_khyqBQSfYDntAjvqDS3qVPO4uDLQIWjM_KN7WYry8AT4",
};

type Spec = { value: string; label: string; color: string };
type Category = {
  id: string;
  name: string;
  discipline: string;
  disciplineColor: string;
  metric: string;
  metricColor: string;
  desc: string;
  tags: string[];
  specs: Spec[];
  img?: string;
  bg?: string;
  badge1: string;
  badge1Class: string;
  badge2: string;
  badge2Class: string;
  drawerSku: string;
  rating: number;
  price: number;
};

const CATEGORIES: Category[] = [
  {
    id: "protein",
    name: "Protein Powders",
    discipline: "DISCIPLINE 01 // CELLULAR REPAIR",
    disciplineColor: "text-primary-fixed",
    metric: "25",
    metricColor: "text-primary-fixed",
    desc: "Ultra-cold cross-flow microfiltration isolates the purest protein fractions, optimizing rapid muscular protein synthesis and zero digestive friction.",
    tags: ["Hydrolyzed Isolate", "Cold Whey Blend", "Fermented Pea & Brown Rice", "Clean Mass Anabolic"],
    specs: [
      { value: "5.8G", label: "BCAAs", color: "text-on-surface" },
      { value: "0.2G", label: "Lactose", color: "text-primary-fixed" },
      { value: "118", label: "Cals/Scoop", color: "text-secondary-fixed" },
    ],
    img: IMG.whey,
    badge1: "100% PURE MICRO-FILTERED",
    badge1Class: "bg-primary-fixed text-on-primary-fixed",
    badge2: "GRADE-A ISOLATE",
    badge2Class: "bg-surface-container-lowest/80 text-primary-fixed",
    drawerSku: "whey-isolate",
    rating: 4.9,
    price: 4899,
  },
  {
    id: "oats",
    name: "Oats & Superfoods",
    discipline: "DISCIPLINE 02 // SUSTAINED ENERGY",
    disciplineColor: "text-secondary-fixed",
    metric: "44",
    metricColor: "text-secondary-fixed",
    desc: "High-altitude whole oat groats fortified with raw organic chia, micronized dark cacao, and cold-pressed peanut meal for slow-release athletic endurance.",
    tags: ["Rolled Steel Cut Oats", "Instant Chia Blend", "Cacao Peanut Fuel Pouch"],
    specs: [
      { value: "12G", label: "Dietary Fiber", color: "text-on-surface" },
      { value: "LOW GI", label: "Insulin Load", color: "text-secondary-fixed" },
      { value: "20G", label: "Net Protein", color: "text-primary-fixed" },
    ],
    img: IMG.oats,
    badge1: "COMPLEX GLYCOGEN",
    badge1Class: "bg-secondary-container text-on-secondary-container",
    badge2: "WHOLE GRAIN 1KG",
    badge2Class: "bg-surface-container-lowest/80 text-secondary-fixed",
    drawerSku: "fuel-oats",
    rating: 4.8,
    price: 849,
  },
  {
    id: "rtd",
    name: "Ready to Drink & Bars",
    discipline: "DISCIPLINE 03 // INSTANT DELIVERY",
    disciplineColor: "text-primary-fixed",
    metric: "30",
    metricColor: "text-primary-fixed",
    desc: "Hydro-chilled ready-to-consume milk isolate shakes and triple-layered crisp wafer bars for immediate post-training catabolic interruption.",
    tags: ["RTD 30g Shake", "Salted Caramel Crisp Bar", "Electrolyte Gel Sachet"],
    specs: [
      { value: "0G", label: "Added Sugars", color: "text-on-surface" },
      { value: "550MG", label: "Electrolytes", color: "text-primary-fixed" },
      { value: "12-PK", label: "Crate Size", color: "text-on-surface" },
    ],
    bg: IMG.rtd,
    badge1: "ZERO PREP TIME",
    badge1Class: "bg-surface-container-highest text-primary-fixed",
    badge2: "330ML BEVERAGE",
    badge2Class: "bg-surface-container-lowest/80 text-on-surface-variant",
    drawerSku: "rtd-shakes",
    rating: 4.7,
    price: 1999,
  },
  {
    id: "vitamins",
    name: "Vitamins & Daily Minerals",
    discipline: "DISCIPLINE 04 // BIO-OPTIMIZATION",
    disciplineColor: "text-primary-fixed",
    metric: "180",
    metricColor: "text-primary-fixed",
    desc: "Pharmaceutical-grade micronutrient complexes tailored for heightened metabolic throughput, cardiovascular elasticity, and endocrine support.",
    tags: ["Elite Multi-Vitamin", "Triple-Strength Omega-3", "D3+K2 5000IU", "Zinc Magnesium Bisglycinate"],
    specs: [
      { value: "32", label: "Active Bioactives", color: "text-on-surface" },
      { value: "1200MG", label: "EPA / DHA", color: "text-secondary-fixed" },
      { value: "99.8%", label: "Bioavailability", color: "text-primary-fixed" },
    ],
    img: IMG.multi,
    badge1: "CLINICALLY CHELATED",
    badge1Class: "bg-primary-fixed text-on-primary-fixed",
    badge2: "60-DAY CYCLE",
    badge2Class: "bg-surface-container-lowest/80 text-primary-fixed",
    drawerSku: "multi-vitamin",
    rating: 4.8,
    price: 1699,
  },
  {
    id: "digestive",
    name: "Fiber & Digestive Health",
    discipline: "DISCIPLINE 05 // INTERNAL SYSTEM",
    disciplineColor: "text-secondary-fixed",
    metric: "50",
    metricColor: "text-secondary-fixed",
    desc: "Prebiotic botanical matrix combined with broad-spectrum digestive enzymes to ensure total nutrient assimilation and unyielding gut integrity during intense caloric loads.",
    tags: ["Prebiotic Dietary Fiber", "Gut Shield Daily Powder", "Full-Spectrum Enzyme Matrix"],
    specs: [
      { value: "14", label: "Strains", color: "text-on-surface" },
      { value: "ZERO", label: "Bloat Factor", color: "text-primary-fixed" },
      { value: "9G", label: "Soluble Fiber", color: "text-secondary-fixed" },
    ],
    bg: IMG.fiber,
    badge1: "MICROBIOME RESILIENCE",
    badge1Class: "bg-secondary-container text-on-secondary-container",
    badge2: "50B CFU ACTIVE",
    badge2Class: "bg-surface-container-lowest/80 text-on-surface-variant",
    drawerSku: "fiber-gut",
    rating: 4.6,
    price: 1299,
  },
];

const FILTERS = [
  { id: "all", label: "All Disciplines" },
  { id: "protein", label: "Protein Powders" },
  { id: "oats", label: "Oats & Snacks" },
  { id: "rtd", label: "Ready to Drink" },
  { id: "vitamins", label: "Vitamins & Daily" },
  { id: "digestive", label: "Gut Performance" },
];

const DRAWER_PRODUCTS: Record<string, { name: string; price: number; productId: string }> = {
  "whey-isolate": { name: "Apex 100% Whey Isolate 2.2kg", price: 4899, productId: "whey" },
  "fuel-oats": { name: "Apex Organic Fuel Oats 1kg", price: 849, productId: "oats" },
  "rtd-shakes": { name: "Ready-To-Drink Isolate 12x Pack", price: 1999, productId: "rtd" },
  "multi-vitamin": { name: "Ascend Elite Multi + Omega-3", price: 1699, productId: "multi" },
  "fiber-gut": { name: "Prebiotic Gut Matrix 50B", price: 1299, productId: "fiber" },
};

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
const categoryProductId: Record<string, string> = { protein: "whey", oats: "oats", rtd: "rtd", vitamins: "multi", digestive: "fiber" };

function CategoriesContent() {
  const { cart } = useShop();
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category") ?? "";
  const queryParam = searchParams.get("q") ?? "";
  const [activeFilter, setActiveFilter] = useState(categoryParam || "all");
  const [query, setQuery] = useState(queryParam);
  const [sortIndex, setSortIndex] = useState(0);
  const [compact, setCompact] = useState(false);
  const [showFilters, setShowFilters] = useState(true);
  const [drawerSku, setDrawerSku] = useState<string | null>(null);
  const [selectedFlavor, setSelectedFlavor] = useState("");
  const [selectedSizeId, setSelectedSizeId] = useState("");
  const [qty, setQty] = useState(1);
  const [toast, setToast] = useState<string | null>(null);

  const sortModes = ["Popularity", "Highest Rated", "Price: Low-High"];

  useEffect(() => {
    setActiveFilter(categoryParam || "all");
    setQuery(queryParam);
  }, [categoryParam, queryParam]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  const filtered = CATEGORIES.filter((c) => {
    const matchesFilter = activeFilter === "all" || c.id === activeFilter;
    const haystack = `${c.name} ${c.desc} ${c.tags.join(" ")}`.toLowerCase();
    const matchesQuery = haystack.includes(query.toLowerCase().trim());
    return matchesFilter && matchesQuery;
  }).sort((a, b) => {
    if (sortIndex === 1) return b.rating - a.rating;
    if (sortIndex === 2) return a.price - b.price;
    return 0;
  });

  const drawerProduct = drawerSku ? DRAWER_PRODUCTS[drawerSku] : null;
  const quantityFor = (sku: string) => {
    const productId = DRAWER_PRODUCTS[sku]?.productId;
    return cart.filter((line) => line.id === productId || productId === "whey" && line.id.startsWith("whey:")).reduce((sum, line) => sum + line.qty, 0);
  };
  const catalogProduct = drawerProduct ? PRODUCTS.find((product) => product.id === drawerProduct.productId) : null;
  const selectedSize = catalogProduct?.sizes?.find((size) => size.id === selectedSizeId);
  const openConfigurator = (sku: string) => {
    const product = PRODUCTS.find((item) => item.id === DRAWER_PRODUCTS[sku]?.productId);
    setQty(1);
    setSelectedFlavor(product?.flavors?.[0] ?? "");
    setSelectedSizeId(product?.sizes?.[0]?.id ?? "");
    setDrawerSku(sku);
  };

  return (
    <>
      <Header title="Categories" />
      <main className="flex flex-col relative w-full pt-16 pb-24 bg-surface min-h-screen">
        <div className="flex flex-col w-full lg:max-w-7xl lg:mx-auto">
          {/* Search */}
          <section className="px-margin-mobile pt-space-sm pb-space-xs">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-outline">
                <span className="material-symbols-outlined text-[20px]">search</span>
              </div>
              <input
                className="w-full h-12 pl-10 pr-24 bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant/60 font-body-sm text-body-sm rounded-lg focus:outline-none focus:ring-1 focus:ring-primary-fixed transition-all"
                placeholder="Search formula, compound or category..."
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <div className="absolute inset-y-0 right-1 flex items-center pr-2 gap-1.5">
                <button
                  aria-label="Filter Matrix"
                  aria-expanded={showFilters}
                  aria-controls="category-filter-options"
                  onClick={() => setShowFilters((visible) => !visible)}
                  className="h-8 px-2.5 rounded-lg bg-surface-container flex items-center gap-1 text-on-surface hover:text-primary-fixed text-label-sm font-label-sm tracking-wider uppercase transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px] text-primary-fixed">
                    tune
                  </span>
                  <span className="hidden sm:inline">Filter</span>
                </button>
              </div>
            </div>
          </section>

          {/* Filter chips */}
          {showFilters && <section id="category-filter-options" className="w-full py-space-sm overflow-x-auto no-scrollbar pl-margin-mobile">
            <div className="flex items-center gap-2 pr-margin-mobile">
              {FILTERS.map((f) => {
                const active = activeFilter === f.id;
                return (
                  <button
                    key={f.id}
                    onClick={() => {
                      setActiveFilter(f.id);
                      showToast(`Filtered: ${f.label}`);
                    }}
                    className={
                      active
                        ? "shrink-0 px-3.5 py-1.5 rounded-lg bg-primary-fixed text-on-primary-fixed font-label-caps text-label-caps uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-[0_0_12px_rgba(190,245,0,0.35)]"
                        : "shrink-0 px-3.5 py-1.5 rounded-lg bg-surface-container-high text-on-surface-variant font-label-caps text-label-caps uppercase tracking-wider flex items-center gap-1.5 hover:text-on-surface hover:bg-surface-container-highest transition-all"
                    }
                  >
                    <span
                      className={
                        active
                          ? "w-1.5 h-1.5 rounded-full bg-on-primary-fixed animate-pulse"
                          : "w-1.5 h-1.5 rounded-full bg-outline"
                      }
                    ></span>
                    {f.label}
                  </button>
                );
              })}
            </div>
          </section>}

          {/* Metric bar */}
          <section className="px-margin-mobile py-2 flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
            <div className="flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-primary-fixed"></span>
              <span className="uppercase tracking-widest text-on-surface font-label-caps">
                {filtered.length} CATEGORIES
              </span>
              <span className="text-outline-variant font-mono">/ {PRODUCTS.length} PRODUCTS</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  const next = (sortIndex + 1) % sortModes.length;
                  setSortIndex(next);
                  showToast(`Sorted by: ${sortModes[next]}`);
                }}
                className="flex items-center gap-1 px-2 py-1 rounded bg-surface-container text-on-surface hover:text-primary-fixed transition-colors"
              >
                <span className="material-symbols-outlined text-[14px]">swap_vert</span>
                <span className="uppercase tracking-wider text-[10px]">
                  {sortModes[sortIndex]}
                </span>
              </button>
              <button
                aria-label="Toggle Layout"
                onClick={() => {
                  setCompact((v) => !v);
                  showToast(compact ? "Full Dossier View Enabled" : "Dense Tactical Grid Enabled");
                }}
                className="p-1 rounded bg-surface-container text-on-surface hover:text-primary-fixed transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">
                  {compact ? "grid_view" : "view_agenda"}
                </span>
              </button>
            </div>
          </section>

          {/* Category modules */}
          <section
            className={
              compact
                ? "px-margin-mobile grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-space-md py-space-sm"
                : "px-margin-mobile grid grid-cols-1 lg:grid-cols-2 gap-space-md py-space-sm"
            }
          >
            {filtered.map((c) => (
              <article
                key={c.id}
                className="relative rounded-xl bg-surface-container-low overflow-hidden shadow-xl transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.8)]"
              >
                <div className="relative w-full h-48 bg-surface-container-lowest overflow-hidden">
                  {c.img ? (
                    <img
                      alt={`${c.name} category`}
                      className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-500"
                      src={c.img}
                    />
                  ) : (
                    <div
                      className="w-full h-full bg-cover bg-center transform hover:scale-105 transition-transform duration-500"
                      style={{ backgroundImage: `url('${c.bg}')` }}
                    ></div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-surface-container-low/40 to-transparent"></div>
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 items-center">
                    <span
                      className={`px-2 py-0.5 rounded-lg font-label-caps text-[10px] tracking-wider uppercase font-bold ${c.badge1Class}`}
                    >
                      {c.badge1}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-lg backdrop-blur-md font-label-caps text-[10px] tracking-wider uppercase ${c.badge2Class}`}
                    >
                      {c.badge2}
                    </span>
                  </div>
                  <WishlistButton
                    productId={categoryProductId[c.id]}
                    productName={c.name}
                    size="sm"
                    className="absolute right-3 top-3 bg-surface-container-lowest/80 backdrop-blur-md"
                  />
                </div>

                <div className="p-space-md flex flex-col gap-space-sm">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span
                        className={`font-label-caps text-label-caps uppercase tracking-widest leading-none block mb-1 ${c.disciplineColor}`}
                      >
                        {c.discipline}
                      </span>
                      <h2 className="font-headline-sm text-headline-sm uppercase text-on-surface tracking-tight">
                        {c.name}
                      </h2>
                    </div>
                    <span
                      className={`px-2 py-1 rounded bg-surface-container font-headline-sm text-headline-sm ${c.metricColor}`}
                    >
                      {c.metric}
                      <span className="text-xs uppercase text-on-surface-variant font-body-sm">
                        {c.id === "oats" ? "g/carb" : c.id === "rtd" ? "g/btl" : c.id === "vitamins" ? "caps" : c.id === "digestive" ? "B CFU" : "g/srv"}
                      </span>
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    {c.desc}
                  </p>
                  <div className="flex flex-wrap gap-1.5 py-1">
                    {c.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-1 rounded bg-surface-container-high text-on-surface text-[11px] font-body-sm"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="grid grid-cols-3 gap-2 p-2 rounded-lg bg-surface-container-lowest text-center">
                    {c.specs.map((s) => (
                      <div key={s.label} className="flex flex-col">
                        <span className={`font-label-metric text-[16px] ${s.color}`}>
                          {s.value}
                        </span>
                        <span className="font-label-caps text-[9px] uppercase text-on-surface-variant">
                          {s.label}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        openConfigurator(c.drawerSku);
                      }}
                      className="flex-1 h-11 px-4 rounded-lg bg-primary-fixed text-on-primary-fixed font-headline-sm text-label-caps uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-primary-fixed-dim transition-transform active:scale-[0.98]"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        add_shopping_cart
                      </span>
                      {quantityFor(c.drawerSku) ? `IN CART · ${quantityFor(c.drawerSku)}` : "Instant Configure"}
                    </button>
                    <button
                      type="button"
                      aria-label="Category Roster"
                      onClick={() => {
                        openConfigurator(c.drawerSku);
                      }}
                      className="w-11 h-11 rounded-lg bg-surface-container flex items-center justify-center text-on-surface hover:text-primary-fixed transition-colors"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
            {filtered.length === 0 ? (
              <p className="col-span-full rounded-xl bg-surface-container p-6 text-center font-body-sm text-body-sm text-on-surface-variant">
                No categories match your search. Try a different term.
              </p>
            ) : null}
          </section>

          {/* Formulation engine banner */}
          <section className="px-margin-mobile py-space-sm mb-space-md">
            <div className="p-space-md rounded-xl bg-surface-container-high relative overflow-hidden shadow-lg">
              <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-primary-fixed/5 pointer-events-none"></div>
              <div className="relative z-10 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-primary-fixed">
                  <span className="material-symbols-outlined text-[22px]">smart_toy</span>
                  <span className="font-label-caps text-label-caps uppercase tracking-wider">
                    Apex Athlete Support
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm uppercase text-on-surface">
                  Need help choosing your stack?
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Ask our support team about training goals, daily routines, and
                  product options before choosing a formula.
                </p>
                <div className="pt-1 flex items-center gap-2">
                  <Link href="/support#faq" className="px-4 py-2 rounded-lg bg-primary-fixed text-on-primary-fixed font-label-caps text-label-caps uppercase font-bold tracking-wider hover:bg-primary-fixed-dim transition-colors flex items-center gap-1.5">
                    <span>ASK ATHLETE SUPPORT</span>
                    <span className="material-symbols-outlined text-[16px]">
                      chevron_right
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Instant product configurator"
        aria-hidden={!drawerSku}
        className={
          drawerSku
            ? "fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50 bg-surface-container-lowest/85 backdrop-blur-md transition-opacity duration-300 flex items-end justify-center p-0 opacity-100"
            : "fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50 bg-surface-container-lowest/85 backdrop-blur-md opacity-0 pointer-events-none transition-opacity duration-300 flex items-end justify-center p-0"
        }
        onClick={(e) => {
          if (e.target === e.currentTarget) setDrawerSku(null);
        }}
      >
        <div
          className={
            drawerSku
              ? "w-full bg-surface-container-low rounded-t-2xl p-space-md flex flex-col gap-space-sm shadow-2xl transition-transform duration-300 max-h-[85vh] overflow-y-auto translate-y-0"
              : "w-full bg-surface-container-low rounded-t-2xl p-space-md flex flex-col gap-space-sm shadow-2xl transform translate-y-full transition-transform duration-300 max-h-[85vh] overflow-y-auto"
          }
        >
          <div className="flex items-center justify-between pb-2 border-b border-surface-container-highest/40">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-fixed animate-pulse"></span>
              <h3 className="font-headline-sm text-headline-sm uppercase text-on-surface">
                Formula Configurator
              </h3>
            </div>
            <button
              type="button"
              aria-label="Close product configurator"
              onClick={() => setDrawerSku(null)}
              className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:text-primary-fixed"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>

          <div className="flex items-center gap-3 p-2 rounded-lg bg-surface-container-lowest">
            <div className="w-14 h-14 rounded bg-surface-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[28px] text-primary-fixed">
                science
              </span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-label-caps text-[11px] uppercase text-primary-fixed tracking-wider truncate">
                Clinical Grade
              </span>
              <span className="font-headline-sm text-[16px] text-on-surface uppercase truncate">
                {drawerProduct?.name ?? "Apex Whey Isolate 2.2kg"}
              </span>
              <span className="font-label-metric text-[16px] text-on-surface">
                {inr(selectedSize?.price ?? drawerProduct?.price ?? 4899)}
              </span>
            </div>
          </div>

          {catalogProduct?.flavors?.length ? <div className="flex flex-col gap-1.5">
            <span className="font-label-caps text-label-caps uppercase text-on-surface-variant">Batch Flavor Variant</span>
            <span className="sr-only" aria-live="polite">Selected flavor: {selectedFlavor}</span>
            <div className="grid grid-cols-2 gap-2">{catalogProduct.flavors.map((flavor) => {
              const selected = selectedFlavor === flavor;
              return <button key={flavor} type="button" aria-pressed={selected} onClick={() => setSelectedFlavor(flavor)} className={selected ? "cursor-pointer rounded-lg border border-primary-fixed/70 bg-surface-container p-2.5 text-left text-on-surface flex items-center justify-between font-label-caps uppercase text-[11px] transition-all" : "cursor-pointer rounded-lg border border-transparent bg-surface-container-lowest p-2.5 text-left text-on-surface-variant flex items-center justify-between font-label-caps uppercase text-[11px] transition-all hover:border-primary-fixed/40 hover:bg-surface-container hover:text-on-surface active:scale-[0.98]"}>
                <span>{flavor}</span><span className={selected ? "flex h-4 w-4 items-center justify-center rounded-full bg-primary-fixed text-on-primary-fixed" : "h-4 w-4 rounded-full border border-outline"}>{selected && <span className="material-symbols-outlined text-[12px]">check</span>}</span>
              </button>;
            })}</div>
          </div> : null}

          {catalogProduct?.sizes?.length ? <div className="flex flex-col gap-1.5">
            <span className="font-label-caps text-label-caps uppercase text-on-surface-variant">Select size</span>
            <div className="grid gap-2">{catalogProduct.sizes.map((size) => <button key={size.id} type="button" aria-pressed={selectedSizeId === size.id} onClick={() => setSelectedSizeId(size.id)} className={`flex items-center justify-between rounded-lg p-3 text-left text-sm ${selectedSizeId === size.id ? "border border-primary-fixed bg-surface-container text-on-surface" : "bg-surface-container-lowest text-on-surface-variant"}`}><span>{size.label}</span><span>{inr(size.price)}</span></button>)}</div>
          </div> : null}

          <div className="flex items-center justify-between pt-1">
            <span className="font-label-caps text-label-caps uppercase text-on-surface-variant">
              Serving Supply
            </span>
            <div className="flex items-center gap-2 bg-surface-container-lowest p-1 rounded-lg">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded bg-surface-container text-on-surface flex items-center justify-center hover:text-primary-fixed font-bold"
              >
                -
              </button>
              <span className="w-8 text-center font-label-metric text-[16px] text-on-surface">
                {qty}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => Math.min(10, q + 1))}
                className="w-8 h-8 rounded bg-surface-container text-on-surface flex items-center justify-center hover:text-primary-fixed font-bold"
              >
                +
              </button>
            </div>
          </div>

          <div className="pt-2 flex flex-col gap-2">
            {catalogProduct && <ProductQuantityControl
              product={{ ...catalogProduct, price: selectedSize?.price ?? catalogProduct.price, mrp: selectedSize?.mrp ?? catalogProduct.mrp, meta: [selectedFlavor, selectedSize?.label].filter(Boolean).join(" • ") || catalogProduct.meta }}
              variant={[selectedSize?.id, selectedFlavor].filter(Boolean).join(":")}
              initialQuantity={qty}
              label={`Commit to Gym Bag • ${inr((selectedSize?.price ?? drawerProduct?.price ?? 0) * qty)}`}
              addLabel={`Add ${drawerProduct?.name ?? "product"}${selectedFlavor ? ` ${selectedFlavor} flavor` : ""} to cart`}
              addClassName="w-full h-12 rounded-lg bg-primary-fixed px-3 text-on-primary-fixed text-label-caps shadow-[0_0_16px_rgba(190,245,0,0.4)] hover:bg-primary-fixed-dim"
            />}
            <span className="text-center font-label-sm text-[10px] text-on-surface-variant tracking-wider uppercase">
              Your selection is saved in your bag until you check out via WhatsApp
            </span>
          </div>
        </div>
      </div>

      {/* Toast */}
      <div
        className={
          toast
            ? "fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-lg bg-surface-container-highest/95 backdrop-blur-xl text-on-surface shadow-2xl flex items-center gap-2.5 transition-all duration-300 opacity-100"
            : "fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-lg bg-surface-container-highest/95 backdrop-blur-xl text-on-surface shadow-2xl flex items-center gap-2.5 opacity-0 pointer-events-none transition-all duration-300"
        }
      >
        <span className="material-symbols-outlined text-primary-fixed text-[20px]">
          check_circle
        </span>
        <span className="font-label-caps text-label-caps uppercase tracking-wide">
          {toast ?? "Category Matrix Synced"}
        </span>
      </div>

      <BottomNav active="categories" />
    </>
  );
}

export default function CategoriesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-surface px-6 pt-24 text-sm text-on-surface-variant">Loading categories…</div>}>
      <CategoriesContent />
    </Suspense>
  );
}
