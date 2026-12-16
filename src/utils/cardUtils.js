import valid from "card-validator";

export const SUPPORTED_BRANDS = ["visa", "mastercard", "american-express"];

export function getCardDigits(value = "") {
  return value.replace(/\D/g, "");
}

export function getCardInfo(cardNumber = "") {
  const result = valid.number(getCardDigits(cardNumber));

  const card = result.card;

  if (!card || !SUPPORTED_BRANDS.includes(card.type)) {
    return null;
  }

  return card;
}

export function detectCardBrand(cardNumber = "") {
  const card = getCardInfo(cardNumber);

  if (!card) return "unknown";

  return card.type === "american-express" ? "amex" : card.type;
}

export function getCvvLength(cardNumber = "") {
  return getCardInfo(cardNumber)?.code.size ?? 3;
}

export function getMaxCardLength(cardNumber = "") {
  const card = getCardInfo(cardNumber);

  return card ? Math.max(...card.lengths) : 19;
}

export function formatCardNumber(value = "") {
  const digits = getCardDigits(value);

  const maxLength = getMaxCardLength(digits);

  const limitedDigits = digits.slice(0, maxLength);

  return limitedDigits.match(/.{1,4}/g)?.join(" ") ?? "";
}

export function validateCardNumber(value = "") {
  const digits = getCardDigits(value);

  if (!digits) {
    return "Card number is required.";
  }

  const result = valid.number(digits);

  if (!result.card) {
    return result.isPotentiallyValid
      ? "Enter a complete card number."
      : "Invalid card number.";
  }

  if (!SUPPORTED_BRANDS.includes(result.card.type)) {
    return "Only Visa, Mastercard and American Express are supported.";
  }

  if (!result.card.lengths.includes(digits.length)) {
    return `Card number must contain ${result.card.lengths.join(
      " or "
    )} digits.`;
  }

  if (!result.isValid) {
    return "Invalid card number.";
  }

  return "";
}

export function formatExpiryDate(value = "") {
  const digits = value.replace(/\D/g, "").slice(0, 4);

  if (digits.length <= 2) {
    return digits;
  }

  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export function validateExpiryDate(value = "") {
  if (!value.trim()) {
    return "Expiry date is required.";
  }

  if (!/^\d{2}\/\d{2}$/.test(value)) {
    return "Enter expiry date in MM/YY format.";
  }

  const [month] = value.split("/");

  if (Number(month) < 1 || Number(month) > 12) {
    return "Enter a valid expiry month.";
  }

  const result = valid.expirationDate(value, 99);

  if (!result.isValid) {
    return "Enter a valid, unexpired date.";
  }

  return "";
}

export function formatCvv(value = "", cardNumber = "") {
  const maxLength = getCvvLength(cardNumber);

  return getCardDigits(value).slice(0, maxLength);
}

export function validateCvv(value = "", cardNumber = "") {
  if (!value.trim()) {
    return "CVV is required.";
  }

  const requiredLength = getCvvLength(cardNumber);

  const result = valid.cvv(value, requiredLength);

  if (!result.isValid) {
    return `CVV must contain ${requiredLength} digits.`;
  }

  return "";
}

export function isCardNumberPotentiallyValid(value = "") {
  const digits = getCardDigits(value);

  if (!digits) return true;

  const result = valid.number(digits);

  if (
    result.card &&
    !SUPPORTED_BRANDS.includes(result.card.type)
  ) {
    return false;
  }

  return result.isPotentiallyValid;
}