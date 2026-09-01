import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProductCard } from "@/components/products/ProductCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { getCategory, products } from "@/lib/catalog";

export const Route = createFileRoute("/category/$slug")({
  loader: ({ params }) => {
    const category = getCategory(params.slug);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Category not found — CANY" }, { name: "robots", content: "noindex" }] };
    }
    const { category } = loaderData;
    return {
      meta: [
        { title: `${category.name} — CANY` },
        { name: "description", content: category.description },
        { property: "og:title", content: `${category.name} — CANY` },
        { property: "og:description", content: category.description },
      ],
    };
  },
  errorComponent: () => <EmptyState title="Something went wrong" description="Please refresh and try again." />,
  notFoundComponent: () => (
    <div className="container-cany py-20">
      <EmptyState title="Category not found" description="This category doesn't exist or has been moved." />
    </div>
  ),
  component: CategoryPage,
});

function CategoryPage() {
  const { category } = Route.useLoaderData();
  const list = products.filter((p) => p.categorySlug === category.slug);

  return (
    <div className="container-cany py-12">
      <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
        Home / Categories / {category.name}
      </nav>
      <h1 className="mt-3 text-4xl font-semibold md:text-5xl">{category.name}</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">{category.description}</p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      {list.length === 0 && <EmptyState title="No products yet" description="Check back soon for new arrivals." />}
    </div>
  );
}
