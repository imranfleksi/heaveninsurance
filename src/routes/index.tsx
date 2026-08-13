import { Link, createFileRoute } from "@tanstack/react-router";
import { Car, Clock, Home, PhoneCall, ShieldCheck, Star, Users } from "lucide-react";

import { ZipQuoteForm } from "@/components/site/ZipQuoteForm";
import { Button } from "@/components/ui/button";
import autoImg from "@/assets/auto.jpg";
import heroImg from "@/assets/hero-family.jpg";
import rentersImg from "@/assets/renters.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Heaven Insurance Solutions | Free Auto & Renters Quotes by ZIP" },
      {
        name: "description",
        content:
          "Enter your ZIP code for a free auto and renters insurance quote. Local licensed agents, multi-policy discounts, and coverage that fits your budget.",
      },
      { property: "og:title", content: "Heaven Insurance Solutions | Free Auto & Renters Quotes" },
      {
        property: "og:description",
        content:
          "Start with your ZIP code and get a free auto or renters insurance quote in about two minutes.",
      },
    ],
  }),
  component: Index,
});

const stats = [
  { icon: Users, value: "12,000+", label: "Households insured" },
  { icon: Star, value: "4.9/5", label: "Average client rating" },
  { icon: Clock, value: "2 min", label: "Average quote time" },
  { icon: ShieldCheck, value: "20 yrs", label: "Serving our community" },
];

const reasons = [
  {
    title: "Bundle and save",
    body: "Combine auto and renters coverage and most customers save up to 25% on their total premium.",
  },
  {
    title: "Real local agents",
    body: "You get a named agent who knows your state's requirements, not a call-center queue.",
  },
  {
    title: "Claims you can reach",
    body: "24/7 claims reporting with a follow-up call from our office the next business day.",
  },
];

const steps = [
  { n: "1", title: "Enter your ZIP", body: "We match you to the carriers and discounts available in your area." },
  { n: "2", title: "Share a few details", body: "Vehicle or apartment info, drivers, and the coverage you want." },
  { n: "3", title: "Compare and bind", body: "Review side-by-side options with an agent and start coverage same day." },
];

function Index() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <img
          src={heroImg}
          alt="Family standing in the driveway of their home beside their car"
          width={1600}
          height={1008}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="text-navy-foreground">
            <p className="inline-flex items-center gap-2 rounded-full bg-navy-foreground/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" /> Licensed independent agency
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-tight md:text-6xl">
              Insurance that protects what you drive and where you live.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-navy-foreground/85">
              Auto and renters coverage from an agency that answers the phone. Start with your ZIP
              code and see your free quote in minutes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="secondary">
                <Link to="/auto">Auto insurance</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-navy-foreground/40 bg-transparent text-navy-foreground hover:bg-navy-foreground/10"
              >
                <Link to="/renters">Renters insurance</Link>
              </Button>
            </div>
          </div>

          <div className="rounded-xl bg-card p-6 shadow-float md:p-8">
            <h2 className="font-display text-2xl font-bold">Get a free insurance quote</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Rates and discounts differ by ZIP code, so that's where we start.
            </p>
            <div className="mt-6">
              <ZipQuoteForm />
            </div>
            <ul className="mt-6 space-y-2 border-t border-border pt-5 text-sm text-muted-foreground">
              <li>• No credit card, no obligation</li>
              <li>• Auto, renters, or both in one quote</li>
              <li>• Talk to a licensed agent if you want help</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border bg-surface">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center gap-3">
              <s.icon className="h-6 w-6 text-primary" aria-hidden="true" />
              <div>
                <p className="font-display text-xl font-bold">{s.value}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-bold md:text-4xl">Coverage we specialize in</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Two products, done properly. We keep our focus narrow so we can explain every line of your
          policy in plain language.
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <article className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
            <img
              src={autoImg}
              alt="Silver sedan parked on a tree-lined city street"
              width={1200}
              height={800}
              loading="lazy"
              className="h-56 w-full object-cover"
            />
            <div className="p-6">
              <Car className="h-6 w-6 text-primary" aria-hidden="true" />
              <h3 className="mt-3 text-2xl font-bold">Auto insurance</h3>
              <p className="mt-2 text-muted-foreground">
                Liability, collision, comprehensive, uninsured motorist, roadside assistance, and
                rental reimbursement while your car is in the shop.
              </p>
              <Button asChild className="mt-5">
                <Link to="/auto">Explore auto coverage</Link>
              </Button>
            </div>
          </article>

          <article className="overflow-hidden rounded-xl border border-border bg-card shadow-card">
            <img
              src={rentersImg}
              alt="Bright apartment living room with plants and a sofa"
              width={1200}
              height={800}
              loading="lazy"
              className="h-56 w-full object-cover"
            />
            <div className="p-6">
              <Home className="h-6 w-6 text-primary" aria-hidden="true" />
              <h3 className="mt-3 text-2xl font-bold">Renters insurance</h3>
              <p className="mt-2 text-muted-foreground">
                Protect your belongings, cover personal liability, and get help with hotel costs if
                your rental becomes unlivable — often for the price of a takeout meal.
              </p>
              <Button asChild className="mt-5">
                <Link to="/renters">Explore renters coverage</Link>
              </Button>
            </div>
          </article>
        </div>
      </section>

      {/* Why us */}
      <section className="bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold md:text-4xl">Why customers stay with us</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-xl border border-border bg-card p-6 shadow-card">
                <h3 className="text-xl font-bold">{r.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-bold md:text-4xl">How your free quote works</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n}>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary font-display text-lg font-bold text-primary-foreground">
                {s.n}
              </span>
              <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-hero">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 lg:grid-cols-[1fr_1fr]">
          <div className="text-navy-foreground">
            <h2 className="text-3xl font-bold md:text-4xl">Ready to see your rate?</h2>
            <p className="mt-3 text-navy-foreground/85">
              Enter your ZIP code, or call and we'll walk through it together.
            </p>
            <a
              href="tel:+18005550142"
              className="mt-4 inline-flex items-center gap-2 font-semibold text-navy-foreground"
            >
              <PhoneCall className="h-5 w-5" aria-hidden="true" /> (800) 555-0142
            </a>
          </div>
          <div className="rounded-xl bg-card p-6 shadow-float">
            <ZipQuoteForm label="Start your free quote by ZIP code" />
          </div>
        </div>
      </section>
    </div>
  );
}
