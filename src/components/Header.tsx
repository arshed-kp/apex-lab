"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BrandLogo } from "@/components/BrandLogo";
import { useShop } from "@/components/ShopState";

type HeaderProps = {
  title?: string;
  showBack?: boolean;
};

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/product" },
  { label: "Categories", href: "/categories" },
  { label: "Journal", href: "/journal" },
  { label: "Support", href: "/support" },
];

export function Header({ title = "APEX LABS", showBack = false }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { cart, wishlist } = useShop();
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const isActive = (href: string) => {
    const clean = href.split("#")[0];
    if (clean === "/") return pathname === "/";
    return pathname === clean || pathname.startsWith(`${clean}/`);
  };

  const navClass = (href: string) =>
    `relative flex h-9 items-center whitespace-nowrap px-2.5 text-[11px] font-black uppercase tracking-wide transition-colors duration-200 lg:text-xs ${
      isActive(href)
        ? "text-primary-fixed after:absolute after:inset-x-2 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-primary-fixed"
        : "text-on-surface-variant hover:text-primary-fixed"
    }`;

  const iconClass =
    "flex h-9 w-9 items-center justify-center rounded-lg text-on-surface-variant transition-colors duration-200 hover:bg-surface-container hover:text-primary-fixed focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-fixed";

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-white/5 bg-surface/95 pt-safe backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2">
            {showBack ? (
              <button
                type="button"
                aria-label="Go back"
                onClick={() => router.back()}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-on-surface-variant transition-colors hover:bg-surface-container hover:text-primary-fixed"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-xl leading-none">
                  arrow_back
                </span>
              </button>
            ) : null}
            <BrandLogo context="Header" compact />
            <span className="hidden truncate border-l border-outline-variant/40 pl-3 text-xs font-bold uppercase tracking-wider text-on-surface-variant sm:block">
              {title}
            </span>
          </div>

          <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex">
            {NAV_ITEMS.map((item) => (
              <Link key={item.label} href={item.href} className={navClass(item.href)} aria-current={isActive(item.href) ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
            <Link href="/categories" className={iconClass} aria-label="Search products" title="Search products">
              <span aria-hidden="true" className="material-symbols-outlined text-xl leading-none">
                search
              </span>
            </Link>
            <Link href="/wishlist" className={`${iconClass} relative`} aria-label={`Wishlist, ${wishlist.length} items`}>
              <span aria-hidden="true" className="material-symbols-outlined text-xl leading-none">
                favorite_border
              </span>
              {wishlist.length > 0 ? (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-secondary px-1 text-[9px] font-black text-on-secondary-container">
                  {wishlist.length}
                </span>
              ) : null}
            </Link>
            <Link href="/cart" className={`${iconClass} relative`} aria-label={`Shopping bag, ${cartCount} items`}>
              <span aria-hidden="true" className="material-symbols-outlined text-xl leading-none">
                shopping_bag
              </span>
              {cartCount > 0 ? (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary-fixed px-1 text-[9px] font-black text-on-primary-fixed">
                  {cartCount}
                </span>
              ) : null}
            </Link>
            <Link href="/profile" className={`${iconClass} hidden sm:flex`} aria-label="Account">
              <span aria-hidden="true" className="material-symbols-outlined text-xl leading-none">
                person
              </span>
            </Link>
            <button
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className={`${iconClass} lg:hidden`}
            >
              <span aria-hidden="true" className="material-symbols-outlined text-2xl leading-none">
                {menuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="fixed inset-x-0 top-16 z-40 border-b border-white/10 bg-surface/98 px-4 pb-5 pt-3 shadow-2xl backdrop-blur-xl lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-xs font-black uppercase tracking-wide ${
                  isActive(item.href) ? "bg-primary-fixed/15 text-primary-fixed" : "bg-surface-container text-on-surface-variant"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Link
            href="/cart"
            onClick={() => setMenuOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-primary-fixed px-4 py-3 text-xs font-black uppercase tracking-wide text-on-primary-fixed"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-base leading-none">
              shopping_bag
            </span>
            View bag ({cartCount})
          </Link>
        </nav>
      ) : null}
    </>
  );
}
