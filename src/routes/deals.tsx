import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ProductCard } from "@/components/products/ProductCard";
import { dealProducts } from "@/lib/catalog";

export const Route = createFileRoute("/deals")({
  head: () => ({
    meta: [
      { title: "Special Deals — CANY Baking Equipment" },
      { name: "description", content: "Discounted baking equipment, tools and packaging supplies from CANY." },
      { property: "og:title", content: "Special Deals — CANY" },
      { property: "og:description", content: "Live discounts on baking equipment, tools and packaging." },
    ],
  }),
  component: Deals,
});

const promoEnds = new Date("2026-12-31T23:59:59Z").getTime();

function Deals() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const left = Math.max(0, promoEnds - now);
  const days = Math.floor(left / 86400000);
  const hours = Math.floor((left % 86400000) / 3600000);
  const minutes = Math.floor((left % 3600000) / 60000);
  const seconds = Math.floor((left % 60000) / 1000);

  return (
    <div className="container-cany py-12">
      <h1 className="text-4xl font-semibold md:text-5xl">Special Deals</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        Genuine discounts on equipment, tools and packaging — no inflated prices, no fake countdowns.
      </p>

      <div className="mt-6 inline-flex flex-wrap items-center gap-3 rounded-lg border border-border bg-card px-5 py-3 text-sm">
        <span className="eyebrow">Season promotion ends in</span>
        <span className="font-semibold tabular-nums">
          {days}d {hours}h {minutes}m {seconds}s
        </span>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {dealProducts().map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
