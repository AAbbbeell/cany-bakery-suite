import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Heart, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ProductCard } from "@/components/products/ProductCard";
import { Stars } from "@/components/products/Stars";
import { EmptyState } from "@/components/ui/EmptyState";
import {
  discountPercent,
  effectivePrice,
  formatNaira,
  getCategory,
  getProduct,
  relatedProducts,
} from "@/lib/catalog";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Product unavailable — CANY" }, { name: "robots", content: "noindex" }] };
    }
    const { product } = loaderData;
    return {
      meta: [
        { title: `${product.name} — CANY` },
        { name: "description", content: product.shortDescription },
        { property: "og:title", content: `${product.name} — CANY` },
        { property: "og:description", content: product.shortDescription },
        { property: "og:image", content: product.images[0] },
        { name: "twitter:image", content: product.images[0] },
      ],
    };
  },
  errorComponent: () => (
    <div className="container-cany py-20">
      <EmptyState title="This product is currently unavailable." description="Please try again shortly." />
    </div>
  ),
  notFoundComponent: () => (
    <div className="container-cany py-20">
      <EmptyState title="Product unavailable" description="This product is currently unavailable." />
    </div>
  ),
  component: ProductPage,
});

const tabs = ["Description", "Specifications", "What's Included", "Shipping", "Warranty", "Reviews"] as const;

function ProductPage() {
  const { product } = Route.useLoaderData();
  const [active, setActive] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const add = useCart((s) => s.add);
  const toggle = useWishlist((s) => s.toggle);
  const saved = useWishlist((s) => s.ids.includes(product.id));
  const category = getCategory(product.categorySlug);
  const off = discountPercent(product);
  const outOfStock = product.stock === 0;

  return (
    <div className="container-cany py-12">
      <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
        Home / {category?.name} / {product.name}
      </nav>

      <div className="mt-6 grid gap-12 lg:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-xl border border-border bg-sand">
            <img
              src={product.images[imageIndex]}
              alt={`${product.name} view ${imageIndex + 1}`}
              className="aspect-4/3 w-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="mt-3 flex gap-3">
              {product.images.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setImageIndex(i)}
                  aria-label={`View image ${i + 1}`}
                  className={cn(
                    "size-20 overflow-hidden rounded-md border",
                    i === imageIndex ? "border-accent" : "border-border",
                  )}
                >
                  <img src={src} alt="" loading="lazy" className="size-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <h1 className="text-3xl font-semibold md:text-4xl">{product.name}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <Stars value={product.rating} />
            <span>
              {product.rating} · {product.reviewCount} reviews
            </span>
            <span>SKU: {product.sku}</span>
            <span className={outOfStock ? "text-destructive" : "text-[var(--success)]"}>
              {outOfStock ? "Out of Stock" : product.stock <= product.lowStockThreshold ? `Only ${product.stock} left` : "In Stock"}
            </span>
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-3xl font-semibold">{formatNaira(effectivePrice(product))}</span>
            {product.salePrice && (
              <>
                <span className="text-muted-foreground line-through">{formatNaira(product.price)}</span>
                <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground">
                  {off}% OFF
                </span>
              </>
            )}
          </div>

          <p className="mt-5 text-sm text-muted-foreground">{product.shortDescription}</p>

          {product.requiresQuote ? (
            <div className="mt-8">
              <Link
                to="/quote"
                search={{ product: product.slug }}
                className="inline-block rounded-md bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
              >
                Request a Quote
              </Link>
              <p className="mt-3 text-xs text-muted-foreground">
                Commercial equipment is quoted individually to cover installation and delivery.
              </p>
            </div>
          ) : (
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4">
                <div className="inline-flex items-center rounded-md border border-input">
                  <button
                    aria-label="Decrease quantity"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="px-3 py-2"
                  >
                    <Minus className="size-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold">{qty}</span>
                  <button aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)} className="px-3 py-2">
                    <Plus className="size-4" />
                  </button>
                </div>
                <button
                  aria-label="Save to wishlist"
                  onClick={() => {
                    toggle(product.id);
                    toast.success(saved ? "Removed from wishlist" : "Saved to wishlist");
                  }}
                  className="inline-flex size-10 items-center justify-center rounded-md border border-input"
                >
                  <Heart className={cn("size-4", saved && "fill-accent text-accent")} />
                </button>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  disabled={outOfStock}
                  onClick={() => {
                    add(product.id, qty);
                    toast.success(`${product.name} added to cart`);
                  }}
                  className="rounded-md bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-40"
                >
                  Add to Cart
                </button>
                <Link
                  to="/checkout"
                  onClick={() => add(product.id, qty)}
                  className={cn(
                    "rounded-md border border-primary px-8 py-3 text-sm font-semibold transition hover:bg-primary hover:text-primary-foreground",
                    outOfStock && "pointer-events-none opacity-40",
                  )}
                >
                  Buy Now
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      <section className="mt-16">
        <div className="flex flex-wrap gap-2 border-b border-border">
          {tabs.map((t, i) => (
            <button
              key={t}
              onClick={() => setActive(i)}
              className={cn(
                "-mb-px border-b-2 px-4 py-3 text-sm font-medium",
                i === active ? "border-accent text-foreground" : "border-transparent text-muted-foreground",
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="py-8 text-sm text-muted-foreground">
          {active === 0 && <p className="max-w-3xl">{product.description}</p>}
          {active === 1 &&
            (product.specs.length ? (
              <table className="w-full max-w-xl text-left">
                <tbody className="divide-y divide-border">
                  {product.specs.map((s) => (
                    <tr key={s.label}>
                      <th scope="row" className="py-3 pr-6 font-medium text-foreground">
                        {s.label}
                      </th>
                      <td className="py-3">{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>Specifications available on request.</p>
            ))}
          {active === 2 && (
            <ul className="list-inside list-disc space-y-2">
              {product.included.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          )}
          {active === 3 && (
            <p className="max-w-3xl">
              Nationwide delivery across Nigeria. Small items ship in 2–4 business days; large equipment is
              scheduled with you and typically delivered within 5–10 business days.
            </p>
          )}
          {active === 4 && <p>{product.warranty} manufacturer warranty, serviced through CANY support.</p>}
          {active === 5 && (
            <div className="space-y-5">
              {[
                { name: "Adaobi N.", text: "Solid build and quiet. Handles daily production without complaints." },
                { name: "Kunle A.", text: "Delivered on time and CANY helped me pick the right capacity." },
              ].map((r) => (
                <div key={r.name} className="rounded-lg border border-border bg-card p-5">
                  <Stars value={5} />
                  <p className="mt-2 text-foreground">{r.text}</p>
                  <p className="mt-1 text-xs">{r.name}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">You May Also Need</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts(product).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
