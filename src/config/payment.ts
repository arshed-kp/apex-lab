/** Replace both placeholders with the verified business UPI details before enabling UPI. */
export const UPI_ID = "YOUR_UPI_ID";
export const PAYEE_NAME = "YOUR_BUSINESS_NAME";

export type UpiPaymentRequest = {
  amount: number;
  orderReference: string;
};

export function isUpiPaymentConfigured() {
  const upiId = UPI_ID.trim();
  const payeeName = PAYEE_NAME.trim();
  return upiId.length > 0 && payeeName.length > 0 && upiId !== "YOUR_UPI_ID" && payeeName !== "YOUR_BUSINESS_NAME";
}

/** Creates a UPI intent URI only after the business supplies real payment details. */
export function createUpiPaymentUri({ amount, orderReference }: UpiPaymentRequest) {
  if (!isUpiPaymentConfigured()) {
    throw new Error("UPI payment is not configured. Set the verified UPI ID and business name first.");
  }
  if (!Number.isFinite(amount) || amount <= 0 || !orderReference.trim()) {
    throw new Error("A valid payment amount and order reference are required.");
  }

  const parameters = new URLSearchParams({
    pa: UPI_ID.trim(),
    pn: PAYEE_NAME.trim(),
    am: amount.toFixed(2),
    cu: "INR",
    tn: `Order ${orderReference.trim()}`,
  });
  return `upi://pay?${parameters.toString()}`;
}
