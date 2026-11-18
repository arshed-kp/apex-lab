"use client";

import { FormEvent, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { useShop } from "@/components/ShopState";

type Address = { name: string; phone: string; email: string; street: string; area: string; city: string; state: string; pin: string };
type AddressField = keyof Address;
type AddressErrors = Partial<Record<AddressField, string>>;
const ADDRESS_KEY = "apex-labs-checkout-address-v1";
const inr = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;
const subscribeAddress = (callback: () => void) => {
  window.addEventListener("apex-address-change", callback);
  window.addEventListener("apex-coupon-change", callback);
  return () => { window.removeEventListener("apex-address-change", callback); window.removeEventListener("apex-coupon-change", callback); };
};
const readAddress = () => sessionStorage.getItem(ADDRESS_KEY) ?? "{}";
const saveAddressField = (field: AddressField, value: string) => {
  let previous: Partial<Address> = {};
  try { previous = JSON.parse(sessionStorage.getItem(ADDRESS_KEY) ?? "{}") as Partial<Address>; } catch { previous = {}; }
  sessionStorage.setItem(ADDRESS_KEY, JSON.stringify({ ...previous, [field]: value }));
  window.dispatchEvent(new Event("apex-address-change"));
};

const addressFields: { name: AddressField; label: string; autoComplete: string; type?: string }[] = [
  { name: "name", label: "Full name", autoComplete: "name" },
  { name: "phone", label: "Mobile number", autoComplete: "tel", type: "tel" },
  { name: "email", label: "Email address", autoComplete: "email", type: "email" },
  { name: "street", label: "House / building and street", autoComplete: "address-line1" },
  { name: "area", label: "Area / locality", autoComplete: "address-line2" },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "state", label: "State", autoComplete: "address-level1" },
  { name: "pin", label: "PIN code", autoComplete: "postal-code" },
];

