import assert from "node:assert/strict";
import { describe, it } from "node:test";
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
    assert.equal(matchesPaystackPayment(successfulTransaction, expected), true);
  });

  it("does not treat an abandoned transaction as paid", () => {
    assert.equal(matchesPaystackPayment({ ...successfulTransaction, status: "abandoned" }, expected), false);
  });

  it("rejects an amount that differs from the saved order", () => {
    assert.equal(matchesPaystackPayment({ ...successfulTransaction, amount: 12501 }, expected), false);
  });

  it("rejects a currency that differs from the saved order", () => {
    assert.equal(matchesPaystackPayment({ ...successfulTransaction, currency: "ABC" }, expected), false);
  });

  it("rejects a reference that differs from the saved order", () => {
    assert.equal(matchesPaystackPayment({ ...successfulTransaction, reference: "order-another" }, expected), false);
  });
});