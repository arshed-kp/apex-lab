"use client";

import { useState, useSyncExternalStore } from "react";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { useShop } from "@/components/ShopState";
import {
  addressFields,
  buildCustomerMessage,
  buildOrderMessage,
  parseAddress,
  readAddress,
  saveAddressField,
  subscribeAddress,
  validateAddress,
  whatsappUrl,
  type Address,
  type AddressErrors,
} from "@/lib/checkout";

const IMG = {
  shaker:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCJLPSSisGg0n93XqlySHoa010HzU-96W2jJdefEvryF4fCJxNf3tcB7PVUg8MXDl4IlBLXRAutTFMCsEFPyRAvaMIs10s9MyaR1Xubov_VB38WF4A97BHhobA6k-wXUVCRmoBdiLH3o7HI-bRZneRlaP7brfMAA2VmbgHdXWCzh95wqzVNuM8iCrcZ9u5obi7R_twfq7LU3o-IWFq8HFnOl2AMkU8yf5LgWMkjVBM",
};

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

const subscribeCoupon = (callback: () => void) => { window.addEventListener("apex-coupon-change", callback); return () => window.removeEventListener("apex-coupon-change", callback); };
const readCoupon = () => sessionStorage.getItem("apex-labs-checkout-coupon") === "APEX25";
const writeCoupon = (enabled: boolean) => { if (enabled) sessionStorage.setItem("apex-labs-checkout-coupon", "APEX25"); else sessionStorage.removeItem("apex-labs-checkout-coupon"); window.dispatchEvent(new Event("apex-coupon-change")); };

