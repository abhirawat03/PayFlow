export function validateCardholderName(value = "") {
  const name = value.trim();

  if (!name) {
    return "Cardholder name is required.";
  }

  if (name.length < 2) {
    return "Enter a valid cardholder name.";
  }

  if (!/^[\p{L}\p{M}]+(?:[ .'-][\p{L}\p{M}]+)*\.?$/u.test(name)) {
    return "Enter a valid name without numbers or special symbols.";
  }

  return "";
}

export function formatAmount(value = "") {
  if (!/^\d*\.?\d{0,2}$/.test(value)) {
    return null;
  }

  return value;
}

export function validateAmount(value = "") {
  if (!value.trim()) {
    return "Payment amount is required.";
  }

  if (!/^(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/.test(value)) {
    return "Enter a valid amount with up to two decimal places.";
  }

  const amount = Number(value);

  if (!Number.isFinite(amount)) {
    return "Enter a valid payment amount.";
  }

  if (amount <= 0) {
    return "Payment amount must be greater than zero.";
  }

  return "";
}

export const SUPPORTED_CURRENCIES = ["INR", "USD"];

export function validateCurrency(value = "") {
  if (!SUPPORTED_CURRENCIES.includes(value)) {
    return "Select a valid currency.";
  }

  return "";
}