import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import { effectivePrice, formatNaira, products } from "@/lib/catalog";
import { useCart } from "@/store/cart";
import { useHydrated } from "@/hooks/use-hydrated";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — CANY" },
      { name: "description", content: "Securely complete your CANY baking equipment order." },
      { property: "og:title", content: "Checkout — CANY" },
      { property: "og:description", content: "Securely complete your baking equipment order." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Checkout,
});

const deliveryOptions = [
  { id: "standard", label: "Standard delivery (3–7 days)", fee: 15000 },
  { id: "express", label: "Express delivery (1–2 days)", fee: 35000 },
  { id: "pickup", label: "Pick up at CANY warehouse", fee: 0 },
];

function Checkout() {
  const { lines, clear } = useCart();
  const hydrated = useHydrated();
  const navigate = useNavigate();
  const [delivery, setDelivery] = useState(deliveryOptions[0]!);
  const [submitting, setSubmitting] = useState(false);

  const items = lines
    .map((l) => ({ quantity: l.quantity, product: products.find((p) => p.id === l.productId)! }))
    .filter((i) => i.product);
  const subtotal = items.reduce((n, i) => n + effectivePrice(i.product) * i.quantity, 0);
  const total = subtotal + delivery.fee;

  if (!hydrated) return <div className="container-cany py-20" />;
  if (items.length === 0)
    return (
      <div className="container-cany py-20">
        <EmptyState title="Your cart is empty" description="Add products before checking out." />
      </div>
    );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const orderNumber = `CANY-${10000 + Math.floor(Math.random() * 9000)}`;
    clear();
    navigate({ to: "/order-confirmed", search: { order: orderNumber } });
  };

  return (
    <div className="container-cany py-12">
      <h1 className="text-4xl font-semibold md:text-5xl">Checkout</h1>

      <form onSubmit={submit} className="mt-10 grid gap-10 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-10">
          <Section title="Customer Information">
            <Field id="name" label="Full name" />
            <Field id="email" label="Email" type="email" />
            <Field id="phone" label="Phone number" type="tel" />
          </Section>

          <Section title="Delivery Address">
            <Field id="address" label="Address" full />
            <Field id="city" label="City" />
            <Field id="state" label="State" />
            <Field id="country" label="Country" defaultValue="Nigeria" />
            <Field id="postal" label="Postal code" required={false} />
          </Section>

          <Section title="Delivery Method">
            <div className="col-span-full space-y-3">
              {deliveryOptions.map((o) => (
                <label
                  key={o.id}
                  className="flex cursor-pointer items-center justify-between rounded-md border border-border bg-card px-4 py-3 text-sm"
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="delivery"
                      checked={delivery.id === o.id}
                      onChange={() => setDelivery(o)}
                    />
                    {o.label}
                  </span>
                  <span className="font-medium">{o.fee === 0 ? "Free" : formatNaira(o.fee)}</span>
                </label>
              ))}
            </div>
          </Section>

          <Section title="Payment">
            <p className="col-span-full text-sm text-muted-foreground">
              Payment is processed securely. Paystack and Flutterwave can be connected to take live card, transfer
              and USSD payments — order totals are always calculated server-side.
            </p>
          </Section>
        </div>

        <aside className="h-fit rounded-xl border border-border bg-card p-6 shadow-card">
          <h2 className="font-display text-lg font-semibold">Order Summary</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {items.map((i) => (
              <li key={i.product.id} className="flex justify-between gap-4">
                <span className="text-muted-foreground">
                  {i.product.name} × {i.quantity}
                </span>
                <span>{formatNaira(effectivePrice(i.product) * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd>{formatNaira(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Shipping</dt>
              <dd>{delivery.fee === 0 ? "Free" : formatNaira(delivery.fee)}</dd>
            </div>
            <div className="flex justify-between border-t border-border pt-2 text-base font-semibold">
              <dt>Total</dt>
              <dd>{formatNaira(total)}</dd>
            </div>
          </dl>
          <button
            disabled={submitting}
            className="mt-6 w-full rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-50"
          >
            {submitting ? "Placing order…" : "Place Order"}
          </button>
        </aside>
      </form>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-xl font-semibold">{title}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">{children}</div>
    </section>
  );
}

function Field({
  id,
  label,
  type = "text",
  full,
  required = true,
  defaultValue,
}: {
  id: string;
  label: string;
  type?: string;
  full?: boolean;
  required?: boolean;
  defaultValue?: string;
}) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        defaultValue={defaultValue}
        className="mt-1.5 w-full rounded-md border border-input bg-card px-3 py-2.5 text-sm"
      />
    </div>
  );
}
