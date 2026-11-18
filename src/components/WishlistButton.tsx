"use client";

import { useState } from "react";
import { useShop } from "@/components/ShopState";

type WishlistButtonProps = {
  productId: string;
  productName: string;
  className?: string;
  iconSize?: string;
  size?: "sm" | "md";
};

export function WishlistButton({ productId, productName, className = "", iconSize = "text-[18px]", size = "md" }: WishlistButtonProps) {
  const { wishlist, toggleWishlist } = useShop();
  const [popping, setPopping] = useState(false);
  const active = wishlist.includes(productId);

  const toggle = () => {
    toggleWishlist(productId);
    if (!active) {
      setPopping(true);
      window.setTimeout(() => setPopping(false), 220);
    }
  };

  return (
    <button
      type="button"
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={active}
      title={`${active ? "Remove" : "Add"} ${productName} ${active ? "from" : "to"} wishlist`}
      onClick={toggle}
      className={`flex ${size === "sm" ? "h-8 w-8" : "h-10 w-10"} shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-fixed ${active ? "text-[#EF4444] hover:text-[#FF3B5C]" : "text-on-surface-variant hover:text-[#EF4444]"} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`material-symbols-outlined ${iconSize} leading-none ${popping ? "wishlist-heart-pop" : ""}`}
        style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
      >
        {active ? "favorite" : "favorite_border"}
      </span>
    </button>
  );
}
