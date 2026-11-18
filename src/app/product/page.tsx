"use client";

import { useState } from "react";
import Image from "next/image";
import { Header } from "@/components/Header";
import { useShop, PRODUCTS, type ShopProduct } from "@/components/ShopState";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { WishlistButton } from "@/components/WishlistButton";
import { ProductQuantityControl } from "@/components/ProductQuantityControl";

const IMG = {
  whey:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDSoNiZ7UItSyZXAbFFVA7wttFAWvUbk3U2f9bE1w2wZpbk4W7EJX6R6HqjaBax6IP6zkqcmzQRUosoa9aUDLiFZtuPE0rsyVGu7Rxl155HujsUfvnw3wqwNz5l6NMmrl6T9qp8yiQlVmw8Q_TWDj0E6LD924K88J73lG9vvIJXFcS8YSox2u6-ihcpKnJZPG0R-SWFsThu4VDnEo32v6jkLRjFAizEcZig70Fxn5I",
  label:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAFdWr_3nUNFgU2ndz2mNL9NlQyYn5BQCQZIHWIfUJ--BPLaXETKlN6AlJnqpbWzynVXUGaBw9Nz6Wi1qsGmcUnjOLCQ-tuIpegfILRzYFCGfs3jIgNcmROboP8CrOPkqBewQLL0x2e-hNuy_gN4bo6q-aVhBQPYuI9k-_dP6xQHCknpmpYsBX1qEiyrBiUYR04wJFSd0l31N5zkLTrADWak1FKl2bWmXU_QfUcn38",
  shaker:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCJLPSSisGg0n93XqlySHoa010HzU-96W2jJdefEvryF4fCJxNf3tcB7PVUg8MXDl4IlBLXRAutTFMCsEFPyRAvaMIs10s9MyaR1Xubov_VB38WF4A97BHhobA6k-wXUVCRmoBdiLH3o7HI-bRZneRlaP7brfMAA2VmbgHdXWCzh95wqzVNuM8iCrcZ9u5obi7R_twfq7LU3o-IWFq8HFnOl2AMkU8yf5LgWMkjVBM",
  omega:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBU5N4olbxYYIin8Z93wKwE7uXba0tkBbjTXH429_xj70vWArLK7vfh2ikK_1WHzOd6ip12BadGMxpaXx39oCszURjfcWzqgU2TBvakutY4zslyDoZ_-QWqFE8QPfs9wuN7HtW-zoi1SPu7brPZE3IKCMaul0rNxKUQZNs5i3JcuZzCJHgbhxPNHV44qz1zvXyAW4_cuk4iWLsRa-9TA9nHy0K5IXpiTEZfiiqOq7c",
};

const THUMBS = [IMG.whey, IMG.label, IMG.shaker];

const FLAVORS = [
  { name: "Double Dutch Choc", full: "Double Dutch Chocolate", sub: "Rich Cacao & Creamy", dot: "bg-[#5a3825]", subClass: "text-primary-fixed" },
  { name: "Vanilla Blast", full: "Vanilla Blast", sub: "Madagascan Bean", dot: "bg-[#f4e29d]", subClass: "text-outline" },
  { name: "Café Mocha", full: "Café Mocha", sub: "Real Arabica Infused", dot: "bg-[#7a5033]", subClass: "text-outline" },
  { name: "Peanut Butter Crunch", full: "Peanut Butter Crunch", sub: "Roasted Salted Nut", dot: "bg-[#c6893f]", subClass: "text-outline" },
];

const SIZES = [
  { label: "2.2 kg (4.85 lbs)", price: 4899, mrp: 5999, servings: "70 Servings • ₹70 / Scoop", badge: "MOST POPULAR" },
  { label: "1 kg (2.2 lbs)", price: 2499, mrp: 2999, servings: "30 Servings • ₹83 / Scoop", badge: "" },
  { label: "4 kg Giant Athlete Tub", price: 8499, mrp: 10499, servings: "133 Servings • ₹63 / Scoop", badge: "MAX SAVINGS" },
];

const inr = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

