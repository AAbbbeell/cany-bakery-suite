import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { formatNaira } from "@/lib/catalog";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "Your Account — CANY" },
      { name: "description", content: "Manage your CANY orders, wishlist, addresses and account details." },
      { property: "og:title", content: "Your Account — CANY" },
      { property: "og:description", content: "Manage orders, wishlist, addresses and account details." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Account,
});

const tabs = ["Overview", "Orders", "Account details", "Addresses", "Security"] as const;

const orders = [
  { id: "CANY-10248", total: 450000, status: "Processing", date: "12 Aug 2026" },
  { id: "CANY-10192", total: 88000, status: "Delivered", date: "28 Jul 2026" },
  { id: "CANY-10155", total: 1250000, status: "Delivered", date: "04 Jul 2026" },
];

function Account() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Overview");

  return (
    <div className="container-cany py-12">
      <h1 className="text-4xl font-semibold md:text-5xl">Welcome back, Abel</h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-[14rem_1fr]">
        <nav aria-label="Account sections" className="space-y-1">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`block w-full rounded-md px-3 py-2 text-left text-sm ${
                tab === t ? "bg-secondary font-semibold" : "text-muted-foreground hover:bg-secondary/60"
              }`}
            >
              {t}
            </button>
          ))}
          <Link to="/wishlist" className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-secondary/60">
            Wishlist
          </Link>
          <button className="block w-full rounded-md px-3 py-2 text-left text-sm text-destructive">Logout</button>
        </nav>

        <div className="rounded-xl border border-border bg-card p-6 shadow-card">
          {tab === "Overview" || tab === "Orders" ? (
            <>
              <h2 className="font-display text-xl font-semibold">Recent Orders</h2>
              <ul className="mt-5 divide-y divide-border">
                {orders.map((o) => (
                  <li key={o.id} className="flex flex-wrap items-center justify-between gap-3 py-4 text-sm">
                    <div>
                      <p className="font-semibold">Order #{o.id}</p>
                      <p className="text-xs text-muted-foreground">{o.date}</p>
                    </div>
                    <span>{formatNaira(o.total)}</span>
                    <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium">{o.status}</span>
                    <Link to="/track-order" className="text-xs font-semibold text-accent">
                      Track
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : tab === "Account details" ? (
            <dl className="space-y-3 text-sm">
              <Row label="Name" value="Emeku Abel" />
              <Row label="Email" value="abel@example.com" />
              <Row label="Phone" value="+234 800 000 0000" />
            </dl>
          ) : tab === "Addresses" ? (
            <p className="text-sm text-muted-foreground">12 Bakers Way, Ikeja, Lagos, Nigeria.</p>
          ) : (
            <p className="text-sm text-muted-foreground">
              Password and security settings become available once accounts are connected to the CANY backend.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-border pb-3">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}
