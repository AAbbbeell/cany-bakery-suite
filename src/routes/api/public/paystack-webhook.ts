import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const paystackEventSchema = z.object({
  event: z.string(),
  data: z.object({ reference: z.string().min(1).max(100) }).passthrough(),
});

export const Route = createFileRoute("/api/public/paystack-webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let payload: unknown;
        try {
          payload = await request.json();
        } catch {
          return new Response("ok");
        }

        const parsed = paystackEventSchema.safeParse(payload);
        if (!parsed.success || parsed.data.event !== "charge.success") return new Response("ok");

        try {
          const { verifyOrderPayment } = await import("@/lib/paystack.server");
          await verifyOrderPayment(parsed.data.data.reference);
          return new Response("ok");
        } catch (error) {
          console.error("Paystack webhook payment verification failed", error);
          return new Response("Payment verification failed", { status: 500 });
        }
      },
    },
  },
});