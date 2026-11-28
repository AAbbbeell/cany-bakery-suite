export type PaystackTransactionCheck = {
  status: string;
  amount: number;
  currency: string;
  reference: string;
};

export type ExpectedPaystackPayment = {
  amount: number;
  currency: string;
  reference: string;
};

export function matchesPaystackPayment(
  transaction: PaystackTransactionCheck,
  expected: ExpectedPaystackPayment,
): boolean {
  return (
    transaction.status === "success" &&
    transaction.amount === expected.amount &&
    transaction.currency === expected.currency &&
    transaction.reference === expected.reference
  );
}