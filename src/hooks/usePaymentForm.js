import { useState } from "react";

import {
  detectCardBrand,
  getCvvLength,
  formatCardNumber,
  formatExpiryDate,
  formatCvv,
  validateCardNumber,
  validateExpiryDate,
  validateCvv,
  isCardNumberPotentiallyValid,
} from "@/utils/cardUtils";

import {
  formatAmount,
  validateCardholderName,
  validateAmount,
  validateCurrency,
} from "@/utils/paymentUtils";

const INITIAL_VALUES = {
  cardholderName: "",
  cardNumber: "",
  expiryDate: "",
  cvv: "",
  amount: "",
  currency: "INR",
};

export function usePaymentForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState({});

  const cardBrand = detectCardBrand(values.cardNumber);
  const cvvLength = getCvvLength(values.cardNumber);

  const errors = {
    cardholderName: validateCardholderName(values.cardholderName),

    cardNumber: validateCardNumber(values.cardNumber),

    expiryDate: validateExpiryDate(values.expiryDate),

    cvv: validateCvv(values.cvv, values.cardNumber),

    amount: validateAmount(values.amount),

    currency: validateCurrency(values.currency),
  };

  const isValid = Object.values(errors).every((error) => error === "");

  function handleChange(name, value) {
    setValues((previous) => {
      const next = { ...previous };

      switch (name) {
        case "cardNumber":
          next.cardNumber = formatCardNumber(value);

          next.cvv = formatCvv(previous.cvv, next.cardNumber);
          break;

        case "expiryDate":
          next.expiryDate = formatExpiryDate(value);
          break;

        case "cvv":
          next.cvv = formatCvv(value, previous.cardNumber);
          break;

        case "amount": {
          const formatted = formatAmount(value);

          if (formatted !== null) {
            next.amount = formatted;
          }

          break;
        }

        default:
          next[name] = value;
      }

      return next;
    });
  }

  function handleBlur(name) {
    setTouched((previous) => ({
      ...previous,
      [name]: true,
    }));
  }

  function getFieldError(name) {
    if (touched[name]) {
      return errors[name];
    }

    const value = values[name];

    if (!value) return "";

    switch (name) {
      case "cardNumber":
        return !isCardNumberPotentiallyValid(value) ? errors[name] : "";

      case "expiryDate": {
        const month = Number(value.slice(0, 2));

        if (value.length >= 2 && (month < 1 || month > 12)) {
          return "Enter a valid expiry month.";
        }

        return value.length === 5 ? errors[name] : "";
      }

      case "cvv":
        return value.length === cvvLength ? errors[name] : "";

      case "cardholderName":
        return /\d|[^\p{L}\p{M} .'-]/u.test(value) ? errors[name] : "";

      case "amount":
        return errors[name];

      case "currency":
        return errors[name];

      default:
        return "";
    }
  }

  function touchAllFields() {
    setTouched(
      Object.fromEntries(
        Object.keys(INITIAL_VALUES).map((name) => [name, true]),
      ),
    );
  }

  function resetForm() {
    setValues({ ...INITIAL_VALUES });
    setTouched({});
  }

  return {
    values,
    errors,
    touched,
    isValid,
    cardBrand,
    cvvLength,
    handleChange,
    handleBlur,
    getFieldError,
    touchAllFields,
    resetForm,
  };
}
