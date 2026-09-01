import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { products } from "@/lib/catalog";

export const Route = createFileRoute("/quote")({
  validateSearch: (search: Record<string, unknown>) => ({
    product: typeof search["product"] === "string" ? search["product"] : "",
  }),
  head: () => ({
    meta: [
      { title: "Request a Quote — Commercial Bakery Equipment | CANY" },
      {
        name: "description",
        content: "Request pricing for industrial ovens, large mixers and full bakery production lines from CANY.",
      },
      { property: "og:title", content: "Request a Quote — CANY" },
      { property: "og:description", content: "Tailored pricing for commercial bakery equipment." },
    ],
  }),
  component: QuotePage,
});

function QuotePage() {
  const { product } = Route.useSearch();
  const [sent, setSent] = useState(false);

  if (sent)
    return (
      <div className="container-cany py-24 text-center">
        <h1 className="text-3xl font-semibold md:text-4xl">Quote request received</h1>
        <p className="mt-4 text-muted-foreground">
          Your quote request has been received. A CANY representative will contact you shortly.
        </p>
      </div>
    );

  return (
    <div className="container-cany py-12">
      <h1 className="text-4xl font-semibold md:text-5xl">Request a Quote</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        For commercial equipment and bulk orders, tell us what you need and we'll send tailored pricing including
        delivery and installation.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
        className="mt-10 grid max-w-3xl gap-4 rounded-xl border border-border bg-card p-6 shadow-card sm:grid-cols-2"
      >
        <F id="q-name" label="Full name" />
        <F id="q-business" label="Business name" required={false} />
        <F id="q-email" label="Email" type="email" />
        <F id="q-phone" label="Phone number" type="tel" />
        <div>
          <label htmlFor="q-product" className="text-sm font-medium">
            Product
          </label>
          <select
            id="q-product"
            defaultValue={product}
            className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm"
          >
            <option value="">Select a product</option>
            {products.map((p) => (
              <option key={p.id} value={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
        <F id="q-qty" label="Quantity" type="number" />
        <F id="q-location" label="Location" />
        <F id="q-budget" label="Budget" required={false} />
        <div className="sm:col-span-2">
          <label htmlFor="q-message" className="text-sm font-medium">
            Message
          </label>
          <textarea
            id="q-message"
            rows={5}
            className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm"
          />
        </div>
        <div className="sm:col-span-2">
          <button className="rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90">
            Submit Request
          </button>
        </div>
      </form>
    </div>
  );
}

function F({
  id,
  label,
  type = "text",
  required = true,
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm"
      />
    </div>
  );
}
