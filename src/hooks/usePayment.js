import { usePaymentStore } from "@/store/usePaymentStore";
import { processPayment } from "@/services/paymentService";

import {
  PAYMENT_STATUS,
  PAYMENT_TIMEOUT_MS,
  MAX_PAYMENT_ATTEMPTS,
} from "@/constants/payment";

import { GatewayError, NetworkError } from "@/errors/paymentErrors";

import { detectCardBrand, getCardDigits } from "@/utils/cardUtils";

export function usePayment() {
  const status = usePaymentStore((state) => state.status);

  const attempts = usePaymentStore((state) => state.attempts);

  const currentTransaction = usePaymentStore(
    (state) => state.currentTransaction,
  );

  const failureReason = usePaymentStore((state) => state.failureReason);

  const errorType = usePaymentStore((state) => state.errorType);

  const canRetry =
    Boolean(currentTransaction) &&
    (status === PAYMENT_STATUS.FAILED || status === PAYMENT_STATUS.TIMEOUT) &&
    attempts < MAX_PAYMENT_ATTEMPTS;

  async function executePayment(transaction) {
    const controller = new AbortController();

    let didTimeout = false;

    const timeoutId = setTimeout(() => {
      didTimeout = true;
      controller.abort();
    }, PAYMENT_TIMEOUT_MS);

    try {
      await processPayment(transaction, controller.signal);

      usePaymentStore.getState().setSuccess();
    } catch (error) {
      const store = usePaymentStore.getState();

      if (didTimeout) {
        store.setTimeout();
      } else if (error instanceof GatewayError) {
        store.setFailure(error.message, "gateway");
      } else if (error instanceof NetworkError || error instanceof TypeError) {
        store.setFailure(
          "Unable to connect to the payment gateway. Please try again.",
          "network",
        );
      } else {
        store.setFailure(
          "An unexpected error occurred. Please try again.",
          "unknown",
        );
      }
    } finally {
      clearTimeout(timeoutId);

      const store = usePaymentStore.getState();

      store.saveTransaction({
        ...transaction,
        status: store.status,
        attempts: store.attempts,
        failureReason: store.failureReason,
        errorType: store.errorType,
      });
    }
  }

  async function submitPayment(values) {
    const store = usePaymentStore.getState();

    if (store.status !== PAYMENT_STATUS.IDLE) {
      return;
    }

    const transaction = {
      id: crypto.randomUUID(),
      amount: Number(values.amount),
      currency: values.currency,
      cardBrand: detectCardBrand(values.cardNumber),
      last4: getCardDigits(values.cardNumber).slice(-4),
      timestamp: new Date().toISOString(),
    };

    const started = store.startPayment(transaction);

    if (!started) return;

    await executePayment(transaction);
  }

  async function retryPayment() {
    const store = usePaymentStore.getState();

    const started = store.startRetry();

    if (!started) return;

    const transaction = usePaymentStore.getState().currentTransaction;

    await executePayment(transaction);
  }

  function resetPayment() {
    usePaymentStore.getState().resetPayment();
  }

  return {
    status,
    attempts,
    currentTransaction,
    failureReason,
    errorType,
    canRetry,
    isProcessing: status === PAYMENT_STATUS.PROCESSING,
    submitPayment,
    retryPayment,
    resetPayment,
  };
}
