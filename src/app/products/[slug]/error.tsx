"use client";

import Link from "next/link";
import { Header } from "@/components/Header";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <>
      <Header title="Product details" showBack />
      <main className="flex min-h-screen flex-col items-center justify-center bg-surface px-margin-mobile pb-24 pt-24 text-center text-on-surface">
        <span aria-hidden="true" className="material-symbols-outlined text-5xl text-primary-fixed">error_outline</span>
        <h1 className="mt-4 font-headline-lg-mobile text-2xl font-black uppercase tracking-tight">Unable to load product</h1>
        <p className="mt-2 max-w-md font-body-sm text-body-sm text-on-surface-variant">
          Something went wrong while loading this product. Try again or return to the shop.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="min-h-11 rounded-lg bg-primary-fixed px-5 font-label-caps text-label-caps font-bold uppercase tracking-widest text-on-primary-fixed"
          >
            Try again
          </button>
          <Link
            href="/product"
            className="min-h-11 rounded-lg border border-primary-fixed/50 px-5 font-label-caps text-label-caps font-bold uppercase tracking-widest text-primary-fixed"
          >
            Back to shop
          </Link>
        </div>
      </main>
    </>
  );
}
