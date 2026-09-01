import { createFileRoute, Link } from "@tanstack/react-router";
import { categories, countByCategory } from "@/lib/catalog";

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "Categories — CANY Baking Equipment & Supplies" },
      {
        name: "description",
        content:
          "Browse CANY categories: production equipment, baking tools, decoration, packaging, commercial equipment and accessories.",
      },
      { property: "og:title", content: "CANY Categories" },
      { property: "og:description", content: "Every category of baking equipment and supplies, in one place." },
    ],
  }),
  component: Categories,
});

function Categories() {
  return (
    <div className="container-cany py-12">
      <h1 className="text-4xl font-semibold md:text-5xl">Categories</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        From the first mix to the final package, CANY has you covered.
      </p>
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
                <h2 className="font-sans text-base font-semibold">{c.name}</h2>
                <span className="text-xs text-muted-foreground">{countByCategory(c.slug)} products</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{c.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
