import { CreditCard, LockKeyhole } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import CardInput from "@/components/CardInput";
import FieldError from "@/components/FieldError";

import { formatCurrency } from "@/utils/formatCurrency";

function PaymentForm({ form, onSubmit }) {
  const {
    values,
    isValid,
    cardBrand,
    cvvLength,
    handleChange,
    handleBlur,
    getFieldError,
    touchAllFields,
  } = form;

  const nameError = getFieldError("cardholderName");
  const cardError = getFieldError("cardNumber");
  const expiryError = getFieldError("expiryDate");
  const cvvError = getFieldError("cvv");
  const amountError = getFieldError("amount");
  const currencyError = getFieldError("currency");

  function handleSubmit(event) {
    event.preventDefault();

    touchAllFields();

    if (!isValid) return;

    onSubmit?.({
      ...values,
      cardholderName: values.cardholderName.trim(),
      amount: Number(values.amount),
    });
  }

  return (
    <Card className="gap-5 shadow-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl">
            Payment details
          </CardTitle>

          <CreditCard
            size={20}
            className="text-muted-foreground"
            aria-hidden="true"
          />
        </div>

        <CardDescription>
          Fill in your card information below.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          className="space-y-5"
          onSubmit={handleSubmit}
          noValidate
          autoComplete="off"
        >
          <Separator />

          {/* Cardholder name */}
          <div className="space-y-2">
            <Label htmlFor="cardholderName">
              Cardholder name
            </Label>

            <Input
              id="cardholderName"
              name="cardholderName"
              placeholder="Name on card"
              value={values.cardholderName}
              onChange={(event) =>
                handleChange(
                  "cardholderName",
                  event.target.value
                )
              }
              onBlur={() =>
                handleBlur("cardholderName")
              }
              aria-invalid={Boolean(nameError)}
              aria-describedby={
                nameError
                  ? "cardholderName-error"
                  : undefined
              }
              className="h-11"
            />

            <FieldError
              id="cardholderName-error"
              error={nameError}
            />
          </div>

          {/* Card number */}
          <CardInput
            value={values.cardNumber}
            brand={cardBrand}
            error={cardError}
            onChange={(value) =>
              handleChange("cardNumber", value)
            }
            onBlur={() => handleBlur("cardNumber")}
          />

          {/* Expiry date and CVV */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="expiryDate">
                Expiry date
              </Label>

              <Input
                id="expiryDate"
                name="expiryDate"
                placeholder="MM/YY"
                inputMode="numeric"
                value={values.expiryDate}
                onChange={(event) =>
                  handleChange(
                    "expiryDate",
                    event.target.value
                  )
                }
                onBlur={() =>
                  handleBlur("expiryDate")
                }
                aria-invalid={Boolean(expiryError)}
                aria-describedby={
                  expiryError
                    ? "expiryDate-error"
                    : undefined
                }
                className="h-11"
              />

              <FieldError
                id="expiryDate-error"
                error={expiryError}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cvv">CVV</Label>

              <Input
                id="cvv"
                name="cvv"
                type="password"
                inputMode="numeric"
                placeholder={"•".repeat(cvvLength)}
                value={values.cvv}
                onChange={(event) =>
                  handleChange(
                    "cvv",
                    event.target.value
                  )
                }
                onBlur={() => handleBlur("cvv")}
                aria-invalid={Boolean(cvvError)}
                aria-describedby={
                  cvvError
                    ? "cvv-error"
                    : undefined
                }
                className="h-11"
              />

              <FieldError
                id="cvv-error"
                error={cvvError}
              />
            </div>
          </div>

          {/* Amount and currency */}
          <div className="space-y-2">
            <Label htmlFor="amount">
              Payment amount
            </Label>

            <div className="flex gap-2">
              <Select
                value={values.currency}
                onValueChange={(value) =>
                  handleChange("currency", value)
                }
              >
                <SelectTrigger
                  aria-label="Payment currency"
                  aria-invalid={Boolean(currencyError)}
                  aria-describedby={
                    currencyError
                      ? "currency-error"
                      : undefined
                  }
                  className="h-11! w-24 shrink-0 sm:w-28"
                >
                  <SelectValue />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="INR">
                    INR (₹)
                  </SelectItem>

                  <SelectItem value="USD">
                    USD ($)
                  </SelectItem>
                </SelectContent>
              </Select>

              <Input
                id="amount"
                name="amount"
                type="text"
                inputMode="decimal"
                placeholder="0.00"
                value={values.amount}
                onChange={(event) =>
                  handleChange(
                    "amount",
                    event.target.value
                  )
                }
                onBlur={() => handleBlur("amount")}
                aria-invalid={Boolean(amountError)}
                aria-describedby={
                  amountError
                    ? "amount-error"
                    : undefined
                }
                className="h-11 min-w-0"
              />
            </div>

            <FieldError
              id="amount-error"
              error={amountError}
            />

            <FieldError
              id="currency-error"
              error={currencyError}
            />
          </div>

          {/* Pay button */}
          <Button
            type="submit"
            disabled={!isValid}
            className="h-12 w-full text-base"
          >
            <LockKeyhole
              size={17}
              aria-hidden="true"
            />

            {values.amount && !form.errors.amount
              ? `Pay ${formatCurrency(
                  values.amount,
                  values.currency
                )}`
              : "Pay now"}
          </Button>

          <p className="text-center text-xs text-muted-foreground">
            For demonstration purposes only. Use test card details. No real payments are processed.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}

export default PaymentForm;