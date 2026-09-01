import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { EmptyState } from "@/components/ui/EmptyState";
import { effectivePrice, formatNaira, products } from "@/lib/catalog";
import { useWishlist } from "@/store/wishlist";
import { useCart } from "@/store/cart";
import { useHydrated } from "@/hooks/use-hydrated";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Your Wishlist — CANY" },
      { name: "description", content: "Products you've saved for later at CANY." },
      { property: "og:title", content: "Your Wishlist — CANY" },
      { property: "og:description", content: "Products you've saved for later." },
    ],
  }),
  component: WishlistPage,
});

function WishlistPage() {
  const { ids, remove } = useWishlist();
  const add = useCart((s) => s.add);
  const hydrated = useHydrated();
  const items = products.filter((p) => ids.includes(p.id));

  if (!hydrated) return <div className="container-cany py-20" />;

  return (
    <div className="container-cany py-12">
      <h1 className="text-4xl font-semibold md:text-5xl">Wishlist</h1>
      {items.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            title="Your wishlist is empty"
            description="Save products you're considering and come back to them later."
            action={
              <Link
                to="/shop"
                search={{ q: "", category: "", sort: "featured" }}
                className="rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
              >
                Browse products
              </Link>
            }
          />
        </div>
      ) : (
        <ul className="mt-10 divide-y divide-border rounded-xl border border-border bg-card">
          {items.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center gap-4 p-4">
              <img src={p.images[0]} alt={p.name} loading="lazy" className="size-20 rounded-md object-cover" />
              <div className="flex-1">
                <Link to="/product/$slug" params={{ slug: p.slug }} className="text-sm font-semibold">
                  {p.name}
                </Link>
                <p className="mt-1 text-sm text-muted-foreground">{formatNaira(effectivePrice(p))}</p>
                <p className="text-xs">{p.stock === 0 ? "Out of Stock" : "In Stock"}</p>
              </div>
              <div className="flex gap-2">
                <button
                  disabled={p.stock === 0}
                  onClick={() => {
                    add(p.id);
                    toast.success("Added to cart");
                  }}
                  className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-40"
                >
                  Add to Cart
                </button>
                <button onClick={() => remove(p.id)} className="rounded-md border border-input px-4 py-2 text-sm">
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
