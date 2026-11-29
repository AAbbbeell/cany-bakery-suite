import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertCircle, CheckCircle2, CircleHelp, LoaderCircle } from "lucide-react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { verifyCheckoutPayment } from "@/lib/paystack.functions";
import { useCart } from "@/store/cart";

export const Route = createFileRoute("/order-confirmed")({
  validateSearch: (search: Record<string, unknown>) => {
    const reference =
      typeof search["reference"] === "string"
        ? search["reference"]
        : typeof search["trxref"] === "string"
          ? search["trxref"]
          : "";
    return { reference: reference.length <= 80 ? reference : "" };
  },
  loaderDeps: ({ search }) => ({ reference: search.reference }),
  loader: ({ deps }) =>
    deps.reference
      ? verifyCheckoutPayment({ data: { reference: deps.reference } })
      : { orderNumber: null, status: "unknown" as const },
  head: () => ({
    meta: [
      { title: "Order Confirmed — CANY" },
      { name: "description", content: "Check the payment status of your CANY order." },
      { property: "og:title", content: "CANY Order Status" },
      { property: "og:description", content: "Check the payment status of your CANY order." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: OrderConfirmed,
});

function OrderConfirmed() {
  const { orderNumber, status } = Route.useLoaderData();
  const clearCart = useCart((state) => state.clear);

  useEffect(() => {
    if (status === "paid") clearCart();
  }, [clearCart, status]);

  const isPaid = status === "paid";
  const title =
    status === "paid"
      ? "Order confirmed"
      : status === "pending"
        ? "Payment processing"
        : status === "failed" || status === "abandoned"
          ? "Payment not completed"
          : status === "verification_error"
            ? "Payment status unavailable"
            : "Order not confirmed";
  const description =
    status === "paid"
      ? "Thank you for shopping with CANY. Your payment has been confirmed."
      : status === "pending"
        ? "Your payment is still processing. This order is not confirmed yet."
        : status === "failed" || status === "abandoned"
          ? "The payment was not completed. Your cart is still available."
          : status === "verification_error"
            ? "We couldn't check your payment right now. Please try again shortly."
            : "We couldn't find a confirmed payment for this order.";

  const StatusIcon =
    status === "paid"
      ? CheckCircle2
      : status === "pending"
        ? LoaderCircle
        : status === "verification_error"
          ? AlertCircle
          : CircleHelp;

  return (
    <div className="container-cany py-24 text-center">
      <StatusIcon
        aria-hidden="true"
        className={`mx-auto size-12 ${isPaid ? "text-[var(--success)]" : "text-muted-foreground"} ${status === "pending" ? "animate-spin" : ""}`}
      />
      <h1 className="mt-6 text-4xl font-semibold md:text-5xl">{title}</h1>
      <p className="mx-auto mt-4 max-w-xl text-muted-foreground">{description}</p>
      {orderNumber && (
        <p className="mt-6 text-sm">
          Order number: <span className="font-semibold">#{orderNumber}</span>
        </p>
      )}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {isPaid ? (
          <Button asChild>
            <Link to="/track-order">Track Order</Link>
          </Button>
        ) : status === "pending" || status === "verification_error" ? (
          <Button onClick={() => window.location.reload()}>Check payment again</Button>
        ) : null}
        <Button asChild variant="outline">
          <Link to="/shop" search={{ q: "", category: "", sort: "featured" }}>
            Continue Shopping
          </Link>
        </Button>
      </div>
    </div>
  );
}
