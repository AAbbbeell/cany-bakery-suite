import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-bakery.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About CANY — Baking Equipment & Supplies" },
      {
        name: "description",
        content:
          "CANY equips bakeries, cake businesses and home bakers with reliable production equipment, tools and packaging.",
      },
      { property: "og:title", content: "About CANY" },
      { property: "og:description", content: "We're building better baking experiences." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="container-cany py-12">
      <h1 className="max-w-3xl text-4xl font-semibold md:text-5xl">
        We're Building Better Baking Experiences.
      </h1>
      <p className="mt-5 max-w-2xl text-muted-foreground">
        CANY exists because sourcing bakery equipment shouldn't be the hardest part of running a bakery. We bring
        production equipment, tools, decoration supplies and packaging together in one place, with honest guidance on
        what a business actually needs at its stage.
      </p>

      <img
        src={heroImg}
        alt="CANY bakery equipment in a working production space"
        loading="lazy"
        width={1600}
        height={1104}
        className="mt-10 aspect-21/9 w-full rounded-2xl object-cover shadow-lift"
      />

      <div className="mt-16 grid gap-8 md:grid-cols-3">
        {[
          {
            title: "Our Mission",
            text: "To make professional baking equipment and supplies accessible, reliable and easy to buy for every kind of baker.",
          },
          {
            title: "Our Vision",
            text: "To become the trusted equipment partner behind the region's best bakeries — from a home kitchen to a full production line.",
          },
          {
            title: "Why CANY",
            text: "Curated products, transparent pricing, real warranties and people who know equipment well enough to talk you out of the wrong purchase.",
          },
        ].map((s) => (
          <section key={s.title} className="rounded-xl border border-border bg-card p-6 shadow-card">
            <h2 className="font-display text-xl font-semibold">{s.title}</h2>
            <p className="mt-3 text-sm text-muted-foreground">{s.text}</p>
          </section>
        ))}
      </div>

      <div className="mt-16 rounded-2xl bg-primary p-8 text-primary-foreground md:p-12">
        <h2 className="text-2xl font-semibold md:text-3xl">Planning a new bakery?</h2>
        <p className="mt-2 max-w-xl text-sm opacity-80">
          Tell us what you're building and we'll put a curated equipment list together.
        </p>
        <Link
          to="/build-your-bakery"
          className="mt-6 inline-block rounded-md bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground"
        >
          Build Your Bakery
        </Link>
      </div>
    </div>
  );
}
