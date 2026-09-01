import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { ProductCard } from "@/components/products/ProductCard";
import { bakeryBundles, effectivePrice, formatNaira, products } from "@/lib/catalog";
import { useCart } from "@/store/cart";

export const Route = createFileRoute("/build-your-bakery")({
  head: () => ({
    meta: [
      { title: "Build Your Bakery — Curated Equipment Bundles | CANY" },
      {
        name: "description",
        content:
          "Tell us what you're building and get a curated CANY equipment bundle for cakes, bread, pastry or home baking.",
      },
      { property: "og:title", content: "Build Your Bakery — CANY" },
      { property: "og:description", content: "Curated equipment bundles for every kind of baking business." },
    ],
  }),
  component: BuildYourBakery,
});

function BuildYourBakery() {
  const [active, setActive] = useState(bakeryBundles[0]!.slug);
  const add = useCart((s) => s.add);
  const bundle = bakeryBundles.find((b) => b.slug === active)!;
  const items = bundle.productIds.map((id) => products.find((p) => p.id === id)!).filter(Boolean);
  const total = items.reduce((n, p) => n + effectivePrice(p), 0);

  return (
    <div className="container-cany py-12">
      <h1 className="text-4xl font-semibold md:text-5xl">Build Your Bakery</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        Not sure what equipment you need? Tell us what you're building.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {bakeryBundles.map((b) => (
          <button
            key={b.slug}
            id={b.slug}
            onClick={() => setActive(b.slug)}
            className={`rounded-full border px-5 py-2.5 text-sm font-medium transition ${
              active === b.slug ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"
            }`}
          >
            {b.title}
          </button>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-card p-6">
        <div>
          <h2 className="font-display text-xl font-semibold">{bundle.title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{bundle.blurb}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">Bundle total</p>
          <p className="text-xl font-semibold">{formatNaira(total)}</p>
          <button
            onClick={() => {
              items.filter((p) => !p.requiresQuote && p.stock > 0).forEach((p) => add(p.id));
              toast.success("Bundle added to cart");
            }}
            className="mt-3 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            Add bundle to cart
          </button>
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
