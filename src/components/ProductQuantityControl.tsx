"use client";

import { useShop, type ShopProduct } from "@/components/ShopState";

type Props = {
  product: ShopProduct;
  variant?: string;
  label?: string;
  addLabel?: string;
  initialQuantity?: number;
  className?: string;
  addClassName?: string;
};

export function ProductQuantityControl({ product, variant = "", label = "ADD", addLabel, initialQuantity = 1, className = "", addClassName = "" }: Props) {
  const { cart, addToCart, setQuantity } = useShop();
  const id = `${product.id}${variant ? `:${variant}` : ""}`;
  const line = cart.find((item) => item.id === id);
  const buttonClass = "flex items-center justify-center rounded-lg font-headline-sm text-xs font-extrabold uppercase tracking-wider transition-all active:scale-95";

  if (!line) {
    return <button type="button" aria-label={addLabel ?? `Add ${product.name}${variant ? ` ${variant.replaceAll(":", " ")}` : ""} to cart`} onClick={() => addToCart(product, Math.min(99, Math.max(1, initialQuantity)), variant)} className={`${buttonClass} ${addClassName || "bg-primary-fixed px-5 py-2.5 text-on-primary-fixed"} ${className}`}>{label}</button>;
  }

  return <div className={`${buttonClass} gap-2 bg-primary-fixed px-2 py-1 text-on-primary-fixed ${className}`} aria-label={`${product.name} quantity` }>
    <button type="button" aria-label={`Decrease quantity of ${product.name}`} onClick={() => setQuantity(id, line.qty - 1)} className="h-8 w-8 rounded-md text-lg hover:bg-black/10">−</button>
    <span aria-live="polite" className="min-w-5 text-center">{line.qty}</span>
    <button type="button" aria-label={`Increase quantity of ${product.name}`} onClick={() => setQuantity(id, line.qty + 1)} className="h-8 w-8 rounded-md text-lg hover:bg-black/10">+</button>
  </div>;
}
