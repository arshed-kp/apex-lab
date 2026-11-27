"use client";

import { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { PRODUCTS, useShop } from "@/components/ShopState";
import { productHref } from "@/lib/products";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export default function WishlistPage() {
  const { wishlist, removeWishlist, addToCart } = useShop();
  const [toast, setToast] = useState("");
  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(""), 1800); };
  const items = PRODUCTS.filter((item) => wishlist.includes(item.id));
  return <>
    <Header title="Wishlist" showBack />
    <main className="min-h-screen bg-surface px-margin-mobile pt-20 pb-32 lg:mx-auto lg:w-full lg:max-w-4xl">
      <div className="mb-5 flex items-end justify-between">
        <div><span className="font-label-caps text-label-caps uppercase tracking-widest text-primary-fixed">SAVED FORMULAS</span><h1 className="font-headline-md text-headline-md uppercase text-primary">{items.length} {items.length === 1 ? "STACK" : "STACKS"}</h1></div>
        {items.length > 0 && <button onClick={() => { items.forEach(item => addToCart(item)); notify("SAVED ITEMS ADDED TO CART"); }} className="rounded-lg bg-primary-fixed px-3 py-2 font-label-caps text-label-caps font-bold uppercase text-on-primary-fixed">ADD ALL</button>}
      </div>
      {items.map(item => <article key={item.id} className="mb-3 flex gap-3 rounded-xl bg-surface-container p-3 shadow-lg">
        <Link href={productHref(item)} aria-label={`View ${item.name}`} className="shrink-0"><img src={item.img} alt={item.name} className="h-28 w-24 rounded-lg bg-surface-container-lowest object-contain p-2" /></Link>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-start justify-between gap-2"><h2 className="font-headline-sm text-[13px] font-bold uppercase text-on-surface"><Link href={productHref(item)} className="hover:text-primary-fixed">{item.name}</Link></h2><button aria-label={`Remove ${item.name} from wishlist`} onClick={() => removeWishlist(item.id)} className="text-outline hover:text-secondary"><span className="material-symbols-outlined">close</span></button></div>
          <p className="mt-1 font-label-caps text-[10px] text-outline">{item.meta}</p>
          <div className="mt-auto flex items-center justify-between pt-2"><span className="font-headline-sm text-[16px] font-bold text-primary-fixed">{inr(item.price)}</span><button onClick={() => { addToCart(item); notify(`${item.name.toUpperCase()} ADDED TO CART`); }} className="rounded bg-surface-container-high px-3 py-1.5 font-label-caps text-[10px] font-bold text-primary-fixed">ADD TO CART</button></div>
        </div>
      </article>)}
      {!items.length && <div className="rounded-xl bg-surface-container p-8 text-center"><span className="material-symbols-outlined text-[40px] text-outline">favorite</span><p className="mt-2 text-on-surface-variant">No saved formulas yet. Save products to find them here.</p><Link href="/categories" className="mt-4 inline-block rounded bg-primary-fixed px-4 py-2 font-label-caps text-label-caps font-bold uppercase text-on-primary-fixed">BROWSE STACKS</Link></div>}
      {toast && <div role="status" className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-primary-fixed/40 bg-surface-bright px-4 py-2.5 font-label-caps text-label-caps text-on-surface shadow-2xl">{toast}</div>}
    </main>
    <BottomNav active="shop" />
  </>;
}
