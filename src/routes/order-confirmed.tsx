import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/order-confirmed")({
  validateSearch: (search: Record<string, unknown>) => ({
    order: typeof search["order"] === "string" ? search["order"] : "CANY-10248",
  }),
  head: () => ({
    meta: [
      { title: "Order Confirmed — CANY" },
      { name: "description", content: "Your CANY order has been confirmed." },
      { property: "og:title", content: "Order Confirmed — CANY" },
      { property: "og:description", content: "Thank you for shopping with CANY." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: OrderConfirmed,
});

function OrderConfirmed() {
  const { order } = Route.useSearch();
  return (
    <div className="container-cany py-24 text-center">
      <h1 className="text-4xl font-semibold md:text-5xl">Order Confirmed 🎉</h1>
      <p className="mt-4 text-muted-foreground">Thank you for shopping with CANY.</p>
      <p className="mt-6 text-sm">
        Your order number: <span className="font-semibold">#{order}</span>
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/track-order"
          className="rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
        >
          Track Order
        </Link>
        <Link
          to="/shop"
          search={{ q: "", category: "", sort: "featured" }}
          className="rounded-md border border-primary px-6 py-3 text-sm font-semibold"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
