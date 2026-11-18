"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { PRODUCTS, useShop } from "@/components/ShopState";

const PROFILE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuA-K65Fh-QLtsJmg_H1jIERPKJaJC6kAKkq9TIReor-eRPcmEm5XRFjoxXuvGv0Ns4gMAwjtCRfSQmgeKr9vLKQ2c08oHeqEyOIXeQZQvCh6V195CnZ_NTPBMzxI171zF_qVfEu_9w81uokjqteaG48u-G6fItGZ32akq8rQFEvhjjb32li3TwEY8V--zeCnE1VNcwvzWXjl2BqChgaDhjXDy6m9QtqJ54V47tFQCM";
const WHEY =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDSoNiZ7UItSyZXAbFFVA7wttFAWvUbk3U2f9bE1w2wZpbk4W7EJX6R6HqjaBax6IP6zkqcmzQRUosoa9aUDLiFZtuPE0rsyVGu7Rxl155HujsUfvnw3wqwNz5l6NMmrl6T9qp8yiQlVmw8Q_TWDj0E6LD924K88J73lG9vvIJXFcS8YSox2u6-ihcpKnJZPG0R-SWFsThu4VDnEo32v6jkLRjFAizEcZig70Fxn5I";
const OMEGA =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBU5N4olbxYYIin8Z93wKwE7uXba0tkBbjTXH429_xj70vWArLK7vfh2ikK_1WHzOd6ip12BadGMxpaXx39oCszURjfcWzqgU2TBvakutY4zslyDoZ_-QWqFE8QPfs9wuN7HtW-zoi1SPu7brPZE3IKCMaul0rNxKUQZNs5i3JcuZzCJHgbhxPNHV44qz1zvXyAW4_cuk4iWLsRa-9TA9nHy0K5IXpiTEZfiiqOq7c";

const ORDERS = [
  {
    id: "#APX-8491",
    name: "ISO-BURST 100% Whey Isolate",
    meta: "Double Dutch Chocolate • 2.2 kg",
    price: 4899,
    status: "DELIVERED",
    statusClass: "bg-primary-fixed/15 text-primary-fixed",
    date: "12 OCT 2026",
    img: WHEY,
  },
  {
    id: "#APX-8274",
    name: "Ultra Multivitamin & Omega-3",
    meta: "180 Softgels • Daily Micronutrition",
    price: 1699,
    status: "IN TRANSIT",
    statusClass: "bg-secondary-container/30 text-secondary-fixed",
    date: "08 OCT 2026",
    img: OMEGA,
  },
];

const SETTINGS: { icon: string; label: string; hint: string; href?: string }[] = [
  { icon: "person", label: "Personal Details", hint: "Name, email, phone" },
  { icon: "location_on", label: "Saved Addresses", hint: "2 locations" },
  { icon: "credit_card", label: "Payment Methods", hint: "UPI • Visa • Mastercard" },
  { icon: "science", label: "Lab Reports", hint: "Batch certificates", href: "/support#lab-tests" },
  { icon: "support_agent", label: "Help & Support", hint: "24/7 athlete desk", href: "/support#faq" },
];

const BADGES = [
  { icon: "military_tech", label: "Early Adopter", color: "text-primary-fixed" },
  { icon: "local_fire_department", label: "12 Week Streak", color: "text-secondary-fixed" },
  { icon: "verified", label: "Verified Athlete", color: "text-primary-fixed" },
];

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

