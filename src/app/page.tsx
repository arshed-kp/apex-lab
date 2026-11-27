"use client";

import { Suspense, use, useState } from "react";
import { io } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { BottomNav } from "@/components/BottomNav";
import { BrandLogo } from "@/components/BrandLogo";
import { Header } from "@/components/Header";
import { ProductQuantityControl } from "@/components/ProductQuantityControl";
import { WishlistButton } from "@/components/WishlistButton";
import { PRODUCTS, type ShopProduct } from "@/components/ShopState";
import { productHref } from "@/lib/products";

const HERO_IMAGE = "/hero-athlete-blend.webp";

const WHATSAPP_NUMBER = "919746993714";
const SUPPORT_EMAIL = "support@apexlabs.in";

const inr = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;
const savingsPercent = (product: ShopProduct) =>
  product.mrp > product.price ? Math.round(((product.mrp - product.price) / product.mrp) * 100) : 0;

function CurrentYear() {
  use(io());
  return <>{new Date().getFullYear()}</>;
}

const CATEGORY_CARDS = [
  {
    id: "protein",
    name: "Protein Powders",
    description: "Whey isolate and daily protein options",
    image: PRODUCTS[0].img,
    icon: "fitness_center",
  },
  {
    id: "oats",
    name: "Oats & Superfoods",
    description: "Whole oats and fuel blends",
    image: PRODUCTS[1].img,
    icon: "grain",
  },
  {
    id: "rtd",
    name: "Ready to Drink & Bars",
    description: "Grab-and-go nutrition",
    image: PRODUCTS[4].img,
    icon: "local_drink",
  },
  {
    id: "vitamins",
    name: "Vitamins & Daily Minerals",
    description: "Everyday micronutrient stacks",
    image: PRODUCTS[2].img,
    icon: "medication",
  },
  {
    id: "digestive",
    name: "Fiber & Digestive Health",
    description: "Fiber and gut-focused formulas",
    image: PRODUCTS[5].img,
    icon: "ecg_heart",
  },
];

const VALUE_PROPS = [
  {
    icon: "inventory_2",
    title: "CURATED RANGE",
    text: "Protein, oats, vitamins, fiber and ready-to-drink options in one place.",
  },
  {
    icon: "description",
    title: "CLEAR PRODUCT DETAILS",
    text: "Compare price, pack size, flavours and ratings from the current catalog.",
  },
  {
    icon: "chat",
    title: "WHATSAPP ORDERING",
    text: "Review your cart and send your order through WhatsApp.",
  },
  {
    icon: "support_agent",
    title: "REAL SUPPORT",
    text: "Questions about a product or order? Contact the APEX LABS team directly.",
  },
];

const FOOTER_QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/product" },
  { label: "Categories", href: "/categories" },
  { label: "About Us", href: "/#about" },
  { label: "Contact", href: "/#contact" },
  { label: "Journal", href: "/journal" },
  { label: "Support", href: "/support" },
];

