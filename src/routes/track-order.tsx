import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/track-order")({
  head: () => ({
    meta: [
      { title: "Track Your Order — CANY" },
      { name: "description", content: "Track your CANY order with your order number and email or phone number." },
      { property: "og:title", content: "Track Your Order — CANY" },
      { property: "og:description", content: "See exactly where your baking equipment order is." },
    ],
  }),
  component: TrackOrder,
});

const stages = [
  { label: "Order Placed", date: "12 Aug 2026", time: "09:12", text: "We received your order." },
  { label: "Confirmed", date: "12 Aug 2026", time: "10:40", text: "Payment confirmed and order accepted." },
  { label: "Processing", date: "13 Aug 2026", time: "08:05", text: "Items picked and quality checked." },
  { label: "Shipped", date: "14 Aug 2026", time: "16:20", text: "Dispatched with our logistics partner." },
  { label: "Delivered", date: "—", time: "—", text: "Pending delivery confirmation." },
];

function TrackOrder() {
  const [shown, setShown] = useState(false);

  return (
    <div className="container-cany py-12">
      <h1 className="text-4xl font-semibold md:text-5xl">Track Your Order</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        Enter your order number with the email or phone number used at checkout.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setShown(true);
        }}
        className="mt-8 grid max-w-2xl gap-4 sm:grid-cols-[1fr_1fr_auto]"
      >
        <div>
          <label htmlFor="order-number" className="text-sm font-medium">
            Order number
          </label>
          <input
            id="order-number"
            required
            placeholder="CANY-10248"
            className="mt-1.5 w-full rounded-md border border-input bg-card px-3 py-2.5 text-sm"
          />
        </div>
        <div>
          <label htmlFor="order-contact" className="text-sm font-medium">
            Email or phone
          </label>
          <input
            id="order-contact"
            required
            className="mt-1.5 w-full rounded-md border border-input bg-card px-3 py-2.5 text-sm"
          />
        </div>
        <button className="self-end rounded-md bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground">
          Track
        </button>
      </form>

      {shown && (
        <ol className="mt-12 max-w-2xl space-y-6 border-l border-border pl-6">
          {stages.map((s, i) => (
            <li key={s.label} className="relative">
              <span
                className={`absolute -left-[31px] top-1.5 size-3 rounded-full ${
                  i < 4 ? "bg-accent" : "bg-border"
                }`}
                aria-hidden
              />
              <h2 className="font-sans text-sm font-semibold">{s.label}</h2>
              <p className="text-xs text-muted-foreground">
                {s.date} · {s.time}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
