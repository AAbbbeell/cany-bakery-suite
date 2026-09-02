import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ProductCard } from "@/components/products/ProductCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { categories, effectivePrice, products } from "@/lib/catalog";

type ShopSearch = { q: string; category: string; sort: string };

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): ShopSearch => ({
    q: typeof search["q"] === "string" ? search["q"] : "",
    category: typeof search["category"] === "string" ? search["category"] : "",
    sort: typeof search["sort"] === "string" ? search["sort"] : "featured",
  }),
  head: () => ({
    meta: [
      { title: "Shop CANY — Baking Equipment, Tools & Packaging" },
      {
        name: "description",
        content:
          "Browse professional baking equipment, tools, accessories and packaging supplies. Filter by category, price, availability and rating.",
      },
      { property: "og:title", content: "Shop CANY" },
      { property: "og:description", content: "Professional baking equipment, tools, accessories and packaging." },
    ],
  }),
  component: Shop,
});

const sorts = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Best Rated" },
  { value: "best-selling", label: "Best Selling" },
];

function Shop() {
  const { q, category, sort } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [inStockOnly, setInStockOnly] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(3500000);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const term = q.trim().toLowerCase();
  let list = products.filter((p) => {
    if (category && p.categorySlug !== category) return false;
    if (inStockOnly && p.stock === 0) return false;
    if (p.rating < minRating) return false;
    if (effectivePrice(p) > maxPrice) return false;
    if (term && ![p.name, p.sku, p.brand, p.categorySlug].some((f) => f.toLowerCase().includes(term))) return false;
    return true;
  });

  list = [...list].sort((a, b) => {
    if (sort === "price-asc") return effectivePrice(a) - effectivePrice(b);
    if (sort === "price-desc") return effectivePrice(b) - effectivePrice(a);
    if (sort === "rating") return b.rating - a.rating;
    if (sort === "best-selling") return b.reviewCount - a.reviewCount;
    if (sort === "newest") return b.createdAt.localeCompare(a.createdAt);
    return Number(!!b.isFeatured) - Number(!!a.isFeatured);
  });

  const update = (patch: Partial<ShopSearch>) =>
    navigate({ to: ".", search: (prev) => ({ ...prev, ...patch }) });

  const filters = (
    <div className="space-y-8">
      <fieldset>
        <legend className="eyebrow">Category</legend>
        <ul className="mt-3 space-y-2">
          <li>
            <button
              onClick={() => update({ category: "" })}
              className={`text-sm ${category === "" ? "font-semibold text-foreground" : "text-muted-foreground"}`}
            >
              All products
            </button>
          </li>
          {categories.map((c) => (
            <li key={c.id}>
              <button
                onClick={() => update({ category: c.slug })}
                className={`text-sm ${category === c.slug ? "font-semibold text-foreground" : "text-muted-foreground"}`}
              >
                {c.name}
              </button>
            </li>
          ))}
        </ul>
      </fieldset>

      <fieldset>
        <legend className="eyebrow">Max price</legend>
        <input
          type="range"
          min={5000}
          max={3500000}
          step={5000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-3 w-full accent-[var(--accent)]"
          aria-label="Maximum price"
        />
        <p className="mt-1 text-sm text-muted-foreground">Up to ₦{maxPrice.toLocaleString()}</p>
      </fieldset>

      <fieldset>
        <legend className="eyebrow">Availability</legend>
        <label className="mt-3 flex items-center gap-2 text-sm">
          <input type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} />
          In stock only
        </label>
      </fieldset>

      <fieldset>
        <legend className="eyebrow">Rating</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {[0, 4, 4.5].map((r) => (
            <button
              key={r}
              onClick={() => setMinRating(r)}
              className={`rounded-full border px-3 py-1 text-xs ${
                minRating === r ? "border-accent bg-accent text-accent-foreground" : "border-border"
              }`}
            >
              {r === 0 ? "Any" : `${r}+`}
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  );

  return (
    <div className="container-cany py-12">
      <header className="max-w-2xl">
        <h1 className="text-4xl font-semibold md:text-5xl">Shop CANY</h1>
        <p className="mt-3 text-muted-foreground">
          Explore professional baking equipment, tools, accessories and packaging supplies.
        </p>
      </header>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <label htmlFor="shop-search" className="sr-only">
          Search products
        </label>
        <input
          id="shop-search"
          value={q}
          onChange={(e) => update({ q: e.target.value })}
          placeholder="Search by name, SKU, brand or category"
          className="min-w-56 flex-1 rounded-md border border-input bg-card px-4 py-2.5 text-sm"
        />
        <label htmlFor="shop-sort" className="sr-only">
          Sort products
        </label>
        <select
          id="shop-sort"
          value={sort}
          onChange={(e) => update({ sort: e.target.value })}
          className="rounded-md border border-input bg-card px-3 py-2.5 text-sm"
        >
          {sorts.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
        <button
          onClick={() => setFiltersOpen((o) => !o)}
          className="rounded-md border border-input px-4 py-2.5 text-sm font-medium lg:hidden"
        >
          Filters
        </button>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[16rem_1fr]">
        <aside className={`${filtersOpen ? "block" : "hidden"} lg:block`} aria-label="Product filters">
          {filters}
        </aside>

        <div>
          <p className="mb-5 text-sm text-muted-foreground">{list.length} products</p>
          {list.length === 0 ? (
            <EmptyState title="No products found" description="Try adjusting your search or filters." />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
