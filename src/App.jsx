import { useState } from "react";

import Header from "@/components/Header";
import PaymentForm from "@/components/PaymentForm";
import CardPreview from "@/components/CardPreview";
import PaymentSummary from "@/components/PaymentSummary";
import DemoNotice from "@/components/DemoNotice";
import TransactionHistory from "@/components/TransactionHistory";
import TransactionDetails from "@/components/TransactionDetails";
import { usePaymentForm } from "@/hooks/usePaymentForm";

function App() {
  const [selectedTransaction, setSelectedTransaction] =
    useState(null);

  const form = usePaymentForm();

  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {/* Page heading */}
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

        {/* Payment section */}
        {/* Payment section */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">

          <div className="order-2 min-w-0 lg:order-1 lg:row-span-2">
            <PaymentForm form={form} />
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
              amount={form.values.amount}
              currency={form.values.currency}
            />

            <DemoNotice />
          </div>

        </div>

        {/* Transaction history */}
        <div className="mt-8">
          <TransactionHistory
            onSelectTransaction={setSelectedTransaction}
          />
        </div>
      </main>

      {/* Transaction details dialog */}
      <TransactionDetails
        transaction={selectedTransaction}
        onClose={() => setSelectedTransaction(null)}
      />

      {/* Footer */}
      <footer className="border-t bg-background px-4 py-5 text-center">
        <p className="text-xs text-muted-foreground">
          PayFlow · Payment Gateway Simulator
        </p>
      </footer>
    </div>
  );
}

export default App;