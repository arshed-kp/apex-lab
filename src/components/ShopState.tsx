"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { CartLine, ShopProduct } from "@/lib/products";

export { PRODUCTS } from "@/lib/products";
export type { CartLine, ShopProduct } from "@/lib/products";

type State = { ready: boolean; cart: CartLine[]; wishlist: string[]; addToCart: (product: ShopProduct, qty?: number, variant?: string) => void; removeFromCart: (key: string) => void; setQuantity: (key: string, qty: number) => void; clearCart: () => void; toggleWishlist: (id: string) => void; removeWishlist: (id: string) => void };
const Store = createContext<State | null>(null);
const CART_KEY = "apex-labs-cart-v1";
const WISH_KEY = "apex-labs-wishlist-v1";
const read = <T,>(key: string, fallback: T): T => { try { const data = localStorage.getItem(key); return data ? JSON.parse(data) as T : fallback; } catch { return fallback; } };

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const hydrate = window.setTimeout(() => {
      setCart(read<CartLine[]>(CART_KEY, []));
      setWishlist(read<string[]>(WISH_KEY, []));
      setReady(true);
    }, 0);
    const sync = (e: StorageEvent) => {
      if (e.key === CART_KEY) setCart(read<CartLine[]>(CART_KEY, []));
      if (e.key === WISH_KEY) setWishlist(read<string[]>(WISH_KEY, []));
    };
    window.addEventListener("storage", sync);
    return () => { window.clearTimeout(hydrate); window.removeEventListener("storage", sync); };
  }, []);
  useEffect(() => { if (ready) localStorage.setItem(CART_KEY, JSON.stringify(cart)); }, [cart, ready]);
  useEffect(() => { if (ready) localStorage.setItem(WISH_KEY, JSON.stringify(wishlist)); }, [wishlist, ready]);
  const value = useMemo<State>(() => ({ ready, cart, wishlist,
    addToCart: (product, qty = 1, variant = "") => setCart(old => { const key = `${product.id}${variant ? `:${variant}` : ""}`; const existing = old.find(line => line.id === key); return existing ? old.map(line => line.id === key ? { ...line, qty: Math.min(99, line.qty + Math.max(1, qty)) } : line) : [...old, { ...product, id: key, qty: Math.max(1, Math.min(99, qty)) }]; }),
    removeFromCart: key => setCart(old => old.filter(item => item.id !== key)),
    setQuantity: (key, qty) => setCart(old => qty < 1 ? old.filter(item => item.id !== key) : old.map(item => item.id === key ? { ...item, qty: Math.min(99, Math.floor(qty)) } : item)),
    clearCart: () => setCart([]),
    toggleWishlist: id => setWishlist(old => old.includes(id) ? old.filter(item => item !== id) : [...old, id]),
    removeWishlist: id => setWishlist(old => old.filter(item => item !== id)),
  }), [ready, cart, wishlist]);
  return <Store.Provider value={value}>{children}</Store.Provider>;
}
export function useShop() { const value = useContext(Store); if (!value) throw new Error("useShop must be used inside ShopProvider"); return value; }
