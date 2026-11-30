import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { verifyOrderPayment } from "./paystack.server";

const paymentReferenceSchema = z.string().regex(/^order-[A-Za-z0-9-]{8,64}$/).max(80);

export const verifyCheckoutPayment = createServerFn({ method: "GET" })
  .inputValidator((input: { reference: string }) => ({
    reference: paymentReferenceSchema.parse(input.reference),
  }))
  .handler(async ({ data }) => {
    try {
      return await verifyOrderPayment(data.reference);
    } catch (error) {
      console.error("Could not verify Paystack payment", error);
      return { orderNumber: null, status: "verification_error" as const };
    }
  });