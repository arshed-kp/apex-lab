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

const HERO_IMAGE = "/hero-performance.webp";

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
        <Image
          src={product.img}
          alt={product.name}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="object-contain p-5 transition-transform duration-500 group-hover:scale-105"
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
          <h3 className="line-clamp-2 font-headline-sm text-[15px] font-bold uppercase leading-snug text-on-surface">
            {product.name}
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
      <main className="min-w-0 bg-surface pb-28 pt-16 text-on-surface lg:pb-0">
        <section aria-labelledby="hero-heading" className="relative overflow-hidden border-b border-white/5 bg-surface-container-low">
          <div className="absolute inset-0">
            <Image
              src={HERO_IMAGE}
              alt="Fuel Your Performance hero visual"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/80 to-surface/30 sm:bg-gradient-to-r sm:from-surface sm:via-surface/80 sm:to-surface/20" />
          </div>
          <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-primary-fixed/10 blur-3xl" />
          <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-secondary/10 blur-3xl" />

          <div className="relative mx-auto flex min-h-[560px] max-w-7xl flex-col justify-center px-margin-mobile py-20 sm:min-h-[620px] lg:min-h-[680px]">
            <div className="relative z-10 max-w-2xl">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary-fixed/30 bg-primary-fixed/10 px-3 py-1.5 font-label-caps text-[10px] font-bold uppercase tracking-[0.2em] text-primary-fixed">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary-fixed" />
                Apex Labs Sports Nutrition
              </span>
              <h1
                id="hero-heading"
                className="mt-6 font-display-hero-mobile text-[42px] font-black uppercase leading-[0.95] tracking-tight text-on-surface sm:text-6xl lg:text-7xl"
              >
                FUEL YOUR <span className="block text-primary-fixed">PERFORMANCE.</span>
              </h1>
              <p className="mt-5 max-w-xl font-body-md text-body-md leading-relaxed text-on-surface-variant">
                Premium sports nutrition and supplements to support your fitness journey.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/product"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary-fixed px-7 py-3.5 font-headline-sm text-sm font-black uppercase tracking-wide text-on-primary-fixed shadow-[0_0_24px_rgba(190,245,0,0.22)] transition-all hover:-translate-y-0.5 hover:bg-primary-fixed-dim"
                >
                  SHOP NOW
                  <span aria-hidden="true" className="material-symbols-outlined text-base leading-none">
                    arrow_forward
                  </span>
                </Link>
                <Link
                  href="/categories"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-outline-variant/40 bg-surface-container px-7 py-3.5 font-headline-sm text-sm font-black uppercase tracking-wide text-on-surface transition-all hover:border-primary-fixed/50 hover:text-primary-fixed"
                >
                  EXPLORE PRODUCTS
                </Link>
              </div>
              <p className="mt-8 font-label-caps text-[10px] uppercase tracking-[0.18em] text-on-surface-variant">
                Protein · Oats · Vitamins · Fiber · Ready to Drink
              </p>
            </div>

            <div className="absolute bottom-6 right-5 z-10 hidden items-center gap-3 sm:flex">
              <div className="rounded-xl border border-white/10 bg-surface/75 px-4 py-3 backdrop-blur-md">
                <span className="block font-label-caps text-[9px] uppercase tracking-widest text-primary-fixed">
                  Built for training days
                </span>
                <span className="mt-1 block font-headline-sm text-sm font-bold uppercase text-on-surface">
                  Fuel. Recover. Repeat.
                </span>
              </div>
              <span aria-hidden="true" className="material-symbols-outlined text-3xl text-primary-fixed">
                arrow_upward
              </span>
            </div>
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
            <Link
              href="/product"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-on-primary-fixed px-6 py-3.5 font-headline-sm text-sm font-black uppercase tracking-wide text-primary-fixed transition-transform hover:-translate-y-0.5"
            >
              EXPLORE ALL PRODUCTS
              <span aria-hidden="true" className="material-symbols-outlined text-base leading-none">
                arrow_forward
              </span>
            </Link>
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
