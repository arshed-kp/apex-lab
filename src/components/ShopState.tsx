"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type ShopProduct = {
  id: string;
  name: string;
  tag: string;
  meta: string;
  price: number;
  mrp: number;
  rating: string;
  img: string;
  flavors?: string[];
  sizes?: { id: string; label: string; price: number; mrp: number }[];
};
export type CartLine = ShopProduct & { qty: number };

export const PRODUCTS: ShopProduct[] = [
  { id: "whey", name: "ISO-BURST 100% Whey Isolate", tag: "PROTEIN", meta: "Double Dutch Chocolate • 2.2 kg", price: 4899, mrp: 5999, rating: "4.9", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDSoNiZ7UItSyZXAbFFVA7wttFAWvUbk3U2f9bE1w2wZpbk4W7EJX6R6HqjaBax6IP6zkqcmzQRUosoa9aUDLiFZtuPE0rsyVGu7Rxl155HujsUfvnw3wqwNz5l6NMmrl6T9qp8yiQlVmw8Q_TWDj0E6LD924K88J73lG9vvIJXFcS8YSox2u6-ihcpKnJZPG0R-SWFsThu4VDnEo32v6jkLRjFAizEcZig70Fxn5I" },
  { id: "oats", name: "Apex Organic Fuel Oats", tag: "SUPERFOODS", meta: "Cacao Peanut • 1 kg", price: 849, mrp: 1099, rating: "4.8", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDGwhsWA3_mHttjMr1a6QQh8hI29TpnPFn-4VavybrIA8P1Slt7P1E4GoBo0puYERNCjbW4OZVAWd9lsutWfvxhGNn2HtuNu1HCQ9yX8DrHbSfBkytYQQF2IyEbR93vxG1q0vdv9D3cdesIVbdz9AJ3ic8vzfPz3gxwxvxgbhacHWAnm8yD7lxq--FtvxG6G93WgYsEjMYBEguvZFCJoVU2oqNjklXc5uJ2QJomoog" },
  { id: "multi", name: "Ultra Multivitamin & Omega-3", tag: "MICRONUTRITION", meta: "180 Softgels • Daily Stack", price: 1699, mrp: 2199, rating: "4.8", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC7TQzKVZKiOIMi9RYqNFNn8g5Jt0vrcHLcFj-xvh5DxmJABE1TTi01XkiClh88PoRvA3TbY9XsIYsNV5dglG6RjS5qS7M8EC1ZhXLBGQqV7HCoYyz--I5NEjhWgtLXDVfYWthZqrMJYVQaNLor5GS5OPfnTj8-0Ry0veCVz0O5PGMl2EbcuJw015tkyZRbOA8Ve0qtAif_YM9skqWiCAiGTwY4OG1ROJl6Rh7k_Lk" },
  { id: "omega", name: "Omega Elite Fish Oil", tag: "LAB VERIFIED", meta: "90 Softgels • Triple Strength", price: 1699, mrp: 2199, rating: "4.8", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBU5N4olbxYYIin8Z93wKwE7uXba0tkBbjTXH429_xj70vWArLK7vfh2ikK_1WHzOd6ip12BadGMxpaXx39oCszURjfcWzqgU2TBvakutY4zslyDoZ_-QWqFE8QPfs9wuN7HtW-zoi1SPu7brPZE3IKCMaul0rNxKUQZNs5i3JcuZzCJHgbhxPNHV44qz1zvXyAW4_cuk4iWLsRa-9TA9nHy0K5IXpiTEZfiiqOq7c" },
  { id: "rtd", name: "Ready-To-Drink Isolate 12x Pack", tag: "RTD & BARS", meta: "330 ml • 12 pack", price: 1999, mrp: 2499, rating: "4.7", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAjln6_um2fL00YWQlSdKTwpH3JVdCMcyThy8zCH5APdeeRKodcHXOZ4JNIi4aOX2rPugAxcVGgN8igHpgCjCDcDSSHqDItT7zPh_HHrqXQtxIuGBtknGYo3vsFkddffqfh34tSvirc5jdnAnm93wx24shEZ4DVUrLtne5zEdXPTxvU86UXoAegBdmDBOKpLSTlMmZKKYrgi1H73yr26DXZWrBmK0FTOE1Eftk-N5M" },
  { id: "fiber", name: "Prebiotic Gut Matrix", tag: "FIBER", meta: "50B CFU • Daily Formula", price: 1299, mrp: 1699, rating: "4.6", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC8Hz64FsFvYfr4iKykyk-igaMzzrtkDpu0WPh5uVU1SVCRyKHiW8frd9hE-uJxLWWSK3wqeKK_iCFM8h3FTYcn0C9nbJgcfr-vpR03kPItdFbyUcdwsWPape_8lmUUyGTwVPnnU3sC3NsPP5vk_9vSvDf0NCzZ4imR8O-0U3pAdFHjLx3sdVCCB6UdjN_khyqBQSfYDntAjvqDS3qVPO4uDLQIWjM_KN7WYry8AT4" },
];

// Variants are attached to catalog entries so every product configurator uses catalog data.
PRODUCTS[0].flavors = ["Double Dutch Chocolate", "Vanilla Blast", "Café Mocha", "Peanut Butter Crunch"];
PRODUCTS[0].sizes = [
  { id: "2.2kg", label: "2.2 kg (4.85 lbs)", price: 4899, mrp: 5999 },
  { id: "1kg", label: "1 kg (2.2 lbs)", price: 2499, mrp: 2999 },
  { id: "4kg", label: "4 kg Giant Athlete Tub", price: 8499, mrp: 10499 },
];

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
