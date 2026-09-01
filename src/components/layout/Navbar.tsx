import { Link, useNavigate } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/store/cart";
import { useWishlist } from "@/store/wishlist";
import { useHydrated } from "@/hooks/use-hydrated";
import { searchProducts, formatNaira, effectivePrice } from "@/lib/catalog";

const links = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/categories", label: "Categories" },
  { to: "/deals", label: "Deals" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const hydrated = useHydrated();
  const cartCount = useCart((s) => s.lines.reduce((n, l) => n + l.quantity, 0));
  const wishCount = useWishlist((s) => s.ids.length);
  const suggestions = searchProducts(query).slice(0, 5);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    navigate({ to: "/shop", search: { q: query, category: "", sort: "featured" } });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="container-cany flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <button
            className="inline-flex size-9 items-center justify-center rounded-md md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
          <Link to="/" className="font-display text-2xl font-semibold tracking-tight">
            CANY
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                search={l.to === "/shop" ? { q: "", category: "", sort: "featured" } : undefined}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                activeProps={{ className: "text-foreground" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1">
          <button
            aria-label="Search products"
            className="inline-flex size-9 items-center justify-center rounded-md hover:bg-secondary"
            onClick={() => setSearchOpen((o) => !o)}
          >
            <Search className="size-5" />
          </button>
          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative hidden size-9 items-center justify-center rounded-md hover:bg-secondary sm:inline-flex"
          >
            <Heart className="size-5" />
            {hydrated && wishCount > 0 && <Badge>{wishCount}</Badge>}
          </Link>
          <Link
            to="/account"
            aria-label="Account"
            className="hidden size-9 items-center justify-center rounded-md hover:bg-secondary sm:inline-flex"
          >
            <User className="size-5" />
          </Link>
          <Link
            to="/cart"
            aria-label="Cart"
            className="relative inline-flex size-9 items-center justify-center rounded-md hover:bg-secondary"
          >
            <ShoppingBag className="size-5" />
            {hydrated && cartCount > 0 && <Badge>{cartCount}</Badge>}
          </Link>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-border bg-card">
          <div className="container-cany py-4">
            <form onSubmit={submit} role="search">
              <label htmlFor="global-search" className="sr-only">
                Search products
              </label>
              <input
                id="global-search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search mixers, cake boxes, nozzles, SKU…"
                className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm"
              />
            </form>
            {suggestions.length > 0 && (
              <ul className="mt-3 divide-y divide-border rounded-md border border-border">
                {suggestions.map((p) => (
                  <li key={p.id}>
                    <Link
                      to="/product/$slug"
                      params={{ slug: p.slug }}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center justify-between px-4 py-3 text-sm hover:bg-secondary"
                    >
                      <span>{p.name}</span>
                      <span className="text-muted-foreground">{formatNaira(effectivePrice(p))}</span>
                    </Link>
                  </li>
                ))}
                <li>
                  <button onClick={submit} className="w-full px-4 py-3 text-left text-sm font-medium text-accent">
                    View all results
                  </button>
                </li>
              </ul>
            )}
          </div>
        </div>
      )}

      {menuOpen && (
        <nav aria-label="Mobile" className="border-t border-border bg-card md:hidden">
          <ul className="container-cany py-2">
            {[...links, { to: "/wishlist", label: "Wishlist" }, { to: "/account", label: "Account" }].map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  search={l.to === "/shop" ? { q: "", category: "", sort: "featured" } : undefined}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-sm font-medium"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="absolute -right-0.5 -top-0.5 inline-flex min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold leading-4 text-accent-foreground">
      {children}
    </span>
  );
}