export default function CartPage() {
  const { cart: items, setQuantity, removeFromCart, clearCart } = useShop();
  const [coupon, setCoupon] = useState("");
  const couponApplied = useSyncExternalStore(subscribeCoupon, readCoupon, () => false);
  const [toast, setToast] = useState("");
  const [whatsappStep, setWhatsappStep] = useState<"idle" | "customer">("idle");
  const [errors, setErrors] = useState<AddressErrors>({});
  const addressJson = useSyncExternalStore(subscribeAddress, readAddress, () => "{}");
  const address: Partial<Address> = parseAddress(addressJson);

  const gross = items.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = couponApplied && items.length > 0 ? Math.round(gross * 0.25) : 0;
  const net = Math.max(0, gross - discount);
  const gst = Math.round((net * 18) / 118);
  const count = items.reduce((s, i) => s + i.qty, 0);

  const step = (id: string, delta: number, qty: number) => setQuantity(id, qty + delta);

  const orderViaWhatsApp = () => {
    if (!items.length || !Number.isSafeInteger(gross) || gross <= 0) return;
    window.open(whatsappUrl(buildOrderMessage(items, count, net, discount)), "_blank", "noopener,noreferrer");
    setErrors({});
    setWhatsappStep("customer");
    flash("ORDER MESSAGE OPENED • SEND IT IN WHATSAPP, THEN ADD YOUR DETAILS");
  };

  const customerViaWhatsApp = () => {
    const nextErrors = validateAddress(address);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    window.open(whatsappUrl(buildCustomerMessage(address)), "_blank", "noopener,noreferrer");
    flash("CUSTOMER DETAILS MESSAGE OPENED");
  };

  const updateAddress = (field: keyof Address, value: string) => {
    saveAddressField(field, value);
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const remove = (id: string) => {
    removeFromCart(id);
    if (items.length === 1) writeCoupon(false);
  };

  const applyCoupon = () => {
    if (items.length === 0) {
      flash("Add a product before applying a voucher.");
      return;
    }
    if (coupon.trim().toUpperCase() === "APEX25") {
      writeCoupon(true);
      flash(`VOUCHER APEX25 APPLIED • ${inr(Math.round(gross * 0.25))} OFF`);
    } else {
      writeCoupon(false);
      flash("INVALID VOUCHER CODE");
    }
  };

  const removeCoupon = () => {
    writeCoupon(false);
    setCoupon("");
    flash("VOUCHER REMOVED");
  };

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2200);
  };

  return (
    <>
      <Header title="Cart" showBack />
      <main className="flex flex-col relative w-full pt-16 pb-safe bg-surface min-h-screen">
        <div className="flex flex-col w-full px-margin-mobile pt-4 pb-32 gap-4 lg:max-w-3xl lg:mx-auto">
          {/* Free shipping */}
          <div className="bg-surface-container-low rounded-xl p-3.5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary-fixed text-[18px]">
                  local_shipping
                </span>
                <span className="font-label-caps text-label-caps text-on-surface uppercase font-bold">
                  {items.length ? "FREE AIR EXPRESS UNLOCKED" : "ADD ITEMS TO UNLOCK FREE SHIPPING"}
                </span>
              </div>
              <span className="font-label-caps text-[10px] text-primary-fixed font-bold">
                100%
              </span>
            </div>
            <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
              <div
                className="h-full bg-primary-fixed shadow-[0_0_12px_#bef500]"
                style={{ width: "100%" }}
              ></div>
            </div>
            <p className="font-body-sm text-[11px] text-outline mt-1.5">
              Your order qualifies for priority 24h dispatch & free delivery.
            </p>
          </div>

          {/* Items header */}
          <div className="flex items-center justify-between">
            <span className="font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant">
              {count} {count === 1 ? "ITEM" : "ITEMS"} IN CARGO
            </span>
            <button
              onClick={() => {
                clearCart();
                writeCoupon(false);
                flash("CARGO CLEARED");
              }}
              className="font-label-caps text-[10px] text-secondary uppercase hover:text-secondary-fixed transition-colors flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[14px]">delete</span> CLEAR ALL
            </button>
          </div>

          {/* Items */}
          <div className="flex flex-col gap-2.5">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-surface-container rounded-xl p-3 shadow-sm flex gap-3"
              >
                <div className="w-20 h-24 rounded-lg bg-surface-container-lowest p-1.5 shrink-0 relative">
                  <img
                    alt={item.name}
                    className="w-full h-full object-contain"
                    src={item.img}
                  />
                  <span className="absolute top-1 left-1 bg-secondary-container text-on-secondary-container font-label-caps text-[8px] px-1 py-0.5 rounded font-bold tracking-wider">
                    {item.tag}
                  </span>
                </div>
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-headline-sm text-[13px] uppercase text-on-surface font-bold leading-tight">
                      {item.name}
                    </h3>
                    <button
                      aria-label={`Remove ${item.name} from cart`}
                      onClick={() => remove(item.id)}
                      className="text-outline hover:text-secondary transition-colors shrink-0"
                    >
                      <span className="material-symbols-outlined text-[18px]">close</span>
                    </button>
                  </div>
                  <p className="font-label-caps text-[10px] text-outline mt-1">{item.meta}</p>
                  <div className="mt-auto pt-2 flex items-center justify-between">
                    <div className="flex items-center bg-surface-container-high rounded-lg p-0.5">
                      <button
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => step(item.id, -1, item.qty)}
                        className="w-7 h-7 rounded flex items-center justify-center text-on-surface hover:text-primary-fixed transition-colors text-[16px] font-bold"
                      >
                        -
                      </button>
                      <span className="w-6 text-center font-headline-sm text-[13px] text-on-surface font-bold">
                        {item.qty}
                      </span>
                      <button
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => step(item.id, 1, item.qty)}
                        className="w-7 h-7 rounded flex items-center justify-center text-on-surface hover:text-primary-fixed transition-colors text-[16px] font-bold"
                      >
                        +
                      </button>
                    </div>
                    <div className="text-right">
                      <div className="font-headline-sm text-[16px] text-primary-fixed font-bold">
                        {inr(item.price * item.qty)}
                      </div>
                      <div className="font-label-caps text-[9px] text-outline">
                        {inr(item.price)} EACH
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {items.length === 0 && (
              <div className="bg-surface-container rounded-xl p-8 text-center">
                <span className="material-symbols-outlined text-[40px] text-outline">
                  shopping_bag
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
                  Your cargo hold is empty.
                </p>
                <a
                  href="/categories"
                  className="inline-block mt-3 bg-primary-fixed text-on-primary-fixed font-label-caps text-label-caps px-4 py-2 rounded uppercase font-bold"
                >
                  BROWSE STACKS
                </a>
              </div>
            )}
          </div>

          {/* Free gift */}
          {items.length > 0 && (
          <div className="bg-surface-container-high rounded-xl p-3 shadow-md flex items-center gap-3 border border-primary-fixed/30">
            <div className="w-16 h-16 rounded-lg bg-surface-container-lowest p-1.5 shrink-0">
              <img alt="APEX Shaker" className="w-full h-full object-contain" src={IMG.shaker} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary-fixed text-[15px]">
                  redeem
                </span>
                <span className="font-label-caps text-label-caps text-primary-fixed font-bold uppercase">
                  FREE GIFT UNLOCKED
                </span>
              </div>
              <div className="font-body-sm text-body-sm font-bold text-on-surface truncate">
                APEX Matte Black Shaker 750ml
              </div>
              <div className="font-label-caps text-[10px] text-outline">
                Auto-added at checkout
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="font-headline-sm text-[14px] text-primary-fixed font-bold">FREE</div>
              <div className="font-label-caps text-[10px] text-outline line-through">₹699</div>
            </div>
          </div>
          )}

          {/* Coupon */}
          <div className="bg-surface-container rounded-xl p-3 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-secondary text-[18px]">
                confirmation_number
              </span>
              <span className="font-label-caps text-label-caps uppercase text-on-surface-variant">
                APPLY VOUCHER
              </span>
            </div>
            <div className="flex gap-2">
              <input
                value={coupon}
                onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                readOnly={couponApplied}
                placeholder="ENTER CODE"
                className="flex-1 bg-surface-container-lowest border border-outline-variant/40 rounded-lg px-3 py-2 font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary-fixed transition-colors"
              />
              <button
                onClick={couponApplied ? removeCoupon : applyCoupon}
                className="bg-primary-fixed text-on-primary-fixed font-label-caps text-label-caps px-4 rounded-lg uppercase font-bold hover:bg-primary-fixed-dim transition-colors"
              >
                {couponApplied ? "REMOVE" : "APPLY"}
              </button>
            </div>
            {couponApplied && (
              <div className="mt-2 flex items-center gap-1.5 text-primary-fixed font-label-caps text-[10px]">
                <span className="material-symbols-outlined text-[14px]">check_circle</span>
                APEX25 APPLIED • 25% OFF VOUCHER SAVED YOU {inr(discount)}
              </div>
            )}
          </div>

          {/* Breakdown */}
          <div className="bg-surface-container-lowest rounded-xl p-4 shadow-lg">
            <h2 className="font-label-caps text-label-caps uppercase tracking-wider text-on-surface-variant mb-3">
              ORDER MANIFEST
            </h2>
            <div className="flex flex-col gap-2 font-body-sm text-body-sm">
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant">
                  Subtotal ({count} {count === 1 ? "item" : "items"})
                </span>
                <span className="text-on-surface font-medium">{inr(gross)}</span>
              </div>
              {discount > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-on-surface-variant flex items-center gap-1">
                    Voucher
                    <span className="bg-primary-fixed/15 text-primary-fixed font-label-caps text-[9px] px-1.5 py-0.5 rounded">
                      APEX25
                    </span>
                  </span>
                  <span className="text-primary-fixed font-medium">
                    -{inr(discount)}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant">Shipping</span>
                <span className="text-primary-fixed font-medium flex items-center gap-1">
                  {items.length ? "FREE" : inr(0)}
                  <span className="text-outline line-through text-[11px]">₹149</span>
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant">Estimated GST (18% included)</span>
                <span className="text-on-surface-variant font-medium">{inr(gst)}</span>
              </div>
              <div className="h-px bg-outline-variant/30 my-1"></div>
              <div className="flex items-end justify-between">
                <div>
                  <span className="font-headline-sm text-headline-sm uppercase text-on-surface">
                    TOTAL
                  </span>
                  <p className="font-label-caps text-[9px] text-outline mt-0.5">
                    INCL. ALL TAXES & DUTIES
                  </p>
                </div>
                <span className="font-display-hero-mobile text-[30px] font-extrabold text-primary-fixed leading-none">
                  {inr(net)}
                </span>
              </div>
            </div>
          </div>

          {/* Checkout */}
          <button
            type="button"
            onClick={orderViaWhatsApp}
            disabled={!items.length || !Number.isSafeInteger(gross) || gross <= 0}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-fixed py-4 font-headline-sm text-[15px] font-black uppercase text-on-primary-fixed shadow-[0_0_20px_rgba(190,245,0,0.3)] transition-all duration-200 hover:scale-[1.01] hover:bg-primary-fixed-dim hover:shadow-[0_0_24px_rgba(190,245,0,0.4)] active:scale-[0.99]"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5Z" />
              <path d="M8.2 8.2c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4-.1.6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.6-.5c.2-.2.4-.2.6-.1l1.7.7c.3.1.4.3.4.5v.5c0 .3 0 .6-.5.8-.5.3-1.2.4-1.9.2-1.1-.3-2.3-1-3.3-2s-1.7-2.2-2-3.3c-.2-.7-.1-1.4.2-1.9Z" />
            </svg>
            VIA WHATSAPP • {inr(net)}
          </button>
          <p className="-mt-2 text-center font-label-caps text-[10px] text-outline">WhatsApp opens with your order details first. Your cart stays saved until you change it.</p>

          {whatsappStep === "customer" && items.length > 0 ? (
            <section className="rounded-xl border border-primary-fixed/30 bg-surface-container p-4 shadow-lg" aria-labelledby="customer-details-heading">
              <div className="flex items-start gap-2.5">
                <span aria-hidden="true" className="material-symbols-outlined text-[20px] text-primary-fixed">check_circle</span>
                <div className="min-w-0">
                  <h2 id="customer-details-heading" className="font-headline-sm text-[15px] font-black uppercase text-on-surface">
                    Step 1 complete • send your details
                  </h2>
                  <p className="mt-1 font-body-sm text-body-sm leading-relaxed text-on-surface-variant">
                    Send the order message in WhatsApp, then fill in your details below and open the second message.
                  </p>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {addressFields.map((field) => (
                  <label key={field.name} className="grid gap-1 font-label-caps text-[10px] uppercase tracking-wide text-on-surface-variant">
                    {field.label}
                    <input
                      name={field.name}
                      type={field.type ?? "text"}
                      autoComplete={field.autoComplete}
                      inputMode={field.name === "pin" || field.name === "phone" ? "numeric" : undefined}
                      maxLength={field.name === "pin" ? 6 : field.name === "phone" ? 16 : field.name === "email" ? 254 : 120}
                      value={address[field.name] ?? ""}
                      aria-invalid={Boolean(errors[field.name])}
                      aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
                      onChange={(event) => updateAddress(field.name, event.target.value)}
                      className={`w-full rounded-lg border bg-surface-container-lowest px-3 py-2.5 font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary-fixed ${
                        errors[field.name] ? "border-secondary" : "border-outline-variant/40"
                      }`}
                    />
                    {errors[field.name] ? (
                      <span id={`${field.name}-error`} role="alert" className="font-body-sm text-[10px] normal-case tracking-normal text-secondary">
                        {errors[field.name]}
                      </span>
                    ) : null}
                  </label>
                ))}
              </div>

              <button
                type="button"
                onClick={customerViaWhatsApp}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-primary-fixed py-3.5 font-headline-sm text-[13px] font-black uppercase tracking-wide text-on-primary-fixed transition-all hover:bg-primary-fixed-dim active:scale-[0.99]"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5Z" />
                  <path d="M8.2 8.2c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4-.1.6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.6-.5c.2-.2.4-.2.6-.1l1.7.7c.3.1.4.3.4.5v.5c0 .3 0 .6-.5.8-.5.3-1.2.4-1.9.2-1.1-.3-2.3-1-3.3-2s-1.7-2.2-2-3.3c-.2-.7-.1-1.4.2-1.9Z" />
                </svg>
                SEND CUSTOMER DETAILS • WHATSAPP
              </button>
              <p className="mt-2 text-center font-label-caps text-[9px] text-outline">
                Opens a separate WhatsApp message containing only your customer details.
              </p>
            </section>
          ) : null}

          {/* Trust grid */}
          <div className="grid grid-cols-2 gap-2 mt-1">
            {[
              { icon: "local_shipping", t: "24H DISPATCH", s: "Priority air express" },
              { icon: "autorenew", t: "14-DAY RETURNS", s: "Hassle-free swaps" },
              { icon: "verified", t: "100% AUTHENTIC", s: "Direct from lab" },
              { icon: "support_agent", t: "ATHLETE SUPPORT", s: "7 days a week" },
            ].map((b) => (
              <div
                key={b.t}
                className="bg-surface-container rounded-lg p-2.5 flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-primary-fixed text-[20px]">
                  {b.icon}
                </span>
                <div>
                  <div className="font-label-caps text-[10px] text-on-surface font-bold">
                    {b.t}
                  </div>
                  <div className="font-body-sm text-[10px] text-outline">{b.s}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {toast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-surface-bright text-on-surface font-label-caps text-label-caps px-4 py-2.5 rounded-lg shadow-2xl border border-primary-fixed/40">
          {toast}
        </div>
      )}

      <BottomNav active="cart" />
    </>
  );
}
