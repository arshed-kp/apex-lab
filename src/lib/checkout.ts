import type { CartLine } from "@/components/ShopState";

export type Address = {
  name: string;
  phone: string;
  email: string;
  street: string;
  area: string;
  city: string;
  state: string;
  pin: string;
};

export type AddressField = keyof Address;
export type AddressErrors = Partial<Record<AddressField, string>>;

export const ADDRESS_KEY = "apex-labs-checkout-address-v1";
export const WHATSAPP_NUMBER = "919746993714";

export const addressFields: { name: AddressField; label: string; autoComplete: string; type?: string }[] = [
  { name: "name", label: "Full name", autoComplete: "name" },
  { name: "phone", label: "Mobile number", autoComplete: "tel", type: "tel" },
  { name: "email", label: "Email address", autoComplete: "email", type: "email" },
  { name: "street", label: "House / building and street", autoComplete: "address-line1" },
  { name: "area", label: "Area / locality", autoComplete: "address-line2" },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "state", label: "State", autoComplete: "address-level1" },
  { name: "pin", label: "PIN code", autoComplete: "postal-code" },
];

const inr = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

export const subscribeAddress = (callback: () => void) => {
  window.addEventListener("apex-address-change", callback);
  window.addEventListener("apex-coupon-change", callback);
  return () => {
    window.removeEventListener("apex-address-change", callback);
    window.removeEventListener("apex-coupon-change", callback);
  };
};

export const readAddress = () => sessionStorage.getItem(ADDRESS_KEY) ?? "{}";

export const saveAddressField = (field: AddressField, value: string) => {
  let previous: Partial<Address> = {};
  try {
    previous = JSON.parse(sessionStorage.getItem(ADDRESS_KEY) ?? "{}") as Partial<Address>;
  } catch {
    previous = {};
  }
  sessionStorage.setItem(ADDRESS_KEY, JSON.stringify({ ...previous, [field]: value }));
  window.dispatchEvent(new Event("apex-address-change"));
};

export function validateAddress(data: Partial<Address>): AddressErrors {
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

export function parseAddress(json: string): Partial<Address> {
  try {
    return JSON.parse(json) as Partial<Address>;
  } catch {
    return {};
  }
}

export function buildOrderMessage(items: CartLine[], totalItems: number, grandTotal: number, discount: number) {
  const orderLines = items.map((item, index) => {
    const flavor = item.flavors?.length
      ? item.flavors.find((option) => item.id.split(":").includes(option) || item.meta.includes(option))
      : undefined;
    const flavorLine = flavor ? `\n   Flavor: ${flavor}` : "";
    return `${index + 1}. ${item.name}${flavorLine}\n   ${item.qty} × ${inr(item.price)} = ${inr(item.price * item.qty)}`;
  }).join("\n\n");
  const discountLine = discount > 0 ? `\nVoucher (APEX25): -${inr(discount)}` : "";
  return `🛒 NEW ORDER\n\nORDER DETAILS:\n${orderLines}\n\nTotal Items: ${totalItems}${discountLine}\nGrand Total: ${inr(grandTotal)}\n\n--------------------------------`;
}

export function buildCustomerMessage(address: Partial<Address>) {
  const fullAddress = [address.street, address.area, address.state].map((part) => part?.trim()).filter(Boolean).join(", ");
  return `👤 CUSTOMER DETAILS\n\nName: ${address.name?.trim() ?? ""}\nPhone: ${address.phone?.trim() ?? ""}\nEmail: ${address.email?.trim() ?? ""}\nAddress: ${fullAddress}\nCity: ${address.city?.trim() ?? ""}\nPIN Code: ${address.pin?.trim() ?? ""}\n\n--------------------------------`;
}

export function whatsappUrl(message: string) {
  return `https://api.whatsapp.com/send/?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`;
}
