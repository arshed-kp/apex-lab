"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BottomNav } from "@/components/BottomNav";
import { Header } from "@/components/Header";
import { WishlistButton } from "@/components/WishlistButton";
import { useShop } from "@/components/ShopState";
import { productHref, type ShopProduct } from "@/lib/products";

const inr = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

type ProductDetailProps = {
  product: ShopProduct;
  related: ShopProduct[];
};

export function ProductDetail({ product, related }: ProductDetailProps) {
  const router = useRouter();
  const { cart, addToCart, setQuantity } = useShop();
  const images = product.images?.length ? product.images : [product.img];
  const [activeImage, setActiveImage] = useState(images[0]);
  const [flavor, setFlavor] = useState(product.flavors?.[0] ?? "");
  const [sizeId, setSizeId] = useState(product.sizes?.[0]?.id ?? "");
  const [qty, setQty] = useState(1);
  const [toast, setToast] = useState("");

  const selectedSize = product.sizes?.find((option) => option.id === sizeId);
  const price = selectedSize?.price ?? product.price;
  const mrp = selectedSize?.mrp ?? product.mrp;
  const discount = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
  const variant = [selectedSize?.id, flavor].filter(Boolean).join(":");
  const cartKey = `${product.id}${variant ? `:${variant}` : ""}`;
  const cartMeta = [flavor || null, selectedSize?.label ?? null].filter(Boolean).join(" • ") || product.meta;

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  };

  const handlePurchase = (navigate: boolean) => {
    const nextQty = Math.min(99, Math.max(1, Math.floor(qty)));
    const alreadyInCart = cart.some((line) => line.id === cartKey);
    const snapshot: ShopProduct = {
      ...product,
      price,
      mrp,
      meta: cartMeta,
    };
    if (alreadyInCart) setQuantity(cartKey, nextQty);
    else addToCart(snapshot, nextQty, variant);
    notify(alreadyInCart ? "CART UPDATED" : "ADDED TO CART");
    if (navigate) router.push("/cart");
  };

  const changeQty = (delta: number) => setQty((current) => Math.min(99, Math.max(1, current + delta)));

  return (
    <>
      <Header title={product.name} showBack />
      <main className="min-h-screen bg-surface pb-52 pt-16 text-on-surface lg:pb-24">
        <div className="mx-auto max-w-7xl px-margin-mobile">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 py-4 font-label-caps text-[10px] uppercase tracking-widest text-on-surface-variant">
            <Link href="/" className="hover:text-primary-fixed">Home</Link>
            <span aria-hidden="true" className="text-outline">/</span>
            <Link href="/product" className="hover:text-primary-fixed">Shop</Link>
            <span aria-hidden="true" className="text-outline">/</span>
            <span className="max-w-[180px] truncate font-bold text-primary-fixed">{product.name}</span>
          </nav>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
            <section aria-label={`${product.name} images`} className="min-w-0 self-start lg:sticky lg:top-24">
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/5 bg-surface-container-lowest shadow-2xl sm:aspect-[4/5]">
                <div key={activeImage} className="pdp-image-enter absolute inset-0">
                  <Image
                    src={activeImage}
                    alt={`${product.name} product image`}
                    fill
                    priority
                    sizes="(max-width: 1023px) 100vw, 50vw"
                    className="object-contain p-4 sm:p-8"
                  />
                </div>
                <span className="absolute left-3 top-3 rounded-full bg-surface/85 px-2.5 py-1 font-label-caps text-[10px] font-bold uppercase tracking-widest text-primary-fixed backdrop-blur">
                  {product.tag}
                </span>
              </div>
              {images.length > 1 ? (
                <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
                  {images.map((image, index) => (
                    <button
                      key={image}
                      type="button"
                      aria-label={`View image ${index + 1} of ${images.length}`}
                      aria-pressed={activeImage === image}
                      onClick={() => setActiveImage(image)}
                      className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border bg-surface-container-lowest p-1 transition-colors sm:h-20 sm:w-20 ${
                        activeImage === image ? "border-primary-fixed" : "border-white/10 hover:border-primary-fixed/50"
                      }`}
                    >
                      <Image src={image} alt="" fill sizes="80px" className="object-contain" />
                    </button>
                  ))}
                </div>
              ) : null}
            </section>

            <section aria-labelledby="product-title" className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-primary-fixed/15 px-2 py-1 font-label-caps text-[10px] font-bold uppercase tracking-widest text-primary-fixed">
                  {product.tag}
                </span>
                {product.rating ? (
                  <span className="inline-flex items-center gap-1 rounded bg-surface-container px-2 py-1 text-xs font-bold text-on-surface">
                    <span aria-hidden="true" className="material-symbols-outlined text-[14px] leading-none text-primary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    {product.rating}
                    <span className="font-label-caps text-[9px] font-normal uppercase tracking-widest text-on-surface-variant">Catalog rating</span>
                  </span>
                ) : null}
              </div>

              <h1 id="product-title" className="mt-3 font-headline-lg-mobile text-3xl font-black uppercase leading-tight tracking-tight text-on-surface sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-1 font-label-caps text-[11px] uppercase tracking-widest text-on-surface-variant">{product.meta}</p>

              <div className="mt-5 flex flex-wrap items-end gap-x-3 gap-y-1">
                <span className="font-headline-lg text-3xl font-extrabold text-primary-fixed sm:text-4xl">{inr(price)}</span>
                <span className="pb-1 text-base text-on-surface-variant line-through">{inr(mrp)}</span>
                {discount > 0 ? (
                  <span className="mb-1 rounded bg-secondary-container/30 px-2 py-1 font-label-caps text-[10px] font-bold uppercase tracking-widest text-secondary-fixed">
                    Save {discount}%
                  </span>
                ) : null}
              </div>
              <p className="font-label-caps text-[10px] uppercase tracking-wider text-on-surface-variant">Inclusive of all taxes • Checkout via WhatsApp</p>

              {product.description ? (
                <p className="mt-5 font-body-sm text-body-sm leading-relaxed text-on-surface-variant">{product.description}</p>
              ) : null}

              {product.highlights?.length ? (
                <ul aria-label="Key benefits" className="mt-5 flex flex-wrap gap-2">
                  {product.highlights.map((item) => (
                    <li key={item} className="rounded-full border border-outline-variant/40 bg-surface-container-low px-2.5 py-1 font-label-caps text-[10px] font-bold uppercase tracking-wide text-on-surface">
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <WishlistButton productId={product.id} productName={product.name} />
                <span className="font-label-caps text-[10px] uppercase tracking-widest text-on-surface-variant">Save this formula</span>
              </div>

              {product.flavors?.length ? (
                <fieldset className="mt-6">
                  <legend className="font-label-caps text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Select flavour</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.flavors.map((option) => (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={flavor === option}
                        onClick={() => setFlavor(option)}
                        className={`min-h-11 rounded-lg border px-3 py-2 font-label-caps text-[10px] font-bold uppercase tracking-wide transition-colors ${
                          flavor === option
                            ? "border-primary-fixed bg-primary-fixed/15 text-primary-fixed"
                            : "border-outline-variant/40 bg-surface-container-lowest text-on-surface-variant hover:border-primary-fixed/50 hover:text-on-surface"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </fieldset>
              ) : null}

              {product.sizes?.length ? (
                <fieldset className="mt-6">
                  <legend className="font-label-caps text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Select pack size</legend>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {product.sizes.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={sizeId === option.id}
                        onClick={() => setSizeId(option.id)}
                        className={`flex min-h-14 items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left transition-colors ${
                          sizeId === option.id ? "border-primary-fixed bg-surface-container text-on-surface" : "border-white/10 bg-surface-container-lowest text-on-surface-variant hover:border-primary-fixed/40"
                        }`}
                      >
                        <span className="font-label-caps text-[10px] font-bold uppercase tracking-wide">{option.label}</span>
                        <span className="shrink-0 font-headline-sm text-sm font-bold text-primary-fixed">{inr(option.price)}</span>
                      </button>
                    ))}
                  </div>
                </fieldset>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span id="quantity-label" className="font-label-caps text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Quantity</span>
                <div role="group" aria-labelledby="quantity-label" className="flex items-center gap-1 rounded-lg bg-surface-container-low p-1">
                  <button
                    type="button"
                    aria-label={`Decrease quantity of ${product.name}`}
                    onClick={() => changeQty(-1)}
                    className="flex h-11 w-11 items-center justify-center rounded bg-surface-container-high text-xl font-bold text-on-surface hover:text-primary-fixed disabled:opacity-40"
                    disabled={qty <= 1}
                  >
                    <span aria-hidden="true">−</span>
                  </button>
                  <output aria-live="polite" className="w-10 text-center font-label-metric text-[16px] font-bold text-on-surface">{qty}</output>
                  <button
                    type="button"
                    aria-label={`Increase quantity of ${product.name}`}
                    onClick={() => changeQty(1)}
                    className="flex h-11 w-11 items-center justify-center rounded bg-surface-container-high text-xl font-bold text-on-surface hover:text-primary-fixed disabled:opacity-40"
                    disabled={qty >= 99}
                  >
                    <span aria-hidden="true">+</span>
                  </button>
                </div>
              </div>

              <div className="mt-6 hidden flex-col gap-3 lg:flex">
                <button
                  type="button"
                  onClick={() => handlePurchase(false)}
                  className="min-h-14 w-full rounded-lg bg-primary-fixed px-4 font-label-caps text-label-caps font-black uppercase tracking-widest text-on-primary-fixed shadow-[0_0_20px_rgba(190,245,0,0.25)] transition-colors hover:bg-primary-fixed-dim"
                >
                  Add to cart • {inr(price * qty)}
                </button>
                <button
                  type="button"
                  onClick={() => handlePurchase(true)}
                  className="min-h-14 w-full rounded-lg border border-primary-fixed/50 bg-surface-container-low px-4 font-label-caps text-label-caps font-black uppercase tracking-widest text-primary-fixed transition-colors hover:bg-surface-container"
                >
                  Buy now
                </button>
                <p className="text-center font-label-caps text-[10px] uppercase tracking-widest text-on-surface-variant">
                  Your selection is saved in your bag until you check out via WhatsApp
                </p>
              </div>

              <div className="mt-8 space-y-2">
                {[
                  {
                    title: "Product overview",
                    body: product.description ? (
                      <>
                        <p>{product.description}</p>
                        <p className="mt-2">Catalog format: {cartMeta}. Category: {product.tag}. Rating: {product.rating} / 5.</p>
                      </>
                    ) : null,
                  },
                  {
                    title: "Key benefits",
                    body: product.highlights?.length ? <ul className="list-inside list-disc space-y-1">{product.highlights.map((item) => <li key={item}>{item}</li>)}</ul> : null,
                  },
                  {
                    title: "How to use",
                    body: product.usage?.length ? (
                      <div className="space-y-2">
                        {product.usage.map((item) => (
                          <p key={item.title}><span className="font-bold text-primary-fixed">{item.title}:</span> {item.text}</p>
                        ))}
                      </div>
                    ) : null,
                  },
                  {
                    title: "Specifications",
                    body: product.specs?.length ? (
                      <dl className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {product.specs.map((spec) => (
                          <div key={spec.label} className="rounded-lg bg-surface-container-low p-3 text-center">
                            <dt className={`font-headline-sm text-base font-black ${spec.color}`}>{spec.value}</dt>
                            <dd className="mt-1 font-label-caps text-[9px] uppercase tracking-widest text-on-surface-variant">{spec.label}</dd>
                          </div>
                        ))}
                      </dl>
                    ) : null,
                  },
                ]
                  .filter((section) => section.body !== null)
                  .map((section) => (
                    <details key={section.title} className="group rounded-xl border border-white/5 bg-surface-container-low px-4 py-3">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-label-caps text-[11px] font-bold uppercase tracking-widest text-on-surface">
                        {section.title}
                        <span aria-hidden="true" className="material-symbols-outlined text-outline transition-transform group-open:rotate-180">expand_more</span>
                      </summary>
                      <div className="pt-3 font-body-sm text-body-sm leading-relaxed text-on-surface-variant">{section.body}</div>
                    </details>
                  ))}
              </div>
            </section>
          </div>

          {related.length ? (
            <section aria-labelledby="related-heading" className="mt-12 border-t border-white/5 pt-8">
              <span className="font-label-caps text-[10px] font-bold uppercase tracking-[0.2em] text-primary-fixed">More from the range</span>
              <h2 id="related-heading" className="mt-2 font-headline-lg-mobile text-2xl font-black uppercase tracking-tight text-on-surface sm:text-3xl">
                You may also like
              </h2>
              <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {related.map((item) => (
                  <Link key={item.id} href={productHref(item)} className="group min-w-0 rounded-xl border border-white/5 bg-surface-container-low p-2 transition-transform hover:-translate-y-1 hover:shadow-xl">
                    <article className="min-w-0">
                      <div className="relative aspect-square overflow-hidden rounded-lg bg-surface-container-lowest">
                        <Image src={item.img} alt={item.name} fill sizes="(max-width: 639px) 50vw, 25vw" className="object-contain p-2 transition-transform duration-500 group-hover:scale-105" />
                      </div>
                      <h3 className="mt-2 line-clamp-2 font-headline-sm text-[12px] font-bold uppercase leading-snug text-on-surface">{item.name}</h3>
                      <p className="mt-1 font-label-caps text-[9px] uppercase tracking-widest text-on-surface-variant">{item.meta}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span className="font-headline-sm text-sm font-bold text-primary-fixed">{inr(item.price)}</span>
                        {item.rating ? <span className="font-label-caps text-[9px] uppercase tracking-widest text-on-surface-variant">★ {item.rating}</span> : null}
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <div className="fixed inset-x-0 bottom-16 z-40 border-t border-white/10 bg-surface/95 px-4 pb-3 pt-3 backdrop-blur-xl lg:hidden">
          <div className="mx-auto flex max-w-7xl gap-3">
            <button
              type="button"
              onClick={() => handlePurchase(false)}
              className="min-h-12 flex-1 rounded-lg bg-primary-fixed px-3 font-label-caps text-[11px] font-black uppercase tracking-widest text-on-primary-fixed"
            >
              Add to cart
            </button>
            <button
              type="button"
              onClick={() => handlePurchase(true)}
              className="min-h-12 flex-1 rounded-lg border border-primary-fixed/50 bg-surface-container-low px-3 font-label-caps text-[11px] font-black uppercase tracking-widest text-primary-fixed"
            >
              Buy now
            </button>
          </div>
        </div>

        {toast ? (
          <div role="status" className="fixed bottom-36 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-primary-fixed/40 bg-surface-bright px-4 py-2.5 font-label-caps text-label-caps text-on-surface shadow-2xl lg:bottom-8">
            {toast}
          </div>
        ) : null}
      </main>
      <BottomNav active="shop" />
    </>
  );
}
