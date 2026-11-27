import Link from "next/link";
import { Header } from "@/components/Header";

export default function ProductNotFound() {
  return (
    <>
      <Header title="Product not found" showBack />
      <main className="flex min-h-screen flex-col items-center justify-center bg-surface px-margin-mobile pb-24 pt-24 text-center text-on-surface">
        <span aria-hidden="true" className="material-symbols-outlined text-5xl text-primary-fixed">search_off</span>
        <h1 className="mt-4 font-headline-lg-mobile text-2xl font-black uppercase tracking-tight">Product not found</h1>
        <p className="mt-2 max-w-md font-body-sm text-body-sm text-on-surface-variant">
          This product is not in the current catalog. Browse the shop to see all available formulas.
        </p>
        <Link
          href="/product"
          className="mt-6 min-h-11 rounded-lg bg-primary-fixed px-5 font-label-caps text-label-caps font-bold uppercase tracking-widest text-on-primary-fixed"
        >
          Browse products
        </Link>
      </main>
    </>
  );
}
