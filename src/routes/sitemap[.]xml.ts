import { createFileRoute } from "@tanstack/react-router";
import { categories, products } from "@/lib/catalog";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin;
        const paths = [
          "/",
          "/shop",
          "/categories",
          "/deals",
          "/about",
          "/contact",
          "/faq",
          "/build-your-bakery",
          "/quote",
          "/track-order",
          ...categories.map((c) => `/category/${c.slug}`),
          ...products.map((p) => `/product/${p.slug}`),
        ];
        const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${origin}${p}</loc></url>`).join("\n")}
</urlset>`;
        return new Response(body, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});