function ProductCard({ product }: { product: ShopProduct }) {
  const [selectedFlavor, setSelectedFlavor] = useState(product.flavors?.[0] ?? "");
  const hasFlavors = Boolean(product.flavors?.length);
  const variant = selectedFlavor;
  const productForCart = selectedFlavor && hasFlavors
    ? { ...product, meta: `${selectedFlavor} • ${product.meta.split(" • ").slice(1).join(" • ")}` }
    : product;
  const discount = savingsPercent(product);

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/5 bg-surface-container-low shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <div className="relative aspect-square overflow-hidden bg-surface-container-lowest">
        <Link href={productHref(product)} aria-label={`View ${product.name}`} className="absolute inset-0 z-10">
          <Image
            src={product.img}
            alt={product.name}
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
            className="object-contain p-5 transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        <span className="absolute left-3 top-3 z-20 rounded-full bg-surface/85 px-2.5 py-1 font-label-caps text-[9px] font-bold uppercase tracking-widest text-primary-fixed backdrop-blur">
          {product.tag}
        </span>
        <WishlistButton
          productId={product.id}
          productName={product.name}
          size="sm"
          className="absolute right-2 top-2 z-20 rounded-full bg-surface/85 backdrop-blur"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="min-w-0">
          <h3 className="line-clamp-2 font-headline-sm text-[15px] font-bold uppercase leading-snug text-on-surface">
            <Link href={productHref(product)} className="hover:text-primary-fixed">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 truncate font-label-caps text-[10px] uppercase tracking-wide text-on-surface-variant">
            {product.meta}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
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

        <div className="mt-auto flex flex-wrap items-end gap-x-2 gap-y-1">
          <span className="font-headline-sm text-xl font-extrabold text-primary-fixed">{inr(product.price)}</span>
          <span className="text-sm text-on-surface-variant line-through">{inr(product.mrp)}</span>
          {discount > 0 ? (
            <span className="rounded bg-secondary-container/30 px-1.5 py-0.5 font-label-caps text-[9px] font-bold uppercase text-secondary-fixed">
              Save {discount}%
            </span>
          ) : null}
        </div>

        {hasFlavors ? (
          <div>
            <span className="font-label-caps text-[9px] font-bold uppercase tracking-widest text-on-surface-variant">
              Choose flavour
            </span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {product.flavors?.map((flavor) => (
                <button
                  key={flavor}
                  type="button"
                  aria-pressed={selectedFlavor === flavor}
                  onClick={() => setSelectedFlavor(flavor)}
                  className={`rounded-full border px-2.5 py-1 font-label-caps text-[9px] font-bold uppercase tracking-wide transition-colors ${
                    selectedFlavor === flavor
                      ? "border-primary-fixed bg-primary-fixed/15 text-primary-fixed"
                      : "border-outline-variant/40 bg-surface-container-lowest text-on-surface-variant hover:border-primary-fixed/50 hover:text-on-surface"
                  }`}
                >
                  {flavor}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <ProductQuantityControl
          product={productForCart}
          variant={variant}
          addLabel={`Add ${product.name}${selectedFlavor ? ` ${selectedFlavor}` : ""} to cart`}
          label="ADD"
          addClassName="h-11 w-full bg-primary-fixed text-on-primary-fixed hover:bg-primary-fixed-dim"
        />
      </div>
    </article>
  );
}

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="min-w-0 bg-surface pb-28 text-on-surface lg:pb-0">
        <section aria-labelledby="hero-heading" className="hero-shell relative isolate min-h-[100svh] overflow-hidden pt-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_72%_38%,rgba(190,245,0,0.08),transparent_46%)]" />
          <div aria-hidden="true" className="hero-glow hero-glow-float pointer-events-none absolute right-[1%] top-[10%] -z-10 h-[32rem] w-[32rem] rounded-full opacity-70 lg:right-[5%] lg:top-[6%] lg:h-[46rem] lg:w-[46rem]" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-[22%] top-[14%] -z-10 h-px w-[78vw] -rotate-[22deg] bg-gradient-to-r from-transparent via-primary-fixed/20 to-transparent" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-[12%] bottom-[18%] -z-10 h-px w-[56vw] -rotate-[22deg] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl grid-cols-1 items-center gap-6 px-margin-mobile pb-24 pt-8 sm:gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-8 lg:pb-14 lg:pt-10">
            <div className="relative z-20 max-w-2xl">
              <div className="hero-fade-up flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-primary-fixed/70" />
                <span className="font-label-caps text-[10px] font-bold uppercase tracking-[0.26em] text-primary-fixed sm:text-[11px]">
                  APEX LABS <span className="mx-1 text-on-surface-variant/60">/</span> PERFORMANCE NUTRITION
                </span>
              </div>

              <h1
                id="hero-heading"
                className="hero-fade-up mt-5 font-display-hero-mobile text-[clamp(3.25rem,13vw,4.75rem)] font-black uppercase leading-[0.86] tracking-[-0.055em] text-on-surface sm:font-display-hero sm:text-[clamp(4.5rem,9vw,6.75rem)] lg:text-[clamp(4.75rem,6.2vw,6.75rem)]"
              >
                <span className="block">PUSH YOUR</span>
                <span className="block text-primary-fixed">LIMITS.</span>
              </h1>

              <p className="hero-fade-in mt-5 max-w-lg font-body-md text-body-md leading-relaxed text-on-surface-variant/85">
                Premium sports nutrition. Fuel your ambition. Perform beyond expectations.
              </p>

              <div className="hero-fade-in-delayed mt-7 flex flex-wrap items-center gap-3 sm:mt-9">
                <Link
                  href="/product"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary-fixed px-6 py-3 font-headline-sm text-[12px] font-black uppercase tracking-[0.12em] text-on-primary-fixed shadow-[0_0_30px_rgba(190,245,0,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-fixed-dim hover:shadow-[0_0_40px_rgba(190,245,0,0.32)] sm:px-7"
                >
                  SHOP NOW
                  <span aria-hidden="true" className="material-symbols-outlined text-base leading-none transition-transform duration-300 group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>

            <div className="relative z-10 h-[34svh] min-h-[240px] w-full max-w-[560px] justify-self-center sm:h-[40svh] sm:max-w-none lg:h-[min(68svh,720px)] lg:min-h-[560px] lg:justify-self-end">
              <div className="hero-athlete-frame hero-reveal absolute inset-0">
                <Image
                  src={HERO_IMAGE}
                  alt="Athlete training with APEX LABS performance nutrition"
                  fill
                  unoptimized
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 1023px) 100vw, 55vw"
                  className="hero-athlete-image"
                />
              </div>
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#050607] via-[#050607]/45 to-transparent lg:hidden" />

              <div className="hero-fade-in-delayed absolute bottom-2 right-0 z-20 max-w-[210px] rounded-xl border border-white/10 bg-[#0b0d10]/75 px-3 py-2.5 backdrop-blur-xl sm:bottom-8 sm:max-w-none sm:px-4 sm:py-3 lg:bottom-12 lg:right-4">
                <span className="block font-label-caps text-[8px] font-bold uppercase tracking-[0.2em] text-primary-fixed sm:text-[9px]">
                  BUILT FOR PERFORMANCE
                </span>
                <span className="mt-1 block font-headline-sm text-[11px] font-bold uppercase tracking-wide text-on-surface sm:text-[13px]">
                  FUEL. TRAIN. REPEAT.
                </span>
              </div>
            </div>
          </div>

          <div aria-hidden="true" className="absolute bottom-20 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 lg:bottom-8 lg:left-auto lg:right-8 lg:translate-x-0">
            <span className="hero-scroll-track">
              <span className="hero-scroll-dot" />
            </span>
          </div>
        </section>

        <section aria-labelledby="categories-heading" className="mx-auto max-w-7xl px-margin-mobile py-14 sm:py-16 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="font-label-caps text-[10px] font-bold uppercase tracking-[0.2em] text-primary-fixed">
                Shop by category
              </span>
              <h2 id="categories-heading" className="mt-2 font-headline-lg-mobile text-3xl font-black uppercase tracking-tight sm:text-4xl">
                FIND YOUR FUEL
              </h2>
              <p className="mt-2 max-w-xl font-body-sm text-body-sm text-on-surface-variant">
                Browse the product groups already available in the APEX LABS catalog.
              </p>
            </div>
            <Link
              href="/categories"
              className="inline-flex items-center gap-1 font-label-caps text-[11px] font-bold uppercase tracking-widest text-primary-fixed hover:underline"
            >
              All categories
              <span aria-hidden="true" className="material-symbols-outlined text-base leading-none">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {CATEGORY_CARDS.map((category) => (
              <Link
                key={category.id}
                href={`/categories?category=${category.id}`}
                className="group relative flex min-h-44 flex-col justify-end overflow-hidden rounded-2xl border border-white/5 bg-surface-container-low p-4 shadow-md transition-transform duration-300 hover:-translate-y-1 hover:border-primary-fixed/30"
              >
                <div className="absolute inset-0">
                  <Image
                    src={category.image}
                    alt=""
                    fill
                    sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 20vw"
                    className="object-contain p-4 opacity-80 transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-surface-container-low/50 to-transparent" />
                </div>
                <span aria-hidden="true" className="material-symbols-outlined relative mb-2 text-2xl leading-none text-primary-fixed">
                  {category.icon}
                </span>
                <span className="relative font-headline-sm text-[13px] font-bold uppercase leading-tight text-on-surface">
                  {category.name}
                </span>
                <span className="relative mt-1 line-clamp-2 font-label-caps text-[9px] uppercase tracking-wide text-on-surface-variant">
                  {category.description}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section aria-labelledby="products-heading" className="border-y border-white/5 bg-surface-container-low/40">
          <div className="mx-auto max-w-7xl px-margin-mobile py-14 sm:py-16 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="min-w-0">
                <span className="font-label-caps text-[10px] font-bold uppercase tracking-[0.2em] text-primary-fixed">
                  Featured products
                </span>
                <h2 id="products-heading" className="mt-2 font-headline-lg-mobile text-3xl font-black uppercase tracking-tight sm:text-4xl">
                  FROM OUR CATALOG
                </h2>
                <p className="mt-2 max-w-xl font-body-sm text-body-sm text-on-surface-variant">
                  Explore products from our current range with live cart quantities and real flavor options.
                </p>
              </div>
              <Link
                href="/product"
                className="inline-flex items-center gap-1 font-label-caps text-[11px] font-bold uppercase tracking-widest text-primary-fixed hover:underline"
              >
                View all products
                <span aria-hidden="true" className="material-symbols-outlined text-base leading-none">
                  arrow_forward
                </span>
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PRODUCTS.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        <section id="about" aria-labelledby="about-heading" className="mx-auto max-w-7xl px-margin-mobile py-14 sm:py-16 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-label-caps text-[10px] font-bold uppercase tracking-[0.2em] text-primary-fixed">
              About Apex Labs
            </span>
            <h2 id="about-heading" className="mt-2 font-headline-lg-mobile text-3xl font-black uppercase tracking-tight sm:text-4xl">
              BUILT AROUND YOUR TRAINING
            </h2>
            <p className="mt-3 font-body-md text-body-md leading-relaxed text-on-surface-variant">
              APEX LABS brings sports nutrition products together in one straightforward store, so you can compare real
              product details and choose what fits your routine.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {VALUE_PROPS.map((prop) => (
              <div key={prop.title} className="rounded-2xl border border-white/5 bg-surface-container p-5">
                <span aria-hidden="true" className="material-symbols-outlined text-2xl leading-none text-primary-fixed">
                  {prop.icon}
                </span>
                <h3 className="mt-4 font-headline-sm text-sm font-bold uppercase tracking-wide text-on-surface">
                  {prop.title}
                </h3>
                <p className="mt-2 font-body-sm text-body-sm leading-relaxed text-on-surface-variant">{prop.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="promo-heading" className="relative overflow-hidden bg-primary-fixed">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-black/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
          <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-margin-mobile py-12 sm:flex-row sm:items-center lg:px-8">
            <div className="min-w-0">
              <h2 id="promo-heading" className="font-display-hero-mobile max-w-2xl text-3xl font-black uppercase leading-tight tracking-tight text-on-primary-fixed sm:text-4xl">
                YOUR FITNESS JOURNEY <span className="block">STARTS HERE.</span>
              </h2>
              <p className="mt-3 font-body-md text-body-md text-on-primary-fixed/85">
                Discover nutrition products that fit your goals.
              </p>
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-heading" className="mx-auto max-w-7xl px-margin-mobile py-14 sm:py-16 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-white/5 bg-surface-container p-6 sm:p-10">
            <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-primary-fixed/10 blur-3xl" />
            <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div className="min-w-0">
                <span className="font-label-caps text-[10px] font-bold uppercase tracking-[0.2em] text-primary-fixed">
                  Contact
                </span>
                <h2 id="contact-heading" className="mt-2 font-headline-lg-mobile text-3xl font-black uppercase tracking-tight sm:text-4xl">
                  NEED HELP CHOOSING?
                </h2>
                <p className="mt-3 max-w-2xl font-body-md text-body-md leading-relaxed text-on-surface-variant">
                  Questions about a product or an existing order? Reach the APEX LABS support team directly.
                </p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-body-sm text-body-sm">
                  <a href={`mailto:${SUPPORT_EMAIL}`} className="inline-flex items-center gap-2 text-on-surface hover:text-primary-fixed">
                    <span aria-hidden="true" className="material-symbols-outlined text-base leading-none text-primary-fixed">
                      mail
                    </span>
                    {SUPPORT_EMAIL}
                  </a>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-on-surface hover:text-primary-fixed"
                  >
                    <span aria-hidden="true" className="material-symbols-outlined text-base leading-none text-primary-fixed">
                      chat
                    </span>
                    WhatsApp support
                  </a>
                </div>
              </div>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary-fixed px-6 py-3.5 font-headline-sm text-sm font-black uppercase tracking-wide text-on-primary-fixed transition-transform hover:-translate-y-0.5"
              >
                Chat with us
                <span aria-hidden="true" className="material-symbols-outlined text-base leading-none">
                  open_in_new
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 bg-surface-container-low">
        <div className="mx-auto max-w-7xl px-margin-mobile py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="min-w-0">
              <BrandLogo context="Footer" />
              <p className="mt-4 max-w-xs font-body-sm text-body-sm leading-relaxed text-on-surface-variant">
                Premium sports nutrition and supplements to support your fitness journey.
              </p>
            </div>

            <nav aria-label="Footer quick links">
              <h3 className="font-label-caps text-[10px] font-bold uppercase tracking-widest text-primary-fixed">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5 font-body-sm text-body-sm text-on-surface-variant">
                {FOOTER_QUICK_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="transition-colors hover:text-primary-fixed">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Footer categories">
              <h3 className="font-label-caps text-[10px] font-bold uppercase tracking-widest text-primary-fixed">
                Categories
              </h3>
              <ul className="mt-4 space-y-2.5 font-body-sm text-body-sm text-on-surface-variant">
                {CATEGORY_CARDS.map((category) => (
                  <li key={category.id}>
                    <Link href={`/categories?category=${category.id}`} className="transition-colors hover:text-primary-fixed">
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h3 className="font-label-caps text-[10px] font-bold uppercase tracking-widest text-primary-fixed">
                Contact
              </h3>
              <ul className="mt-4 space-y-2.5 font-body-sm text-body-sm text-on-surface-variant">
                <li>
                  <a href={`mailto:${SUPPORT_EMAIL}`} className="break-all transition-colors hover:text-primary-fixed">
                    {SUPPORT_EMAIL}
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-primary-fixed"
                  >
                    WhatsApp: +91 {WHATSAPP_NUMBER.slice(2)}
                  </a>
                </li>
                <li>
                  <Link href="/support#faq" className="transition-colors hover:text-primary-fixed">
                    Frequently asked questions
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-4 border-t border-white/5 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-label-caps text-[10px] uppercase tracking-wide text-on-surface-variant">
              ©{" "}
              <Suspense fallback="2026">
                <CurrentYear />
              </Suspense>{" "}
              APEX LABS. All rights reserved.
            </p>
            <nav aria-label="Footer legal links" className="flex flex-wrap gap-x-5 gap-y-2 font-label-caps text-[10px] uppercase tracking-wide text-on-surface-variant">
              <Link href="/support#privacy" className="transition-colors hover:text-primary-fixed">
                Privacy Policy
              </Link>
              <Link href="/support#terms" className="transition-colors hover:text-primary-fixed">
                Terms and Conditions
              </Link>
              <Link href="/support#returns" className="transition-colors hover:text-primary-fixed">
                Return/Refund Policy
              </Link>
            </nav>
          </div>
        </div>
      </footer>

      <BottomNav active="home" />
    </>
  );
}
