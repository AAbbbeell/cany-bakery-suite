import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";

export function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="mt-24 border-t border-border bg-secondary/50">
      <div className="container-cany grid gap-10 py-14 md:grid-cols-5">
        <div className="md:col-span-2">
          <span className="font-display text-2xl font-semibold">CANY</span>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            Everything you need to bake and package better — from production to packaging.
          </p>
        </div>

        <FooterCol
          title="Shop"
          items={[
            { label: "Production Equipment", to: "/category/$slug", params: { slug: "production-equipment" } },
            { label: "Baking Tools", to: "/category/$slug", params: { slug: "baking-tools" } },
            { label: "Decoration", to: "/category/$slug", params: { slug: "decoration-finishing" } },
            { label: "Packaging", to: "/category/$slug", params: { slug: "packaging" } },
            { label: "Commercial Equipment", to: "/category/$slug", params: { slug: "commercial-equipment" } },
            { label: "Deals", to: "/deals" },
          ]}
        />
        <FooterCol
          title="Company"
          items={[
            { label: "About", to: "/about" },
            { label: "Contact", to: "/contact" },
            { label: "FAQ", to: "/faq" },
            { label: "Build Your Bakery", to: "/build-your-bakery" },
          ]}
        />
        <FooterCol
          title="Support"
          items={[
            { label: "Request a Quote", to: "/quote" },
            { label: "Track Order", to: "/track-order" },
            { label: "Shipping & Returns", to: "/faq" },
            { label: "Warranty", to: "/faq" },
          ]}
        />

        <div className="md:col-span-5">
          <div className="rounded-xl border border-border bg-card p-6 shadow-card md:flex md:items-center md:justify-between md:gap-8">
            <div>
              <h2 className="font-display text-xl font-semibold">Stay in the know.</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Get updates about new equipment, products and special offers.
              </p>
            </div>
            <form
              className="mt-4 flex gap-2 md:mt-0"
              onSubmit={(e) => {
                e.preventDefault();
                setEmail("");
                toast.success("You're subscribed to CANY updates.");
              }}
            >
              <label htmlFor="newsletter" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm md:w-64"
              />
              <button className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © 2026 CANY. All rights reserved.
      </div>
    </footer>
  );
}

type Item = { label: string; to: string; params?: Record<string, string> };

function FooterCol({ title, items }: { title: string; items: Item[] }) {
  return (
    <div>
      <h2 className="eyebrow">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {items.map((i) => (
          <li key={i.label}>
            <Link
              to={i.to}
              params={i.params ?? {}}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