export default function CheckoutPage() {
  const { cart, ready } = useShop();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<AddressErrors>({});
  const addressJson = useSyncExternalStore(subscribeAddress, readAddress, () => "{}");
  const coupon = useSyncExternalStore(subscribeAddress, () => sessionStorage.getItem("apex-labs-checkout-coupon") ?? "", () => "");
  let address: Partial<Address> = {};
  try { address = JSON.parse(addressJson) as Partial<Address>; } catch { address = {}; }
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = coupon === "APEX25" ? Math.round(subtotal * 0.25) : 0;
  const total = Math.max(0, subtotal - discount);

  function validate(data: Partial<Address>): AddressErrors {
    const next: AddressErrors = {};
    if (!data.name?.trim() || data.name.trim().length < 2) next.name = "Enter your full name.";
    const phone = (data.phone ?? "").replace(/[\s()-]/g, "").replace(/^\+91/, "").replace(/^0/, "");
    if (!/^[6-9]\d{9}$/.test(phone)) next.phone = "Enter a valid 10-digit Indian mobile number.";
    if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) next.email = "Enter a valid email address.";
    if (!data.street?.trim() || data.street.trim().length < 5) next.street = "Enter your house/building and street.";
    if (!data.area?.trim()) next.area = "Enter your area or locality.";
    if (!data.city?.trim()) next.city = "Enter your city.";
    if (!data.state?.trim()) next.state = "Enter your state.";
    if (!/^[1-9]\d{5}$/.test(data.pin ?? "")) next.pin = "Enter a valid 6-digit Indian PIN code.";
    return next;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    if (!cart.length || cart.some((item) => !Number.isInteger(item.qty) || item.qty < 1 || item.qty > 99)) {
      setMessage("Your cart is empty or contains an invalid quantity. Return to your cart and review it.");
      return;
    }
    const addressErrors = validate(address);
    setErrors(addressErrors);
    if (Object.keys(addressErrors).length) return;
    setBusy(true);
    setMessage("");
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: cart.map(({ id, qty }) => ({ id, qty })),
        customer: { ...address, address: `${address.street}, ${address.area}` },
        coupon,
      }),
    }).catch(() => null);
    const result = response ? await response.json().catch(() => null) : null;
    setMessage(result?.message ?? "We couldn’t reach checkout. Please try again.");
    setBusy(false);
  }

  return <>
    <Header title="Checkout" showBack />
    <main className="min-h-screen bg-surface px-4 pb-32 pt-20 text-on-surface sm:px-6">
      <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1fr_360px]">
        <section>
          <p className="font-label-caps text-xs uppercase tracking-widest text-primary-fixed">Secure checkout · Step 1 of 1</p>
          <h1 className="mt-2 font-headline-sm text-2xl font-bold uppercase">Delivery address</h1>
          {!ready ? <p className="mt-6">Loading your cart…</p> : cart.length === 0 ? <div className="mt-6 rounded-xl bg-surface-container p-6">
            <p>Your cart is empty. Add a product before checkout.</p><Link className="mt-4 inline-block text-primary-fixed underline" href="/categories">Return to shop</Link>
          </div> : <form className="mt-6 grid gap-4 rounded-xl bg-surface-container p-5" noValidate onSubmit={submit}>
            {addressFields.map((field) => <label key={field.name} className="grid gap-1 text-sm">
              {field.label}
              <input name={field.name} type={field.type ?? "text"} autoComplete={field.autoComplete} inputMode={field.name === "pin" || field.name === "phone" ? "numeric" : undefined} maxLength={field.name === "pin" ? 6 : field.name === "phone" ? 16 : field.name === "email" ? 254 : 120} value={address[field.name] ?? ""} aria-invalid={Boolean(errors[field.name])} aria-describedby={errors[field.name] ? `${field.name}-error` : undefined} onChange={(event) => { saveAddressField(field.name, event.target.value); setErrors((current) => ({ ...current, [field.name]: undefined })); }} className={`rounded-lg bg-surface-container-lowest p-3 ${errors[field.name] ? "border border-secondary" : ""}`} />
              {errors[field.name] && <span id={`${field.name}-error`} className="text-xs text-secondary" role="alert">{errors[field.name]}</span>}
            </label>)}
            <button disabled={busy || !cart.length} className="mt-2 rounded-lg bg-primary-fixed px-4 py-4 font-bold uppercase text-on-primary-fixed disabled:opacity-60" type="submit">
              {busy ? "Checking…" : `Continue to secure payment · ${inr(total)}`}
            </button>
            {message && <p role="alert" className="rounded-lg border border-secondary p-3 text-sm text-secondary">{message}</p>}
            <p className="text-xs text-on-surface-variant">Your address is kept in this browser while you shop. Payment is only available after the store payment gateway is configured.</p>
          </form>}
        </section>
        <aside className="h-fit rounded-xl bg-surface-container p-5">
          <h2 className="font-bold uppercase tracking-wide">Order summary</h2>
          {cart.length ? <ul className="mt-4 grid gap-4">{cart.map((item) => <li key={item.id} className="flex justify-between gap-3 border-b border-outline-variant/30 pb-3 text-sm">
            <span className="flex min-w-0 gap-3"><img src={item.img} alt="" className="h-14 w-14 rounded bg-surface-container-lowest object-contain" /><span>{item.name}<span className="block text-xs text-on-surface-variant">{item.meta} · Qty {item.qty}</span></span></span><span className="shrink-0">{inr(item.price * item.qty)}</span>
          </li>)}</ul> : <p className="mt-4 text-sm text-on-surface-variant">No items in your order yet.</p>}
          <div className="mt-4 flex justify-between text-sm"><span>Subtotal</span><span>{inr(subtotal)}</span></div>
          <div className="mt-2 flex justify-between text-sm"><span>Delivery</span><span>Free</span></div>
          {discount > 0 && <div className="mt-2 flex justify-between text-sm text-primary-fixed"><span>APEX25 discount</span><span>−{inr(discount)}</span></div>}
          <div className="mt-4 flex justify-between border-t border-outline-variant/40 pt-4 font-bold"><span>Total</span><span>{inr(total)}</span></div>
          <Link href="/cart" className="mt-4 inline-block text-sm text-primary-fixed underline">Edit cart</Link>
        </aside>
      </div>
    </main>
    <BottomNav active="cart" />
  </>;
}
