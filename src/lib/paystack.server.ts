import { z } from "zod";
import { matchesPaystackPayment } from "./paystack-validation";

const paystackGatewayUrl = "https://connector-gateway.lovable.dev/paystack";

type PaystackEnvelope = {
  status?: unknown;
  message?: unknown;
  data?: unknown;
};

type PaystackRequestOptions = {
  method?: "GET" | "POST";
  body?: Record<string, unknown>;
};

async function paystackRequest(path: string, options: PaystackRequestOptions = {}): Promise<unknown> {
  const lovableApiKey = process.env["LOVABLE_API_KEY"];
  const connectionKey = process.env["PAYSTACK_CONNECTION_KEY"];
  if (!lovableApiKey || !connectionKey) throw new Error("Paystack is not configured.");

  const response = await fetch(`${paystackGatewayUrl}/${path}`, {
    method: options.method ?? "GET",
    headers: {
      Authorization: `Bearer ${lovableApiKey}`,
      "X-Connection-Api-Key": connectionKey,
      "Content-Type": "application/json",
    },
    ...(options.body ? { body: JSON.stringify(options.body) } : {}),
  });

  const responseText = await response.text();
  let payload: PaystackEnvelope | null = null;
  try {
    payload = JSON.parse(responseText) as PaystackEnvelope;
  } catch {
    payload = null;
  }

  if (!response.ok || payload?.status !== true) {
    const message = typeof payload?.message === "string" ? payload.message : responseText || "no response body";
    throw new Error(`Paystack ${path} failed [${response.status}]: ${message}`);
  }

  return payload.data;
}

const verifiedTransactionSchema = z.object({
  id: z.number().int().positive(),
  status: z.string(),
  amount: z.number().int().nonnegative(),
  currency: z.string().length(3),
  reference: z.string().min(1),
});

export type OrderPaymentResult = {
  orderNumber: string | null;
  status: "unknown" | "pending" | "paid" | "failed" | "abandoned";
};

export async function verifyOrderPayment(reference: string): Promise<OrderPaymentResult> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: order, error } = await supabaseAdmin
    .from("cany_orders")
    .select("id, order_number, status, currency, total_subunits, paystack_reference")
    .eq("paystack_reference", reference)
    .maybeSingle();

  if (error) throw new Error(`Could not load order for payment verification: ${error.message}`);
  if (!order) return { orderNumber: null, status: "unknown" };
  if (order.status === "paid") return { orderNumber: order.order_number, status: "paid" };
  if (order.status === "failed" || order.status === "abandoned") {
    return { orderNumber: order.order_number, status: order.status };
  }

  const rawTransaction = await paystackRequest(`transaction/verify/${encodeURIComponent(reference)}`);
  const parsedTransaction = verifiedTransactionSchema.safeParse(rawTransaction);
  if (!parsedTransaction.success) throw new Error("Paystack returned an invalid transaction verification response.");

  const transaction = parsedTransaction.data;
  const matches = matchesPaystackPayment(transaction, {
    amount: Number(order.total_subunits),
    currency: order.currency,
    reference: order.paystack_reference,
  });

  if (!matches && (transaction.status === "failed" || transaction.status === "abandoned")) {
    const { error: updateError } = await supabaseAdmin
      .from("cany_orders")
      .update({ status: transaction.status })
      .eq("id", order.id)
      .eq("status", "pending");
    if (updateError) throw new Error(`Could not update order payment status: ${updateError.message}`);
    return { orderNumber: order.order_number, status: transaction.status };
  }

  if (!matches) return { orderNumber: order.order_number, status: "pending" };

  const { data: updatedOrder, error: updateError } = await supabaseAdmin
    .from("cany_orders")
    .update({
      status: "paid",
      paystack_transaction_id: transaction.id,
      paid_at: new Date().toISOString(),
    })
    .eq("id", order.id)
    .eq("status", "pending")
    .select("order_number")
    .maybeSingle();

  if (updateError) throw new Error(`Could not confirm order payment: ${updateError.message}`);
  if (updatedOrder) return { orderNumber: updatedOrder.order_number, status: "paid" };

  const { data: latestOrder, error: latestError } = await supabaseAdmin
    .from("cany_orders")
    .select("order_number, status")
    .eq("id", order.id)
    .maybeSingle();
  if (latestError) throw new Error(`Could not confirm order payment: ${latestError.message}`);
  return {
    orderNumber: latestOrder?.order_number ?? order.order_number,
    status: latestOrder?.status === "paid" ? "paid" : "pending",
  };
}

export async function initializePaystackTransaction(input: {
  email: string;
  amount: number;
  currency: string;
  reference: string;
  callbackUrl: string;
}): Promise<{ authorizationUrl: string; accessCode: string; reference: string }> {
  const schema = z.object({
    authorization_url: z.string().url(),
    access_code: z.string().min(1),
    reference: z.string().min(1),
  });
  const response = await paystackRequest("transaction/initialize", {
    method: "POST",
    body: {
      email: input.email,
      amount: input.amount,
      currency: input.currency,
      reference: input.reference,
      callback_url: input.callbackUrl,
    },
  });
  const parsed = schema.safeParse(response);
  if (!parsed.success) throw new Error("Paystack returned an invalid checkout response.");
  return {
    authorizationUrl: parsed.data.authorization_url,
    accessCode: parsed.data.access_code,
    reference: parsed.data.reference,
  };
}