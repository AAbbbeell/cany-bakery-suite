import { createFileRoute, Link } from "@tanstack/react-router";
import { Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/ui/EmptyState";
import { effectivePrice, formatNaira, products } from "@/lib/catalog";
import { useCart } from "@/store/cart";
import { useHydrated } from "@/hooks/use-hydrated";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — CANY" },
      { name: "description", content: "Review the baking equipment and supplies in your CANY cart." },
      { property: "og:title", content: "Your Cart — CANY" },
      { property: "og:description", content: "Review your baking equipment order before checkout." },
    ],
  }),
  component: CartPage,
});

export const DELIVERY_FEE = 15000;

function CartPage() {
  const { lines, setQuantity, remove } = useCart();
  const hydrated = useHydrated();
  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState(0);

  const items = lines
    .map((l) => ({ line: l, product: products.find((p) => p.id === l.productId) }))
    .filter((i): i is { line: typeof lines[number]; product: (typeof products)[number] } => Boolean(i.product));

  const subtotal = items.reduce((n, i) => n + effectivePrice(i.product) * i.line.quantity, 0);
  const delivery = subtotal > 0 ? DELIVERY_FEE : 0;
  const total = Math.max(0, subtotal + delivery - discount);

  if (!hydrated) return <div className="container-cany py-20" />;

  return (
    <div className="container-cany py-12">
      <h1 className="text-4xl font-semibold md:text-5xl">Your Cart</h1>

      {items.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            title="Your cart is empty"
            description="Browse equipment, tools and packaging to get started."
            action={
              <Link
                to="/shop"
                search={{ q: "", category: "", sort: "featured" }}
                className="rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
              >
                Continue Shopping
              </Link>
            }
          />
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_22rem]">
          <ul className="divide-y divide-border rounded-xl border border-border bg-card">
            {items.map(({ line, product }) => (
              <li key={product.id} className="flex gap-4 p-4">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  loading="lazy"
                  className="size-24 shrink-0 rounded-md object-cover"
                />
                <div className="flex-1">
                  <Link to="/product/$slug" params={{ slug: product.slug }} className="text-sm font-semibold">
                    {product.name}
                  </Link>
                  <p className="mt-1 text-sm text-muted-foreground">{formatNaira(effectivePrice(product))}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <label htmlFor={`qty-${product.id}`} className="sr-only">
                      Quantity for {product.name}
                    </label>
                    <input
                      id={`qty-${product.id}`}
                      type="number"
                      min={1}
                      value={line.quantity}
                      onChange={(e) => setQuantity(product.id, Number(e.target.value))}
                      className="w-16 rounded-md border border-input bg-background px-2 py-1 text-sm"
                    />
                    <button
                      onClick={() => remove(product.id)}
                      className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="size-3.5" /> Remove
                    </button>
                  </div>
                </div>
                <p className="text-sm font-semibold">{formatNaira(effectivePrice(product) * line.quantity)}</p>
              </li>
            ))}
          </ul>

          <aside className="h-fit rounded-xl border border-border bg-card p-6 shadow-card">
            <h2 className="font-display text-lg font-semibold">Order Summary</h2>
            <dl className="mt-5 space-y-3 text-sm">
              <Row label="Subtotal" value={formatNaira(subtotal)} />
              <Row label="Delivery" value={formatNaira(delivery)} />
              {discount > 0 && <Row label="Discount" value={`- ${formatNaira(discount)}`} />}
              <div className="border-t border-border pt-3">
                <Row label="Total" value={formatNaira(total)} strong />
              </div>
            </dl>

            <form
              className="mt-5 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (code.trim().toUpperCase() === "CANY10") {
                  setDiscount(Math.round(subtotal * 0.1));
                  toast.success("Promo code applied");
                } else {
                  toast.error("That promo code isn't valid.");
                }
              }}
            >
              <label htmlFor="promo" className="sr-only">
                Promotional code
              </label>
              <input
                id="promo"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Promo code"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
              <button className="rounded-md border border-input px-3 py-2 text-sm font-medium">Apply</button>
            </form>

            <Link
              to="/checkout"
              className="mt-5 block rounded-md bg-primary px-6 py-3 text-center text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
              Proceed to Checkout
            </Link>
            <Link
              to="/shop"
              search={{ q: "", category: "", sort: "featured" }}
              className="mt-3 block text-center text-sm text-muted-foreground hover:text-foreground"
            >
              Continue Shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex justify-between ${strong ? "text-base font-semibold" : ""}`}>
      <dt className={strong ? "" : "text-muted-foreground"}>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}
