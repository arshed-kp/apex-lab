import { NextResponse } from "next/server";

const priceBook: Record<string, { name: string; prices: number[] }> = {
  whey: { name: "ISO-BURST 100% Whey Isolate", prices: [2499, 4899, 8499] },
  oats: { name: "Apex Organic Fuel Oats", prices: [849] },
  multi: { name: "Ultra Multivitamin & Omega-3", prices: [1699] },
  omega: { name: "Omega Elite Fish Oil", prices: [1699] },
  rtd: { name: "Ready-To-Drink Isolate 12x Pack", prices: [1999] },
  fiber: { name: "Prebiotic Gut Matrix", prices: [1299] },
  "iso-omega-bundle": { name: "ISO-BURST + Omega Elite Bundle", prices: [5999] },
};

function validText(value: unknown, min: number, max: number) {
  return typeof value === "string" && value.trim().length >= min && value.trim().length <= max;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Checkout request is not valid JSON." }, { status: 400 });
  }
  if (!body || typeof body !== "object") return NextResponse.json({ message: "Checkout details are invalid." }, { status: 400 });
  const { items, customer, coupon } = body as { items?: unknown; customer?: unknown; coupon?: unknown };
  if (!Array.isArray(items) || items.length < 1 || items.length > 50 || !customer || typeof customer !== "object") {
    return NextResponse.json({ message: "Add valid products and delivery details before continuing." }, { status: 400 });
  }
  const address = customer as Record<string, unknown>;
  const validCustomer = validText(address.name, 2, 100)
    && typeof address.phone === "string" && /^[6-9]\d{9}$/.test(address.phone.replace(/[\s()-]/g, "").replace(/^\+91/, "").replace(/^0/, ""))
    && typeof address.email === "string" && address.email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address.email)
    && validText(address.address, 8, 300) && validText(address.area, 2, 100) && validText(address.city, 1, 80)
    && validText(address.state, 1, 80) && typeof address.pin === "string" && /^\d{6}$/.test(address.pin);
  if (!validCustomer) return NextResponse.json({ message: "Check your name, contact details, and complete delivery address." }, { status: 400 });
  if (coupon !== undefined && coupon !== "" && coupon !== "APEX25") return NextResponse.json({ message: "The voucher code is not valid." }, { status: 400 });

  let serverTotal = 0;
  for (const line of items) {
    if (!line || typeof line !== "object") return NextResponse.json({ message: "A cart item is invalid." }, { status: 400 });
    const { id, qty } = line as { id?: unknown; qty?: unknown };
    if (typeof id !== "string" || !Number.isInteger(qty) || (qty as number) < 1 || (qty as number) > 99) {
      return NextResponse.json({ message: "A cart item has an invalid product or quantity." }, { status: 400 });
    }
    const key = Object.keys(priceBook).find((productId) => id === productId || productId === "whey" && id.startsWith("whey:"));
    if (!key) return NextResponse.json({ message: "A product in your cart is no longer available." }, { status: 400 });
    const product = priceBook[key];
    const wheyVariant = key === "whey" && id !== "whey" ? /^whey:(2\.2kg|1kg|4kg):(.+)$/.exec(id) : null;
    const validFlavors = ["Double Dutch Chocolate", "Vanilla Blast", "CafÃ© Mocha", "Peanut Butter Crunch"];
    if (key === "whey" && id !== "whey" && (!wheyVariant || !validFlavors.includes(wheyVariant[2]))) {
      return NextResponse.json({ message: "A selected product flavor or size is not available." }, { status: 400 });
    }
    const sizePrice = key === "whey"
      ? !wheyVariant || wheyVariant[1] === "2.2kg" ? 4899 : wheyVariant[1] === "1kg" ? 2499 : 8499
      : id === key ? product.prices[0] : null;
    const price = sizePrice !== null && product.prices.includes(sizePrice) ? sizePrice : undefined;
    if (!price) return NextResponse.json({ message: "A product price could not be verified." }, { status: 400 });
    serverTotal += price * (qty as number);
  }
  if (!Number.isSafeInteger(serverTotal) || serverTotal <= 0) return NextResponse.json({ message: "Order total is invalid." }, { status: 400 });
  if (coupon === "APEX25") serverTotal -= Math.round(serverTotal * 0.25);

  // Payment provider is intentionally not simulated; validated address data is not stored.
  return NextResponse.json({ code: "PAYMENT_PROVIDER_NOT_CONFIGURED", message: "Your delivery details are valid, but this site has no payment gateway integration yet. No order or payment was created. A Razorpay account, server-side order creation, signature verification, webhook handling, and persistent order storage must be configured before online payments can be enabled." }, { status: 503 });
}
