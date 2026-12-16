import { PAYMENT_DELAY_MS, DELAYED_PAYMENT_MS } from "@/constants/payment";

import { GatewayError } from "@/errors/paymentErrors";

const FAILURE_REASONS = [
  "Insufficient funds.",
  "Your card was declined.",
  "Payment declined by the issuing bank.",
  "Transaction could not be authorized.",
];

export function processPayment(payload, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Payment request aborted.", "AbortError"));
      return;
    }

    const random = Math.random();

    const isDelayed = random >= 0.85;

    const delay = isDelayed ? DELAYED_PAYMENT_MS : PAYMENT_DELAY_MS;

    function cleanup() {
      clearTimeout(timer);
      signal?.removeEventListener("abort", handleAbort);
    }

    function handleAbort() {
      cleanup();

      reject(new DOMException("Payment request aborted.", "AbortError"));
    }

    const timer = setTimeout(() => {
      cleanup();

      if (random >= 0.6 && random < 0.85) {
        const reason =
          FAILURE_REASONS[Math.floor(Math.random() * FAILURE_REASONS.length)];

        reject(new GatewayError(reason));
        return;
      }

      resolve({
        transactionId: payload.id,
        status: "success",
        timestamp: new Date().toISOString(),
      });
    }, delay);

    signal?.addEventListener("abort", handleAbort, { once: true });
  });
}
