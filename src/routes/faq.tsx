import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Orders, Delivery & Warranty | CANY" },
      { name: "description", content: "Answers about ordering, delivery, quotes, payments, returns and warranties." },
      { property: "og:title", content: "CANY FAQ" },
      { property: "og:description", content: "Answers about ordering, delivery, payments, returns and warranties." },
    ],
  }),
  component: Faq,
});

const faqs = [
  ["How do I place an order?", "Add products to your cart and complete checkout with your delivery details and payment."],
  ["How long does delivery take?", "Small items arrive in 2–4 business days. Large equipment is scheduled and typically delivered in 5–10 business days."],
  ["Do you deliver nationwide?", "Yes — we deliver across Nigeria, with scheduled logistics for heavy equipment."],
  ["Can I request a quote?", "Yes. Any commercial item shows a Request a Quote option, and you can submit a request from our quote page."],
  ["Do you sell commercial equipment?", "We supply industrial ovens, spiral mixers, proofers and full production lines."],
  ["What payment methods are available?", "Card, bank transfer and USSD through secure Nigerian payment gateways such as Paystack and Flutterwave."],
  ["Can I return a product?", "Unused items in original packaging can be returned within 7 days. Installed equipment is handled under warranty."],
  ["Do products have warranties?", "Most equipment carries a 12-month manufacturer warranty, serviced through CANY support."],
  ["How can I track my order?", "Use the Track Order page with your order number and the email or phone used at checkout."],
  ["Can I purchase products in bulk?", "Yes — submit a quote request with quantities and we'll send bulk pricing."],
];

function Faq() {
  return (
    <div className="container-cany py-12">
      <h1 className="text-4xl font-semibold md:text-5xl">Frequently Asked Questions</h1>
      <div className="mt-10 max-w-3xl divide-y divide-border rounded-xl border border-border bg-card">
        {faqs.map(([q, a]) => (
          <details key={q} className="group p-5">
            <summary className="cursor-pointer list-none text-sm font-semibold marker:hidden">
              {q}
              <span className="float-right text-muted-foreground transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-sm text-muted-foreground">{a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
