import { createFileRoute, Link } from "@tanstack/react-router";
import { Headphones, ShieldCheck, Truck, Wrench } from "lucide-react";
import heroImg from "@/assets/hero-bakery.jpg";
import { ProductCard } from "@/components/products/ProductCard";
import { bakeryBundles, categories, countByCategory, products } from "@/lib/catalog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CANY — Baking Equipment, Tools & Packaging Supplies" },
      {
        name: "description",
        content:
          "CANY supplies professional baking equipment, tools, decoration supplies and packaging for bakeries, cake businesses and home bakers.",
      },
      { property: "og:title", content: "CANY — Build. Bake. Package." },
      {
        property: "og:description",
        content: "Everything your bakery needs, from production equipment to tools and packaging supplies.",
      },
    ],
  }),
  component: Index,
});

const values = [
  { icon: Wrench, title: "Quality Equipment", text: "Reliable products selected for serious bakers." },
  { icon: Truck, title: "Fast Delivery", text: "Get your baking supplies delivered conveniently." },
  { icon: ShieldCheck, title: "Secure Payment", text: "Safe and reliable payment options." },
  { icon: Headphones, title: "Expert Support", text: "Get help choosing the right equipment." },
];

function Index() {
  const bestSellers = products.filter((p) => p.isBestSeller || p.isFeatured).slice(0, 8);

  return (
    <>
      <section className="border-b border-border bg-sand/60">
        <div className="container-cany grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <p className="eyebrow">From production to packaging</p>
            <h1 className="mt-4 text-5xl font-semibold leading-[1.05] md:text-6xl lg:text-7xl">
              Build. Bake.
              <br />
              Package.
            </h1>
            <p className="mt-6 max-w-lg text-base text-muted-foreground md:text-lg">
              Everything your bakery needs, from professional production equipment to tools, accessories and
              packaging supplies.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/shop"
                search={{ q: "", category: "", sort: "featured" }}
                className="rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
              >
                Shop Equipment
              </Link>
              <Link
                to="/category/$slug"
                params={{ slug: "packaging" }}
                className="rounded-md border border-primary px-6 py-3 text-sm font-semibold transition hover:bg-primary hover:text-primary-foreground"
              >
                Explore Packaging
              </Link>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl shadow-lift">
            <img
              src={heroImg}
              alt="Professional bakery workspace with a commercial planetary mixer and baking trays"
              width={1600}
              height={1104}
              className="size-full object-cover"
            />
          </div>
        </div>
      </section>

      <section aria-label="Why CANY" className="border-b border-border bg-card">
        <div className="container-cany grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className="flex gap-3">
              <v.icon className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
              <div>
                <h2 className="font-sans text-sm font-semibold">{v.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{v.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-cany py-20">
        <header className="max-w-2xl">
          <h2 className="text-3xl font-semibold md:text-4xl">Everything Your Bakery Needs</h2>
          <p className="mt-3 text-muted-foreground">
            From the first mix to the final package, CANY has you covered.
          </p>
        </header>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.id}
              to="/category/$slug"
              params={{ slug: c.slug }}
              className="group overflow-hidden rounded-xl border border-border bg-card shadow-card transition-shadow hover:shadow-lift"
            >
              <div className="aspect-16/10 overflow-hidden bg-sand">
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-sans text-base font-semibold">{c.name}</h3>
                  <span className="text-xs text-muted-foreground">{countByCategory(c.slug)} products</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{c.description}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-accent">Shop category →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card py-20">
        <div className="container-cany">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-semibold md:text-4xl">Best Sellers</h2>
            <Link
              to="/shop"
              search={{ q: "", category: "", sort: "best-selling" }}
              className="text-sm font-semibold text-accent"
            >
              View all products →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-cany py-20">
        <div className="rounded-2xl border border-border bg-sand/70 p-8 md:p-12">
          <h2 className="text-3xl font-semibold md:text-4xl">Build Your Bakery</h2>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Not sure what equipment you need? Tell us what you're building.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {bakeryBundles.map((b) => (
              <Link
                key={b.slug}
                to="/build-your-bakery"
                hash={b.slug}
                className="rounded-xl border border-border bg-card p-5 transition hover:shadow-lift"
              >
                <h3 className="font-sans text-sm font-semibold">{b.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{b.blurb}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-cany pb-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-primary p-8 text-primary-foreground md:flex-row md:items-center md:p-12">
          <div>
            <h2 className="text-2xl font-semibold md:text-3xl">Buying commercial equipment?</h2>
            <p className="mt-2 max-w-xl text-sm opacity-80">
              Get a tailored quote for industrial ovens, large mixers and full production lines.
            </p>
          </div>
          <Link
            to="/quote"
            search={{ product: "" }}
            className="rounded-md bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition hover:opacity-90"
          >
            Request a Quote
          </Link>
        </div>
      </section>
    </>
  );
}
