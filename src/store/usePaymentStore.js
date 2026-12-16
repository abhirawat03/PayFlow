import { create } from "zustand";
import { persist } from "zustand/middleware";
import { sanitizeTransaction } from "@/utils/transactionUtils";
import { PAYMENT_STATUS, MAX_PAYMENT_ATTEMPTS } from "@/constants/payment";

const INITIAL_PAYMENT_STATE = {
  status: PAYMENT_STATUS.IDLE,
  currentTransaction: null,
  attempts: 0,
  failureReason: null,
  errorType: null,
};

export const usePaymentStore = create(
  persist(
    (set, get) => ({
      ...INITIAL_PAYMENT_STATE,

      transactions: [],
      selectedTransaction: null,

      startPayment: (transaction) => {
        if (get().status !== PAYMENT_STATUS.IDLE) {
          return false;
        }

        set({
          status: PAYMENT_STATUS.PROCESSING,
          currentTransaction: transaction,
          attempts: 1,
          failureReason: null,
          errorType: null,
        });

        return true;
      },

      startRetry: () => {
        const { status, attempts, currentTransaction } = get();

        const canRetry =
          currentTransaction &&
          (status === PAYMENT_STATUS.FAILED ||
            status === PAYMENT_STATUS.TIMEOUT) &&
          attempts < MAX_PAYMENT_ATTEMPTS;

        if (!canRetry) return false;

        set({
          status: PAYMENT_STATUS.PROCESSING,
          attempts: attempts + 1,
          failureReason: null,
          errorType: null,
        });

        return true;
      },

      setSuccess: () =>
        set({
          status: PAYMENT_STATUS.SUCCESS,
          failureReason: null,
          errorType: null,
        }),

      setFailure: (reason, errorType = "gateway") =>
        set({
          status: PAYMENT_STATUS.FAILED,
          failureReason: reason,
          errorType,
        }),

      setTimeout: () =>
        set({
          status: PAYMENT_STATUS.TIMEOUT,
          failureReason: "The payment request timed out.",
          errorType: "timeout",
        }),

      resetPayment: () => {
        if (get().status === PAYMENT_STATUS.PROCESSING) {
          return;
        }

        set({ ...INITIAL_PAYMENT_STATE });
      },

      saveTransaction: (transaction) =>
        set((state) => ({
          transactions: [
            sanitizeTransaction(transaction),
            ...state.transactions.filter((item) => item.id !== transaction.id),
          ],
        })),

      selectTransaction: (transaction) =>
        set({
          selectedTransaction: transaction,
        }),

      clearSelectedTransaction: () =>
        set({
          selectedTransaction: null,
        }),
    }),

    {
      name: "payflow-transactions",

      partialize: (state) => ({
        transactions: state.transactions.map(sanitizeTransaction),
      }),
    },
  ),
);
