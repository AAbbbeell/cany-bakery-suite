import { describe, expect, it } from "bun:test";
import { matchesPaystackPayment } from "./paystack-validation";

const expected = { amount: 12500, currency: "XYZ", reference: "order-54f932" };
const successfulTransaction = {
  status: "success",
  amount: 12500,
  currency: "XYZ",
  reference: "order-54f932",
};

describe("matchesPaystackPayment", () => {
  it("accepts only a successful transaction matching amount, currency, and reference", () => {
    expect(matchesPaystackPayment(successfulTransaction, expected)).toBe(true);
  });

  it("does not treat an abandoned transaction as paid", () => {
    expect(matchesPaystackPayment({ ...successfulTransaction, status: "abandoned" }, expected)).toBe(false);
  });

  it("rejects an amount that differs from the saved order", () => {
    expect(matchesPaystackPayment({ ...successfulTransaction, amount: 12501 }, expected)).toBe(false);
  });

  it("rejects a currency that differs from the saved order", () => {
    expect(matchesPaystackPayment({ ...successfulTransaction, currency: "ABC" }, expected)).toBe(false);
  });

  it("rejects a reference that differs from the saved order", () => {
    expect(matchesPaystackPayment({ ...successfulTransaction, reference: "order-another" }, expected)).toBe(false);
  });
});