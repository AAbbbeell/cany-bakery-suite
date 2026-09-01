import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { discountPercent, effectivePrice, formatNaira, type Product } from "@/lib/catalog";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useHydrated } from "@/hooks/use-hydrated";
import { Stars } from "./Stars";

export function ProductCard({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  const toggle = useWishlist((s) => s.toggle);
  const saved = useWishlist((s) => s.ids.includes(product.id));
  const hydrated = useHydrated();
  const off = discountPercent(product);
  const outOfStock = product.stock === 0;
  const low = !outOfStock && product.stock <= product.lowStockThreshold;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card transition-shadow hover:shadow-lift">
      <Link
        to="/product/$slug"
        params={{ slug: product.slug }}
        className="relative block aspect-4/3 overflow-hidden bg-sand"
      >
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute inset-x-0 bottom-0 translate-y-full bg-primary/90 py-2 text-center text-xs font-semibold text-primary-foreground transition-transform duration-300 group-hover:translate-y-0">
          Quick View
        </span>
      </Link>

      {off > 0 && (
        <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-foreground">
          {off}% OFF
        </span>
      )}
      <button
        aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
        onClick={() => {
          toggle(product.id);
          toast.success(saved ? "Removed from wishlist" : "Saved to wishlist");
        }}
        className="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-full bg-card/90 shadow-card transition hover:bg-card"
      >
        <Heart className={cn("size-4", hydrated && saved && "fill-accent text-accent")} />
      </button>

      <div className="flex flex-1 flex-col p-4">
        <p className="eyebrow">{product.categorySlug.replace(/-/g, " ")}</p>
        <h3 className="mt-1.5 font-sans text-sm font-semibold leading-snug">
          <Link to="/product/$slug" params={{ slug: product.slug }} className="hover:text-accent">
            {product.name}
          </Link>
        </h3>
        <div className="mt-2 flex items-center gap-2">
          <Stars value={product.rating} />
          <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-base font-semibold">{formatNaira(effectivePrice(product))}</span>
          {product.salePrice && (
            <span className="text-xs text-muted-foreground line-through">{formatNaira(product.price)}</span>
          )}
        </div>

        <p className="mt-1 min-h-5 text-xs font-medium">
          {outOfStock ? (
            <span className="text-destructive">Out of Stock</span>
          ) : low ? (
            <span className="text-accent">Only {product.stock} left</span>
          ) : null}
        </p>

        <div className="mt-3">
          {product.requiresQuote ? (
            <Link
              to="/quote"
              search={{ product: product.slug }}
              className="block rounded-md border border-primary px-4 py-2.5 text-center text-sm font-semibold transition hover:bg-primary hover:text-primary-foreground"
            >
              Request a Quote
            </Link>
          ) : (
            <button
              disabled={outOfStock}
              onClick={() => {
                add(product.id);
                toast.success(`${product.name} added to cart`);
              }}
              className="w-full rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