function CatalogCard({ product }: { product: ShopProduct }) {
  const [flavor, setFlavor] = useState(product.flavors?.[0] ?? "");
  const [size, setSize] = useState(product.sizes?.[0]?.id ?? "");
  const selectedSize = product.sizes?.find((option) => option.id === size);
  const price = selectedSize?.price ?? product.price;
  const mrp = selectedSize?.mrp ?? product.mrp;
  const metaParts = [flavor || null, selectedSize?.label ?? (size ? null : product.meta)].filter(Boolean);
  const cartMeta = metaParts.length ? metaParts.join(" • ") : product.meta;
  const variant = [size || null, flavor || null].filter(Boolean).join(":");
  const discount = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/5 bg-surface-container-low shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <div className="relative aspect-square overflow-hidden bg-surface-container-lowest">
        <Image
          src={product.img}
          alt={product.name}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-surface/85 px-2.5 py-1 font-label-caps text-[9px] font-bold uppercase tracking-widest text-primary-fixed backdrop-blur">
          {product.tag}
        </span>
        <WishlistButton
          productId={product.id}
          productName={product.name}
          size="sm"
          className="absolute right-2 top-2 rounded-full bg-surface/85 backdrop-blur"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="min-w-0">
          <h2 className="line-clamp-2 font-headline-sm text-[15px] font-bold uppercase leading-snug text-on-surface">
            {product.name}
          </h2>
          <p className="mt-1 truncate font-label-caps text-[10px] uppercase tracking-wide text-on-surface-variant">
            {cartMeta}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded bg-surface-container px-2 py-1 text-xs font-bold text-on-surface">
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-[14px] leading-none text-primary-fixed"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              star
            </span>
            {product.rating}
          </span>
          <span className="font-label-caps text-[9px] uppercase tracking-widest text-on-surface-variant">
            Catalog rating
          </span>
        </div>

        {product.flavors?.length ? (
          <div>
            <span className="font-label-caps text-[9px] font-bold uppercase tracking-widest text-on-surface-variant">
              Flavours
            </span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {product.flavors.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={flavor === option}
                  onClick={() => setFlavor(option)}
                  className={`rounded-full border px-2.5 py-1 font-label-caps text-[9px] font-bold uppercase tracking-wide transition-colors ${
                    flavor === option
                      ? "border-primary-fixed bg-primary-fixed/15 text-primary-fixed"
                      : "border-outline-variant/40 bg-surface-container-lowest text-on-surface-variant hover:border-primary-fixed/50 hover:text-on-surface"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {product.sizes?.length ? (
          <div>
            <span className="font-label-caps text-[9px] font-bold uppercase tracking-widest text-on-surface-variant">
              Pack size
            </span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {product.sizes.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={size === option.id}
                  onClick={() => setSize(option.id)}
                  className={`rounded-full border px-2.5 py-1 font-label-caps text-[9px] font-bold uppercase tracking-wide transition-colors ${
                    size === option.id
                      ? "border-primary-fixed bg-primary-fixed/15 text-primary-fixed"
                      : "border-outline-variant/40 bg-surface-container-lowest text-on-surface-variant hover:border-primary-fixed/50 hover:text-on-surface"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <details className="rounded-lg border border-white/5 bg-surface-container-lowest px-3 py-2">
          <summary className="cursor-pointer list-none font-label-caps text-[10px] font-bold uppercase tracking-widest text-primary-fixed">
            Product details
          </summary>
          <dl className="mt-2 space-y-1.5 font-body-sm text-body-sm text-on-surface-variant">
            <div className="flex justify-between gap-3">
              <dt className="font-label-caps text-[9px] uppercase tracking-wide">Category</dt>
              <dd className="text-right text-on-surface">{product.tag}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="font-label-caps text-[9px] uppercase tracking-wide">Pack / format</dt>
              <dd className="text-right text-on-surface">{cartMeta}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="font-label-caps text-[9px] uppercase tracking-wide">Catalog rating</dt>
              <dd className="text-right text-on-surface">{product.rating} / 5</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="font-label-caps text-[9px] uppercase tracking-wide">MRP</dt>
              <dd className="text-right text-on-surface">{inr(mrp)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="font-label-caps text-[9px] uppercase tracking-wide">Savings</dt>
              <dd className="text-right text-primary-fixed">
                {inr(Math.max(0, mrp - price))}
                {discount > 0 ? ` (${discount}%)` : ""}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="font-label-caps text-[9px] uppercase tracking-wide">Flavours</dt>
              <dd className="text-right text-on-surface">{product.flavors?.join(", ") || "Standard"}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="font-label-caps text-[9px] uppercase tracking-wide">Sizes</dt>
              <dd className="text-right text-on-surface">
                {product.sizes?.map((option) => option.label).join(" · ") || "Single pack"}
              </dd>
            </div>
          </dl>
        </details>

        <div className="mt-auto flex flex-wrap items-end gap-x-2 gap-y-1">
          <span className="font-headline-sm text-xl font-extrabold text-primary-fixed">{inr(price)}</span>
          <span className="text-sm text-on-surface-variant line-through">{inr(mrp)}</span>
          {discount > 0 ? (
            <span className="rounded bg-secondary-container/30 px-1.5 py-0.5 font-label-caps text-[9px] font-bold uppercase text-secondary-fixed">
              Save {discount}%
            </span>
          ) : null}
        </div>

        <ProductQuantityControl
          product={{ ...product, price, mrp, meta: cartMeta }}
          variant={variant}
          label="ADD"
          addLabel={`Add ${product.name}${variant ? ` ${variant.replaceAll(":", " ")}` : ""} to cart`}
          className="h-11 w-full bg-primary-fixed text-on-primary-fixed hover:bg-primary-fixed-dim"
        />
      </div>
    </article>
  );
}

export default function ProductPage() {
  const { addToCart: addItemToCart, cart } = useShop();
  const router = useRouter();
  const [thumb, setThumb] = useState(0);
  const [flavor, setFlavor] = useState(0);
  const [size, setSize] = useState(0);

  const active = SIZES[size];
  const selectedProduct = () => {
    const product = PRODUCTS[0];
    return { product: { ...product, price: active.price, mrp: active.mrp, meta: `${FLAVORS[flavor].full} • ${active.label}` }, variant: `${size === 0 ? "2.2kg" : size === 1 ? "1kg" : "4kg"}:${FLAVORS[flavor].full}` };
  };
  const selected = selectedProduct();
  const selectedId = `${selected.product.id}:${selected.variant}`;
  const selectedQty = cart.find((item) => item.id === selectedId)?.qty ?? 0;

  return (
    <>
      <Header title="Shop" showBack />
      <main className="flex flex-col relative w-full pt-16 pb-safe bg-surface min-h-screen">
        <div className="flex flex-col w-full pb-32 lg:max-w-5xl lg:mx-auto">
          <section className="px-margin-mobile pt-5">
            <span className="font-label-caps text-[10px] font-bold uppercase tracking-[0.2em] text-primary-fixed">
              Apex Labs catalog
            </span>
            <h1 className="mt-2 font-headline-lg-mobile text-3xl font-black uppercase tracking-tight text-on-surface sm:text-4xl">
              SHOP ALL PRODUCTS
            </h1>
            <p className="mt-2 max-w-2xl font-body-sm text-body-sm leading-relaxed text-on-surface-variant">
              Browse every product with current pricing, pack details, ratings, variants and cart-ready ordering.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PRODUCTS.map((product) => (
                <CatalogCard key={product.id} product={product} />
              ))}
            </div>
          </section>

          <section className="px-margin-mobile pt-10">
            <span className="font-label-caps text-[10px] font-bold uppercase tracking-[0.2em] text-primary-fixed">
              Featured breakdown
            </span>
            <h2 className="mt-2 font-headline-lg-mobile text-2xl font-black uppercase tracking-tight text-on-surface sm:text-3xl">
              ISO-BURST DEEP DIVE
            </h2>
          </section>

          {/* Breadcrumb */}
          <div className="px-margin-mobile pt-3 pb-2 flex items-center justify-between gap-2 overflow-x-auto text-on-surface-variant">
            <nav className="flex items-center gap-1 font-label-caps text-label-caps shrink-0">
              <Link className="hover:text-primary-fixed transition-colors" href="/">
                HOME
              </Link>
              <span className="text-[10px] text-outline">/</span>
              <a className="hover:text-primary-fixed transition-colors" href="/categories">
                PROTEIN
              </a>
              <span className="text-[10px] text-outline">/</span>
              <span className="text-primary-fixed font-bold truncate max-w-[130px]">
                ISO-BURST
              </span>
            </nav>
            <div className="flex items-center gap-1.5 shrink-0 bg-surface-container-high px-2 py-0.5 rounded-full text-primary-fixed">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-fixed shadow-[0_0_8px_#bef500]"></span>
              <span className="font-label-caps text-[10px] uppercase tracking-wider">
                LAB VERIFIED BATCH #8491
              </span>
            </div>
          </div>

          {/* Showcase */}
          <section className="relative w-full px-margin-mobile pt-1">
            <div className="relative w-full rounded-xl bg-surface-container-lowest overflow-hidden shadow-2xl">
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-primary-fixed/15 blur-[64px] pointer-events-none"></div>
              <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/80 to-transparent z-10 pointer-events-none"></div>
              <div className="absolute top-3 inset-x-3 flex items-center justify-between z-20">
                <span className="inline-flex items-center gap-1.5 bg-secondary-container text-on-secondary-container font-label-caps text-label-caps px-2.5 py-1 rounded shadow-md uppercase tracking-wider">
                  <span className="material-symbols-outlined text-[14px]">
                    local_fire_department
                  </span>{" "}
                  BESTSELLER
                </span>
                <span className="inline-flex items-center gap-1 bg-surface-container-highest/90 backdrop-blur-md text-primary-fixed font-label-caps text-[10px] px-2 py-1 rounded shadow">
                  <span className="material-symbols-outlined text-[13px]">verified</span>{" "}
                  INFORMED-SPORT TESTED
                </span>
              </div>
              <div className="relative w-full h-[360px] flex items-center justify-center p-4">
                <img
                  alt="APEX ISO-BURST 100% Pure Whey Isolate Tub"
                  className="h-full w-full object-contain filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.85)] transition-all duration-300 transform scale-100 hover:scale-105"
                  src={THUMBS[thumb]}
                />
              </div>
              <div className="relative z-20 px-3 pb-3 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  {THUMBS.map((t, i) => (
                    <button
                      key={i}
                      onClick={() => setThumb(i)}
                      className={
                        i === thumb
                          ? "w-12 h-12 rounded-lg bg-surface-container-high p-1 shadow-md transition-all"
                          : "w-12 h-12 rounded-lg bg-surface-container-low p-1 shadow transition-all opacity-70 hover:opacity-100"
                      }
                    >
                      <img alt={`View ${i + 1}`} className="w-full h-full object-cover rounded" src={t} />
                    </button>
                  ))}
                </div>
                <div className="flex flex-col items-end">
                  <span className="font-label-caps text-[10px] text-on-surface-variant uppercase">
                    STOCK VELOCITY
                  </span>
                  <div className="flex items-center gap-1 text-secondary font-label-caps text-label-caps">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span>
                    <span>28 TUBS LEFT AT THIS TIER</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Title & rating */}
          <section className="px-margin-mobile pt-4 flex flex-col gap-1">
            <div className="flex items-center justify-between">
              <span className="font-label-caps text-label-caps text-primary-fixed tracking-widest uppercase">
                CLINICAL CROSS-FLOW MICROFILTERED
              </span>
              <WishlistButton productId="whey" productName="ISO-BURST Whey Isolate" className="rounded-lg bg-surface-container" iconSize="text-[20px]" />
            </div>
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface uppercase tracking-tight leading-none mt-1">
              APEX ISO-BURST <span className="text-primary-fixed">100% WHEY ISOLATE</span>
            </h2>
            <div className="flex items-center gap-3 mt-1.5">
              <div className="flex items-center gap-1 bg-surface-container-high px-2 py-0.5 rounded text-primary-fixed">
                <span
                  className="material-symbols-outlined text-[16px] text-primary-fixed"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span className="font-label-metric text-[15px] font-bold text-on-surface">
                  4.9
                </span>
              </div>
              <a
                className="font-body-sm text-body-sm text-outline hover:text-on-surface underline underline-offset-4 decoration-outline-variant"
                href="#reviews"
              >
                1,420 Verified Athlete Reviews
              </a>
              <span className="text-outline text-body-sm">•</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
                <span className="material-symbols-outlined text-[15px] text-primary-fixed">
                  verified_user
                </span>{" "}
                Instant COA
              </span>
            </div>

            <div className="flex items-baseline gap-2.5 mt-3 bg-surface-container-low p-3 rounded-lg shadow-sm">
              <div className="flex items-baseline gap-1">
                <span className="font-headline-lg-mobile text-headline-lg-mobile text-primary-fixed tracking-tight font-extrabold">
                  ₹{active.price.toLocaleString("en-IN")}
                </span>
                <span className="font-body-md text-body-md text-outline line-through">
                  ₹{active.mrp.toLocaleString("en-IN")}
                </span>
              </div>
              <span className="bg-secondary-container/30 text-secondary-fixed font-label-caps text-label-caps px-2 py-0.5 rounded uppercase font-bold">
                SAVE {Math.round(((active.mrp - active.price) / active.mrp) * 100)}% (₹
                {(active.mrp - active.price).toLocaleString("en-IN")})
              </span>
              <span className="ml-auto font-label-caps text-[10px] text-on-surface-variant text-right">
                MRP INCL. ALL TAXES
                <br />
                <span className="text-primary-fixed font-bold">FREE 24H DISPATCH</span>
              </span>
            </div>
          </section>

          {/* Specs */}
          <section className="px-margin-mobile pt-4">
            <div className="grid grid-cols-4 gap-2">
              {[
                { v: "27", u: "G", l: "PROTEIN/SCOOP", c: "text-primary-fixed" },
                { v: "5.8", u: "G", l: "NATIVE BCAAS", c: "text-on-surface" },
                { v: "4.3", u: "G", l: "GLUTAMINE", c: "text-on-surface" },
                { v: "0", u: "G", l: "ADDED SUGAR", c: "text-primary-fixed" },
              ].map((s) => (
                <div
                  key={s.l}
                  className="bg-surface-container p-2.5 rounded-lg flex flex-col items-center justify-center text-center shadow-inner"
                >
                  <span className={`font-label-metric text-label-metric ${s.c}`}>
                    {s.v}
                    <span className="text-body-sm">{s.u}</span>
                  </span>
                  <span className="font-label-caps text-[10px] text-on-surface-variant uppercase mt-0.5">
                    {s.l}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-2 flex items-center justify-between px-2 py-1.5 bg-surface-container-lowest rounded text-on-surface-variant font-label-caps text-[11px]">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px] text-primary-fixed">
                  speed
                </span>{" "}
                118 KCAL PER SERVING
              </span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px] text-primary-fixed">
                  check_circle
                </span>{" "}
                100% WHEY ISOLATE ONLY
              </span>
              <span>0.2G FAT</span>
            </div>
          </section>

          {/* Flavor selector */}
          <section className="px-margin-mobile pt-5">
            <div className="flex items-center justify-between mb-2">
              <span className="font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
                SELECT FLAVOUR FORMULATION
              </span>
              <span className="font-label-caps text-label-caps text-primary-fixed uppercase font-bold">
                {FLAVORS[flavor].full}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {FLAVORS.map((f, i) => (
                <button
                  key={f.name}
                  onClick={() => setFlavor(i)}
                  className={
                    i === flavor
                      ? "flex items-center gap-2.5 p-2.5 rounded-lg bg-surface-container-high text-left transition-all shadow-sm"
                      : "flex items-center gap-2.5 p-2.5 rounded-lg bg-surface-container text-left transition-all shadow-sm opacity-80 hover:opacity-100"
                  }
                >
                  <span className={`w-3.5 h-3.5 rounded-full shrink-0 shadow ${f.dot}`}></span>
                  <div className="min-w-0">
                    <div className="font-body-sm text-body-sm font-bold text-on-surface truncate">
                      {f.name}
                    </div>
                    <div className={`font-label-caps text-[10px] ${f.subClass}`}>{f.sub}</div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Size selector */}
          <section className="px-margin-mobile pt-5">
            <div className="flex items-center justify-between mb-2">
              <span className="font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
                SELECT SIZE MATRIX
              </span>
              <span className="font-label-caps text-[10px] text-secondary-fixed">
                BEST VALUE: 2.2 KG
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {SIZES.map((s, i) => {
                const isActive = i === size;
                return (
                  <div
                    key={s.label}
                    onClick={() => setSize(i)}
                    className={
                      isActive
                        ? "relative p-3 rounded-lg bg-surface-container-high flex items-center justify-between cursor-pointer shadow-md transition-all"
                        : "relative p-3 rounded-lg bg-surface-container flex items-center justify-between cursor-pointer shadow-sm transition-all opacity-85 hover:opacity-100"
                    }
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={
                          isActive
                            ? "w-5 h-5 rounded flex items-center justify-center bg-primary-fixed text-on-primary-fixed"
                            : "w-5 h-5 rounded flex items-center justify-center bg-surface-container-highest text-transparent"
                        }
                      >
                        <span className="material-symbols-outlined text-[16px] font-bold">
                          check
                        </span>
                      </div>
                      <div>
                        <div className="font-headline-sm text-[16px] text-on-surface font-bold uppercase flex items-center gap-2">
                          {s.label}
                          {s.badge && (
                            <span
                              className={
                                s.badge === "MAX SAVINGS"
                                  ? "bg-secondary-container text-on-secondary-container text-[10px] font-label-caps px-1.5 py-0.2 rounded font-bold"
                                  : "bg-primary-fixed/20 text-primary-fixed text-[10px] font-label-caps px-1.5 py-0.2 rounded font-bold"
                              }
                            >
                              {s.badge}
                            </span>
                          )}
                        </div>
                        <div className="font-body-sm text-body-sm text-outline">
                          {s.servings}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div
                        className={
                          isActive
                            ? "font-headline-sm text-[18px] text-primary-fixed font-bold"
                            : "font-headline-sm text-[18px] text-on-surface font-bold"
                        }
                      >
                        ₹{s.price.toLocaleString("en-IN")}
                      </div>
                      <div className="font-label-caps text-[11px] text-outline line-through">
                        ₹{s.mrp.toLocaleString("en-IN")}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Bundle */}
          <section className="px-margin-mobile pt-6">
            <div className="p-3.5 rounded-xl bg-surface-container-high shadow-lg">
              <div className="flex items-center justify-between mb-3">
                <span className="font-label-caps text-label-caps text-secondary uppercase font-bold tracking-wider flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">all_inclusive</span>{" "}
                  FREQUENTLY BOUGHT TOGETHER
                </span>
                <span className="bg-secondary-container/40 text-secondary-fixed text-[10px] font-label-caps px-2 py-0.5 rounded font-bold">
                  SAVE ₹600 EXTRA
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 bg-surface-container-lowest p-2.5 rounded-lg">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-14 h-14 rounded bg-surface-container p-1 shrink-0">
                    <img alt="APEX Iso Burst" className="w-full h-full object-contain" src={IMG.whey} />
                  </div>
                  <span className="material-symbols-outlined text-primary-fixed text-[18px] shrink-0">
                    add
                  </span>
                  <div className="w-14 h-14 rounded bg-surface-container p-1 shrink-0">
                    <img alt="APEX Omega Elite" className="w-full h-full object-cover rounded" src={IMG.omega} />
                  </div>
                  <div className="min-w-0 ml-1">
                    <div className="font-body-sm text-body-sm font-bold text-on-surface truncate">
                      ISO-BURST + Omega Elite
                    </div>
                    <div className="font-label-caps text-[10px] text-outline truncate">
                      Complete Hypertrophy Stack
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div>
                  <div className="font-label-caps text-[10px] text-on-surface-variant uppercase">
                    BUNDLE TOTAL
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-headline-sm text-headline-sm text-primary-fixed">
                      ₹5,999
                    </span>
                    <span className="font-body-sm text-body-sm text-outline line-through">
                      ₹6,599
                    </span>
                  </div>
                </div>
                <button type="button" onClick={() => addItemToCart({ ...PRODUCTS[0], id: "iso-omega-bundle", name: "ISO-BURST + Omega Elite Bundle", price: 5999, mrp: 6599, meta: "Whey Isolate + Omega Elite Fish Oil" }, 1, "bundle")} className="bg-primary-fixed text-on-primary-fixed font-headline-sm text-[13px] uppercase font-bold px-4 py-2.5 rounded hover:bg-primary-fixed-dim transition-transform active:scale-95 shadow-md flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">
                    add_shopping_cart
                  </span>{" "}
                  ADD STACK
                </button>
              </div>
            </div>
          </section>

          {/* Accordions */}
          <section className="px-margin-mobile pt-6 flex flex-col gap-2">
            <details className="group bg-surface-container rounded-lg p-3 transition-colors open:bg-surface-container-high" open>
              <summary className="flex items-center justify-between cursor-pointer list-none select-none">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary-fixed text-[20px]">
                    science
                  </span>
                  <span className="font-headline-sm text-[15px] uppercase text-on-surface font-bold">
                    1. Clinical Formula & Batch COA Lab Test
                  </span>
                </div>
                <span className="material-symbols-outlined text-outline group-open:rotate-180 transition-transform">
                  expand_more
                </span>
              </summary>
              <div className="pt-3 font-body-sm text-body-sm text-on-surface-variant flex flex-col gap-2.5">
                <p>
                  Engineered using ultra-cold cross-flow microfiltration (CFM) to
                  preserve bioactive immunoglobulins and lactoferrin while filtering
                  out virtually all carbohydrates, lactose, and fat.
                </p>
                <div className="p-2.5 rounded bg-surface-container-lowest flex items-center justify-between">
                  <div>
                    <div className="font-label-caps text-label-caps text-on-surface font-bold">
                      BATCH CERTIFICATE: #APX-2024-W90
                    </div>
                    <div className="font-label-caps text-[10px] text-outline">
                      Eurofins Independent Purity & Heavy Metal Clearance
                    </div>
                  </div>
                  <Link href="/support#lab-tests" className="flex items-center gap-1 bg-surface-container-high px-2 py-1 rounded text-primary-fixed font-label-caps text-[11px] hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-[14px]">download</span>{" "}
                    VIEW COA
                  </Link>
                </div>
              </div>
            </details>

            <details className="group bg-surface-container rounded-lg p-3 transition-colors open:bg-surface-container-high">
              <summary className="flex items-center justify-between cursor-pointer list-none select-none">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary-fixed text-[20px]">
                    timer
                  </span>
                  <span className="font-headline-sm text-[15px] uppercase text-on-surface font-bold">
                    2. Recommended Athletic Timing & Dosage
                  </span>
                </div>
                <span className="material-symbols-outlined text-outline group-open:rotate-180 transition-transform">
                  expand_more
                </span>
              </summary>
              <div className="pt-3 font-body-sm text-body-sm text-on-surface-variant flex flex-col gap-2">
                <div className="flex gap-2.5 items-start">
                  <span className="font-label-caps text-label-caps text-primary-fixed font-bold shrink-0 mt-0.5">
                    POST-WORKOUT:
                  </span>
                  <span>
                    Consume 1 scoop with 250ml ice-cold water within 30 minutes
                    post-session to initiate instantaneous mTOR muscle synthesis.
                  </span>
                </div>
                <div className="flex gap-2.5 items-start">
                  <span className="font-label-caps text-label-caps text-secondary-fixed font-bold shrink-0 mt-0.5">
                    MORNING / FASTED:
                  </span>
                  <span>
                    1 scoop immediately upon waking to cease nocturnal muscle
                    catabolism and spike bloodstream amino pools.
                  </span>
                </div>
              </div>
            </details>

            <details className="group bg-surface-container rounded-lg p-3 transition-colors open:bg-surface-container-high">
              <summary className="flex items-center justify-between cursor-pointer list-none select-none">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary-fixed text-[20px]">
                    security
                  </span>
                  <span className="font-headline-sm text-[15px] uppercase text-on-surface font-bold">
                    3. 100% Athlete Satisfaction Guarantee
                  </span>
                </div>
                <span className="material-symbols-outlined text-outline group-open:rotate-180 transition-transform">
                  expand_more
                </span>
              </summary>
              <div className="pt-3 font-body-sm text-body-sm text-on-surface-variant">
                <p>
                  If you don&apos;t experience superior mixability, unmatched
                  digestive comfort with zero bloating, and authentic taste profile,
                  claim our hassle-free 14-day tub replacement or full store credit
                  guarantee.
                </p>
              </div>
            </details>
          </section>

          {/* Reviews */}
          <section className="px-margin-mobile pt-7" id="reviews">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="font-headline-sm text-headline-sm uppercase text-on-surface tracking-wide">
                  Athlete Intel
                </h2>
                <p className="font-body-sm text-body-sm text-outline">
                  Real field tests from verified competitive athletes
                </p>
              </div>
              <a href="#reviews" className="bg-surface-container-high text-primary-fixed font-label-caps text-[11px] px-2.5 py-1.5 rounded uppercase hover:bg-surface-bright transition-colors font-bold">VERIFIED REVIEWS</a>
            </div>

            <div className="p-3 bg-surface-container-low rounded-lg flex items-center justify-between mb-3">
              <div className="text-center pr-3">
                <div className="font-display-hero-mobile text-[32px] font-extrabold text-primary-fixed leading-none">
                  4.9
                </div>
                <div className="flex text-primary-fixed text-[14px] mt-1 justify-center">
                  ★★★★★
                </div>
                <div className="font-label-caps text-[10px] text-outline mt-0.5">
                  1,420 ATHLETES
                </div>
              </div>
              <div className="flex-1 pl-3 flex flex-col gap-1">
                {[
                  { star: "5★", pct: "92%", color: "bg-primary-fixed" },
                  { star: "4★", pct: "6%", color: "bg-primary-fixed" },
                  { star: "3★", pct: "2%", color: "bg-outline" },
                ].map((r) => (
                  <div key={r.star} className="flex items-center gap-2">
                    <span className="font-label-caps text-[10px] text-on-surface-variant w-4">
                      {r.star}
                    </span>
                    <div className="flex-1 h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                      <div className={`h-full ${r.color}`} style={{ width: r.pct }}></div>
                    </div>
                    <span className="font-label-caps text-[10px] text-outline">{r.pct}</span>
                  </div>
                ))}
              </div>
            </div>

            {[
              {
                initials: "VR",
                color: "bg-primary-fixed/20 text-primary-fixed",
                name: "Vikram R.",
                meta: "IFBB Pro Qualifier • Double Dutch Chocolate",
                when: "2 DAYS AGO",
                quote:
                  "Zero bloat even on 3 scoops per day during peak prep. Mixes completely transparent in 8oz cold water without foam buildup. Best lab-profile isolate in the market right now.",
              },
              {
                initials: "SK",
                color: "bg-secondary/20 text-secondary",
                name: "Simran K.",
                meta: "Powerlifter 57kg • Vanilla Blast",
                when: "1 WEEK AGO",
                quote:
                  "The Vanilla Blast tastes like authentic melted gelato with zero chalkiness. 27g protein with only 118 calories fits my aggressive macro cut effortlessly.",
              },
            ].map((r) => (
              <div key={r.name} className="p-3.5 bg-surface-container rounded-lg mb-2 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-7 h-7 rounded-full font-headline-sm text-[12px] flex items-center justify-center font-bold ${r.color}`}
                    >
                      {r.initials}
                    </div>
                    <div>
                      <div className="font-body-sm text-body-sm font-bold text-on-surface flex items-center gap-1">
                        {r.name}
                        <span className="material-symbols-outlined text-[14px] text-primary-fixed">
                          verified
                        </span>
                      </div>
                      <div className="font-label-caps text-[10px] text-outline">{r.meta}</div>
                    </div>
                  </div>
                  <span className="font-label-caps text-[10px] text-outline">{r.when}</span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
                  &quot;{r.quote}&quot;
                </p>
              </div>
            ))}
          </section>
        </div>

        {/* Sticky checkout bar */}
        <aside className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] lg:max-w-3xl z-40 bg-surface-container-lowest/95 backdrop-blur-xl shadow-[0_-8px_24px_rgba(0,0,0,0.8)] px-margin-mobile pt-3 pb-safe">
          <div className="flex items-center gap-2 mb-2">
            <ProductQuantityControl product={selected.product} variant={selected.variant} label={`ADD TO CART · ₹${active.price.toLocaleString("en-IN")}`} addLabel="ADD TO CART" className="h-12 flex-1 text-sm shadow-[0_0_16px_rgba(190,245,0,0.3)]" />
            <button
              onClick={() => { if (!selectedQty) addItemToCart(selected.product, 1, selected.variant); router.push("/cart"); }} className="h-12 flex-1 bg-primary-fixed text-on-primary-fixed hover:bg-primary-fixed-dim font-headline-sm text-[14px] uppercase font-black rounded-lg flex items-center justify-center gap-1 shadow-[0_0_16px_rgba(190,245,0,0.3)] transition-transform active:scale-[0.98] shrink-0">
              <span className="material-symbols-outlined text-[18px]">bolt</span> BUY NOW
            </button>
          </div>
          <div className="flex items-center justify-center gap-4 text-outline font-label-caps text-[10px] pb-1">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[12px] text-primary-fixed">
                local_shipping
              </span>{" "}
              FREE EXPRESS AIR COURIER
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[12px] text-primary-fixed">
                lock
              </span>{" "}
              256-BIT ENCRYPTED CHECKOUT
            </span>
          </div>
        </aside>
      </main>
    </>
  );
}
