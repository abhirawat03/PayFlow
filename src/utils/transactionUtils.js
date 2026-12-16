export function sanitizeTransaction(transaction) {
  return {
    id: transaction.id,
    amount: transaction.amount,
    currency: transaction.currency,
    cardBrand: transaction.cardBrand,
    last4: transaction.last4,
    timestamp: transaction.timestamp,
    status: transaction.status,
    attempts: transaction.attempts,
    failureReason: transaction.failureReason ?? null,
    errorType: transaction.errorType ?? null,
  };
}