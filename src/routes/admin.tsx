import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { categories, effectivePrice, formatNaira, products } from "@/lib/catalog";
import { useProtectedRoute } from "@/hooks/use-protected-route";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard — CANY" },
      { name: "description", content: "CANY staff dashboard for products, orders, inventory and quotes." },
      { property: "og:title", content: "Admin Dashboard — CANY" },
      { property: "og:description", content: "Internal CANY operations dashboard." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Admin,
});

const sections = ["Overview", "Products", "Orders", "Customers", "Inventory", "Categories", "Quotes"] as const;

const orders = [
  { id: "CANY-10248", customer: "Abel E.", date: "12 Aug 2026", amount: 450000, payment: "Paid", status: "Processing" },
  { id: "CANY-10247", customer: "Chidera O.", date: "12 Aug 2026", amount: 88000, payment: "Paid", status: "Shipped" },
  { id: "CANY-10246", customer: "Bakes & Co", date: "11 Aug 2026", amount: 1250000, payment: "Pending", status: "Confirmed" },
  { id: "CANY-10245", customer: "Tolu A.", date: "10 Aug 2026", amount: 22000, payment: "Paid", status: "Delivered" },
];

const customers = [
  { name: "Abel E.", email: "emekuabel@example.com", phone: "+234 800 000 0000", orders: 6, spend: 2150000, joined: "Mar 2026" },
  { name: "Chidera O.", email: "chi@example.com", phone: "+234 801 111 1111", orders: 3, spend: 320000, joined: "May 2026" },
  { name: "Bakes & Co", email: "ops@bakesco.ng", phone: "+234 802 222 2222", orders: 11, spend: 8400000, joined: "Jan 2026" },
];

const quotes = [
  { customer: "Bakes & Co", business: "Bakes & Co Ltd", product: "Electric Deck Oven", qty: 2, budget: "₦6–8M", location: "Lagos", date: "10 Aug 2026", status: "Negotiating" },
  { customer: "Grace M.", business: "Grace Breads", product: "Industrial Spiral Dough Mixer", qty: 1, budget: "₦2.5M", location: "Abuja", date: "09 Aug 2026", status: "New" },
];

function Admin() {
  const { loading } = useProtectedRoute("admin");
  const [section, setSection] = useState<(typeof sections)[number]>("Overview");
  const revenue = orders.reduce((n, o) => n + o.amount, 0);
  const lowStock = products.filter((p) => p.stock <= p.lowStockThreshold);

  if (loading) {
    return (
      <div className="container-cany flex min-h-screen items-center justify-center py-12">
        <p className="text-muted-foreground">Loading admin dashboard...</p>
      </div>
    );
  }

  return (
    <div className="container-cany py-12">
      <h1 className="text-4xl font-semibold md:text-5xl">Admin Dashboard</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Operations view for CANY staff. Connect to your Supabase backend to make these records live.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {sections.map((s) => (
          <button
            key={s}
            onClick={() => setSection(s)}
            className={`rounded-full border px-4 py-2 text-sm ${
              section === s ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {section === "Overview" && (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Stat label="Total revenue" value={formatNaira(revenue)} />
              <Stat label="Today's sales" value={formatNaira(538000)} />
              <Stat label="Total orders" value={String(orders.length)} />
              <Stat label="Pending orders" value="1" />
              <Stat label="Total customers" value={String(customers.length)} />
              <Stat label="Total products" value={String(products.length)} />
              <Stat label="Low-stock products" value={String(lowStock.length)} />
              <Stat label="Quote requests" value={String(quotes.length)} />
            </div>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <Panel title="Revenue over time">
                <Bars data={[42, 55, 38, 71, 64, 88, 96]} labels={["M", "T", "W", "T", "F", "S", "S"]} />
              </Panel>
              <Panel title="Sales by category">
                <ul className="space-y-3 text-sm">
                  {categories.map((c, i) => (
                    <li key={c.id}>
                      <div className="flex justify-between">
                        <span>{c.name}</span>
                        <span className="text-muted-foreground">{[32, 24, 16, 14, 9, 5][i]}%</span>
                      </div>
                      <div className="mt-1 h-2 rounded-full bg-secondary">
                        <div
                          className="h-2 rounded-full bg-accent"
                          style={{ width: `${[32, 24, 16, 14, 9, 5][i]}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </Panel>
            </div>
          </>
        )}

        {section === "Products" && (
          <Table
            head={["Product", "SKU", "Category", "Price", "Stock", "Flags"]}
            rows={products.map((p) => [
              p.name,
              p.sku,
              p.categorySlug,
              formatNaira(effectivePrice(p)),
              String(p.stock),
              [p.isFeatured && "Featured", p.isBestSeller && "Bestseller", p.requiresQuote && "Quote"]
                .filter(Boolean)
                .join(", ") || "—",
            ])}
          />
        )}

        {section === "Orders" && (
          <Table
            head={["Order ID", "Customer", "Date", "Amount", "Payment", "Status"]}
            rows={orders.map((o) => [o.id, o.customer, o.date, formatNaira(o.amount), o.payment, o.status])}
          />
        )}

        {section === "Customers" && (
          <Table
            head={["Name", "Email", "Phone", "Orders", "Total spend", "Joined"]}
            rows={customers.map((c) => [c.name, c.email, c.phone, String(c.orders), formatNaira(c.spend), c.joined])}
          />
        )}

        {section === "Inventory" && (
          <Table
            head={["Product", "SKU", "Stock", "Low-stock threshold", "Status"]}
            rows={products.map((p) => [
              p.name,
              p.sku,
              String(p.stock),
              String(p.lowStockThreshold),
              p.stock === 0 ? "Out of Stock" : p.stock <= p.lowStockThreshold ? "Low Stock" : "In Stock",
            ])}
          />
        )}

        {section === "Categories" && (
          <Table
            head={["Name", "Slug", "Description", "Products", "Status"]}
            rows={categories.map((c) => [
              c.name,
              c.slug,
              c.description,
              String(products.filter((p) => p.categorySlug === c.slug).length),
              "Active",
            ])}
          />
        )}

        {section === "Quotes" && (
          <Table
            head={["Customer", "Business", "Product", "Qty", "Budget", "Location", "Date", "Status"]}
            rows={quotes.map((q) => [
              q.customer,
              q.business,
              q.product,
              String(q.qty),
              q.budget,
              q.location,
              q.date,
              q.status,
            ])}
          />
        )}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-card">
      <p className="eyebrow">{label}</p>
      <p className="mt-2 text-xl font-semibold">{value}</p>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-border bg-card p-6 shadow-card">
      <h2 className="font-display text-lg font-semibold">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Bars({ data, labels }: { data: number[]; labels: string[] }) {
  return (
    <div className="flex h-40 items-end gap-3">
      {data.map((v, i) => (
        <div key={i} className="flex flex-1 flex-col items-center gap-2">
          <div className="w-full rounded-t bg-accent" style={{ height: `${v}%` }} />
          <span className="text-xs text-muted-foreground">{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-border bg-secondary/60">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((cell, j) => (
                <td key={j} className="px-4 py-3 text-muted-foreground">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
