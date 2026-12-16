
import { useEffect, useRef } from "react";

import Header from "@/components/Header";
import PaymentForm from "@/components/PaymentForm";
import CardPreview from "@/components/CardPreview";
import PaymentSummary from "@/components/PaymentSummary";
import DemoNotice from "@/components/DemoNotice";
import StatusScreen from "@/components/StatusScreen";
import TransactionHistory from "@/components/TransactionHistory";
import TransactionDetails from "@/components/TransactionDetails";

import { usePaymentForm } from "@/hooks/usePaymentForm";
import { usePayment } from "@/hooks/usePayment";
import { usePaymentStore } from "@/store/usePaymentStore";

import { PAYMENT_STATUS } from "@/constants/payment";

function App() {
  const form = usePaymentForm();
  const payment = usePayment();

  const transactions = usePaymentStore(
    (state) => state.transactions
  );

  const selectedTransaction = usePaymentStore(
    (state) => state.selectedTransaction
  );

  const selectTransaction = usePaymentStore(
    (state) => state.selectTransaction
  );

  const clearSelectedTransaction = usePaymentStore(
    (state) => state.clearSelectedTransaction
  );

  const statusRef = useRef(null);
  const previousStatusRef = useRef(PAYMENT_STATUS.IDLE);

  const isIdle = payment.status === PAYMENT_STATUS.IDLE;

  useEffect(() => {
    if (previousStatusRef.current === payment.status) {
      return;
    }

    previousStatusRef.current = payment.status;

    if (payment.status === PAYMENT_STATUS.IDLE) {
      document.getElementById("cardholderName")?.focus();
    } else {
      statusRef.current?.focus();
    }
  }, [payment.status]);

  function handleNewPayment() {
    if (payment.isProcessing) return;

    form.resetForm();
    payment.resetPayment();
  }

  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Payment gateway / Checkout
          </p>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Complete your payment
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Enter your card details to make a simulated payment.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
          <div className="order-2 min-w-0 lg:order-1 lg:row-span-2">
            {isIdle ? (
              <PaymentForm
                form={form}
                onSubmit={payment.submitPayment}
              />
            ) : (
              <div
                ref={statusRef}
                tabIndex={-1}
                role="region"
                aria-label="Payment status"
                className="rounded-xl focus:outline-none"
              >
                <StatusScreen
                  payment={payment}
                  onNewPayment={handleNewPayment}
                />
              </div>
            )}
          </div>

          <div className="order-1 min-w-0 lg:order-2">
            <CardPreview
              cardholderName={form.values.cardholderName}
              cardNumber={form.values.cardNumber}
              expiryDate={form.values.expiryDate}
              brand={form.cardBrand}
            />
          </div>

          <div className="order-3 min-w-0 space-y-6">
            <PaymentSummary
              amount={
                isIdle
                  ? form.errors.amount
                    ? ""
                    : form.values.amount
                  : payment.currentTransaction?.amount
              }
              currency={
                isIdle
                  ? form.values.currency
                  : payment.currentTransaction?.currency
              }
            />

            <DemoNotice />
          </div>
        </div>

        <div className="mt-8">
          <TransactionHistory
            transactions={transactions}
            onSelectTransaction={selectTransaction}
          />
        </div>
      </main>

      <TransactionDetails
        transaction={selectedTransaction}
        onClose={clearSelectedTransaction}
      />

      <footer className="border-t bg-background px-4 py-5 text-center">
        <p className="text-xs text-muted-foreground">
          PayFlow · Payment Gateway Simulator
        </p>
      </footer>
    </div>
  );
}

export default App;