export default function ProfilePage() {
  const { addToCart } = useShop();
  const [notifications, setNotifications] = useState(true);
  const [toast, setToast] = useState("");

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2200);
  };

  return (
    <>
      <Header title="Profile" />
      <main className="flex flex-col relative w-full pt-16 pb-safe bg-surface min-h-screen">
        <div className="flex flex-col w-full px-margin-mobile pt-4 pb-32 gap-4 lg:max-w-4xl lg:mx-auto">
          {/* Profile hero */}
          <section className="relative rounded-xl bg-surface-container-low p-4 shadow-lg overflow-hidden">
            <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-primary-fixed/10 blur-2xl pointer-events-none"></div>
            <div className="relative flex items-center gap-3">
              <img
                alt="Athlete Profile"
                className="w-16 h-16 rounded-full object-cover ring-2 ring-primary-fixed/50 shrink-0"
                src={PROFILE}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <h1 className="font-headline-sm text-headline-sm uppercase text-on-surface truncate">
                    Vikram Rathore
                  </h1>
                  <span className="material-symbols-outlined text-[16px] text-primary-fixed shrink-0">
                    verified
                  </span>
                </div>
                <p className="font-label-caps text-[10px] text-on-surface-variant mt-0.5">
                  APEX ELITE • TIER III
                </p>
                <p className="font-label-caps text-[10px] text-outline mt-0.5">
                  MEMBER ID #APX-2024-8491
                </p>
              </div>
              <button
                type="button"
                disabled
                title="Profile editing is not available"
                aria-label="Profile editing unavailable"
                className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-on-surface transition-colors shrink-0 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span className="material-symbols-outlined text-[18px]">edit</span>
              </button>
            </div>

            {/* Loyalty progress */}
            <div className="relative mt-4">
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-label-caps text-[10px] text-on-surface-variant uppercase">
                  Tier III → Tier IV
                </span>
                <span className="font-label-caps text-[10px] text-primary-fixed font-bold">
                  3,480 / 5,000 PTS
                </span>
              </div>
              <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-fixed shadow-[0_0_10px_#bef500]"
                  style={{ width: "70%" }}
                ></div>
              </div>
            </div>
          </section>

          {/* Stats */}
          <section className="grid grid-cols-4 gap-2">
            {[
              { v: "24", l: "ORDERS" },
              { v: "3.4K", l: "REWARDS" },
              { v: "12w", l: "STREAK" },
              { v: "III", l: "TIER" },
            ].map((s) => (
              <div
                key={s.l}
                className="bg-surface-container p-2.5 rounded-lg flex flex-col items-center justify-center text-center shadow-inner"
              >
                <span className="font-label-metric text-label-metric text-primary-fixed">
                  {s.v}
                </span>
                <span className="font-label-caps text-[9px] text-on-surface-variant uppercase mt-0.5">
                  {s.l}
                </span>
              </div>
            ))}
          </section>

          {/* Training telemetry */}
          <section className="rounded-xl bg-surface-container-low p-4 shadow-md">
            <div className="flex items-center justify-between mb-3">
              <span className="font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-primary-fixed">
                  monitor_heart
                </span>
                ATHLETE TELEMETRY
              </span>
              <span className="font-label-caps text-[10px] text-primary-fixed font-bold">
                ON TRACK
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 mb-3">
              <div className="bg-surface-container-lowest rounded-lg p-2.5 text-center">
                <div className="font-headline-sm text-[14px] text-on-surface font-bold uppercase">
                  Hypertrophy
                </div>
                <div className="font-label-caps text-[9px] text-outline">GOAL</div>
              </div>
              <div className="bg-surface-container-lowest rounded-lg p-2.5 text-center">
                <div className="font-headline-sm text-[14px] text-on-surface font-bold">
                  5x / wk
                </div>
                <div className="font-label-caps text-[9px] text-outline">SPLIT</div>
              </div>
              <div className="bg-surface-container-lowest rounded-lg p-2.5 text-center">
                <div className="font-headline-sm text-[14px] text-primary-fixed font-bold">
                  82 kg
                </div>
                <div className="font-label-caps text-[9px] text-outline">WEIGHT</div>
              </div>
            </div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-label-caps text-[10px] text-on-surface-variant uppercase">
                Daily Protein Target
              </span>
              <span className="font-label-caps text-[10px] text-on-surface">
                148 / 165 g
              </span>
            </div>
            <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
              <div
                className="h-full bg-secondary-container"
                style={{ width: "90%" }}
              ></div>
            </div>
          </section>

          {/* Recent orders */}
          <section>
            <div className="flex items-center justify-between mb-2">
              <span className="font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
                RECENT ORDERS
              </span>
              <span className="font-label-caps text-[10px] text-outline uppercase" title="Order history is not connected">ORDER HISTORY UNAVAILABLE</span>
            </div>
            <div className="flex flex-col gap-2">
              {ORDERS.map((o) => (
                <div
                  key={o.id}
                  className="bg-surface-container rounded-xl p-3 shadow-sm flex gap-3"
                >
                  <div className="w-16 h-20 rounded-lg bg-surface-container-lowest p-1.5 shrink-0">
                    <img
                      alt={o.name}
                      className="w-full h-full object-contain"
                      src={o.img}
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-headline-sm text-[13px] uppercase text-on-surface font-bold leading-tight">
                        {o.name}
                      </h3>
                      <span
                        className={
                          "font-label-caps text-[8px] px-1.5 py-0.5 rounded font-bold tracking-wider shrink-0 " +
                          o.statusClass
                        }
                      >
                        {o.status}
                      </span>
                    </div>
                    <p className="font-label-caps text-[10px] text-outline mt-1">
                      {o.meta}
                    </p>
                    <div className="mt-auto pt-2 flex items-center justify-between">
                      <span className="font-label-caps text-[9px] text-outline">
                        {o.id} • {o.date}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="font-headline-sm text-[14px] text-primary-fixed font-bold">
                          {inr(o.price)}
                        </span>
                        <button
                          onClick={() => {
                            const product = PRODUCTS.find((item) => item.id === (o.name.toLowerCase().includes("whey") ? "whey" : "multi"));
                            if (product) addToCart(product);
                            flash("PRODUCT ADDED TO CART");
                          }}
                          className="bg-surface-container-high text-on-surface hover:text-primary-fixed font-label-caps text-[9px] uppercase px-2 py-1 rounded transition-colors"
                        >
                          REORDER
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Achievements */}
          <section>
            <span className="font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
              ACHIEVEMENTS
            </span>
            <div className="grid grid-cols-3 gap-2 mt-2">
              {BADGES.map((b) => (
                <div
                  key={b.label}
                  className="bg-surface-container rounded-lg p-3 flex flex-col items-center text-center shadow-sm"
                >
                  <span className={`material-symbols-outlined text-[26px] ${b.color}`}>
                    {b.icon}
                  </span>
                  <span className="font-label-caps text-[9px] text-on-surface uppercase mt-1 leading-tight">
                    {b.label}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Settings */}
          <section className="rounded-xl bg-surface-container-low shadow-md overflow-hidden">
            <div className="px-4 pt-3 pb-1">
              <span className="font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
                ACCOUNT & PREFERENCES
              </span>
            </div>

            {/* Notifications toggle */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-outline-variant/20">
              <span className="material-symbols-outlined text-primary-fixed text-[20px]">
                notifications
              </span>
              <div className="flex-1 min-w-0">
                <div className="font-body-sm text-body-sm text-on-surface font-medium">
                  Push Notifications
                </div>
                <div className="font-label-caps text-[10px] text-outline">
                  Drops, restocks & order updates
                </div>
              </div>
              <button
                onClick={() => setNotifications((v) => !v)}
                aria-label="Toggle notifications"
                className={
                  notifications
                    ? "relative w-11 h-6 rounded-full bg-primary-fixed transition-colors shrink-0"
                    : "relative w-11 h-6 rounded-full bg-surface-container-highest transition-colors shrink-0"
                }
              >
                <span
                  className={
                    notifications
                      ? "absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-on-primary-fixed transition-transform translate-x-5"
                      : "absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-outline transition-transform translate-x-0"
                  }
                ></span>
              </button>
            </div>

            {SETTINGS.map((s) => {
              const rowClass =
                "w-full flex items-center gap-3 px-4 py-3 border-b border-outline-variant/20 last:border-b-0 hover:bg-surface-container transition-colors text-left";
              const inner = (
                <>
                  <span className="material-symbols-outlined text-primary-fixed text-[20px]">
                    {s.icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="font-body-sm text-body-sm text-on-surface font-medium">
                      {s.label}
                    </div>
                    <div className="font-label-caps text-[10px] text-outline truncate">
                      {s.hint}
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-outline text-[18px]">
                    chevron_right
                  </span>
                </>
              );
              return s.href ? (
                <a key={s.label} href={s.href} className={rowClass}>
                  {inner}
                </a>
              ) : (
                <button
                  key={s.label}
                  type="button"
                  disabled
                  title={`${s.label} is not available`}
                  className={`${rowClass} cursor-not-allowed opacity-60`}
                >
                  {inner}
                </button>
              );
            })}
          </section>

          {/* Sign out */}
          <button
            type="button"
            disabled
            title="Authentication is not connected"
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-surface-container text-secondary font-label-caps text-label-caps uppercase tracking-wider font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[18px]">logout</span>
            SIGN OUT
          </button>

          <p className="text-center font-label-caps text-[9px] text-outline">
            APEX KINETIC NUTRITION © 2026 • VERSION 2.4.1
          </p>
        </div>
      </main>

      {toast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-surface-bright text-on-surface font-label-caps text-label-caps px-4 py-2.5 rounded-lg shadow-2xl border border-primary-fixed/40">
          {toast}
        </div>
      )}

      <BottomNav active="profile" />
    </>
  );
}
