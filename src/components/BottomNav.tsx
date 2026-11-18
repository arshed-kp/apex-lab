import Link from "next/link";

type NavKey = "home" | "categories" | "shop" | "cart" | "profile";

const ITEMS: { key: NavKey; label: string; icon: string; href: string }[] = [
  { key: "home", label: "Home", icon: "home", href: "/" },
  { key: "categories", label: "Categories", icon: "grid_view", href: "/categories" },
  { key: "shop", label: "Shop", icon: "bolt", href: "/product" },
  { key: "cart", label: "Cart", icon: "shopping_cart", href: "/cart" },
  { key: "profile", label: "Profile", icon: "person", href: "/profile" },
];

export function BottomNav({ active }: { active: NavKey }) {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50 pb-safe bg-surface-container-lowest/90 backdrop-blur-xl shadow-[0_-4px_24px_rgba(0,0,0,0.85)] lg:hidden">
      <div className="flex justify-around items-center h-16 px-gutter-mobile">
        {ITEMS.map((item) => {
          const isActive = item.key === active;
          const base =
            "flex flex-col items-center justify-center gap-0.5 h-full w-full transition-colors py-1";
          const cls = isActive
            ? base +
              " text-primary-fixed border-t-2 border-primary-fixed bg-surface-container-high/40"
            : base + " text-on-surface-variant hover:text-on-surface";
          return (
            <Link key={item.key} className={cls} href={item.href}>
              <span className="material-symbols-outlined text-[22px]">{item.icon}</span>
              <span className="font-label-caps text-[10px] uppercase tracking-wider">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
