import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact CANY — Baking Equipment Support" },
      { name: "description", content: "Call, email or message CANY about equipment, orders and bulk purchases." },
      { property: "og:title", content: "Contact CANY" },
      { property: "og:description", content: "Talk to the CANY team about equipment, orders and bulk purchases." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div className="container-cany py-12">
      <h1 className="text-4xl font-semibold md:text-5xl">Contact</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        Questions about equipment, delivery or a bulk order? We're here.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[20rem_1fr]">
        <aside className="space-y-5 rounded-xl border border-border bg-card p-6 shadow-card">
          <Info icon={Phone} label="Phone" value="+234 800 000 0000" />
          <Info icon={Mail} label="Email" value="hello@cany.store" />
          <Info icon={MapPin} label="Address" value="12 Bakers Way, Ikeja, Lagos, Nigeria" />
          <Info icon={Clock} label="Business hours" value="Mon–Sat, 8:00am – 6:00pm" />
          <div>
            <h2 className="eyebrow">Social</h2>
            <p className="mt-2 text-sm text-muted-foreground">Instagram · Facebook · WhatsApp</p>
          </div>
        </aside>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            (e.target as HTMLFormElement).reset();
            toast.success("Message sent. We'll get back to you shortly.");
          }}
          className="grid gap-4 rounded-xl border border-border bg-card p-6 shadow-card sm:grid-cols-2"
        >
          <F id="c-name" label="Name" />
          <F id="c-email" label="Email" type="email" />
          <F id="c-phone" label="Phone" type="tel" />
          <F id="c-subject" label="Subject" />
          <div className="sm:col-span-2">
            <label htmlFor="c-message" className="text-sm font-medium">
              Message
            </label>
            <textarea
              id="c-message"
              required
              rows={6}
              className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <button className="rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90">
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Info({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
}) {
  return (
    <div className="flex gap-3">
      <Icon className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
      <div>
        <h2 className="eyebrow">{label}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{value}</p>
      </div>
    </div>
  );
}

function F({ id, label, type = "text" }: { id: string; label: string; type?: string }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required
        className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm"
      />
    </div>
  );
}
