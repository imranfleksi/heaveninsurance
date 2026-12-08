import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Car,
  CheckCircle2,
  Clock,
  Headphones,
  Home,
  PhoneCall,
  PiggyBank,
  ShieldCheck,
  Star,
  UserCheck,
  Users,
} from "lucide-react";

import { HeroQuoteCard } from "@/components/site/HeroQuoteCard";
import { ZipQuoteForm } from "@/components/site/ZipQuoteForm";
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
    icon: PiggyBank,
    title: "Bundle and save",
    body: "Combine auto and renters coverage and most customers save up to 25% on their total premium.",
  },
  {
    icon: UserCheck,
    title: "Real local agents",
    body: "You get a named agent who knows your state's requirements, not a call-center queue.",
  },
  {
    icon: Headphones,
    title: "Claims you can reach",
    body: "24/7 claims reporting with a follow-up call from our office the next business day.",
  },
];

const products = [
  {
    to: "/auto",
    icon: Car,
    img: autoImg,
    alt: "Silver sedan parked on a tree-lined city street",
    title: "Auto insurance",
    body: "Coverage for the daily commute, the road trip and everything in between — with roadside help and a rental while your car is in the shop.",
    points: ["Liability", "Collision", "Comprehensive", "Roadside help"],
    cta: "Explore auto coverage",
  },
  {
    to: "/renters",
    icon: Home,
    img: rentersImg,
    alt: "Bright apartment living room with plants and a sofa",
    title: "Renters insurance",
    body: "Protect your belongings, cover personal liability and get help with hotel costs if your rental becomes unlivable — often for the price of a takeout meal.",
    points: ["Personal property", "Liability", "Loss of use", "Theft"],
    cta: "Explore renters coverage",
  },
] as const;

const steps = [
  { n: "1", title: "Enter your ZIP", body: "We match you to the carriers and discounts available in your area." },
  { n: "2", title: "Share a few details", body: "Vehicle or apartment info, drivers, and the coverage you want." },
  { n: "3", title: "Compare and bind", body: "Review side-by-side options with an agent and start coverage same day." },
];

function Index() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-soft">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 md:pt-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" /> Licensed independent agency
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] text-primary md:text-[3.5rem]">
              You're in good hands with local coverage you can count on.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Auto and renters insurance from an agency that answers the phone. Choose your coverage,
              enter your ZIP code and see your free quote in minutes.
            </p>
            <div className="mt-8 max-w-xl">
              <HeroQuoteCard />
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="absolute -right-10 -top-10 h-72 w-72 rounded-full bg-sky" aria-hidden="true" />
            <img
              src={heroImg}
              alt="Family standing in the driveway of their home beside their car"
              width={1600}
              height={1008}
              fetchPriority="high"
              className="relative aspect-[4/5] w-full rounded-3xl object-cover shadow-float"
            />
            <div className="absolute -left-8 bottom-10 flex items-center gap-3 rounded-2xl bg-card p-4 shadow-float">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary">
                <Star className="h-5 w-5 fill-primary-foreground text-primary-foreground" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-lg font-extrabold text-primary">4.9 / 5</p>
                <p className="text-xs text-muted-foreground">Average client rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-foreground/15">
                <s.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-2xl font-extrabold">{s.value}</p>
                <p className="text-sm text-primary-foreground/80">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-wider text-primary-glow">Our coverage</p>
          <h2 className="mt-2 text-3xl font-extrabold text-primary md:text-4xl">
            Coverage we specialize in
          </h2>
          <p className="mt-3 text-muted-foreground">
            Two products, done properly. We keep our focus narrow so we can explain every line of your
            policy in plain language.
          </p>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {products.map((p) => (
            <article
              key={p.to}
              className="group overflow-hidden rounded-2xl border border-border bg-card shadow-card transition hover:-translate-y-1 hover:shadow-float"
            >
              <div className="relative">
                <img
                  src={p.img}
                  alt={p.alt}
                  width={1200}
                  height={800}
                  loading="lazy"
                  className="h-60 w-full object-cover"
                />
                <span className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-xl bg-card shadow-card">
                  <p.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                </span>
              </div>
              <div className="p-7">
                <h3 className="text-2xl font-extrabold text-primary">{p.title}</h3>
                <p className="mt-2 text-muted-foreground">{p.body}</p>
                <ul className="mt-5 grid grid-cols-2 gap-2 text-sm">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <Link
                  to={p.to}
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
                >
                  {p.cta} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className="bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-sm font-bold uppercase tracking-wider text-primary-glow">Why Alpha Nationwide</p>
          <h2 className="mt-2 text-3xl font-extrabold text-primary md:text-4xl">Why customers stay with us</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-2xl border border-border bg-card p-7 shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent">
                  <r.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <p className="text-sm font-bold uppercase tracking-wider text-primary-glow">Simple process</p>
        <h2 className="mt-2 text-3xl font-extrabold text-primary md:text-4xl">How your free quote works</h2>
        <div className="relative mt-12 grid gap-10 md:grid-cols-3">
          <div className="absolute left-0 right-0 top-6 hidden h-0.5 bg-border md:block" aria-hidden="true" />
          {steps.map((s) => (
            <div key={s.n} className="relative">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary font-display text-lg font-bold text-primary-foreground ring-8 ring-background">
                {s.n}
              </span>
              <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-20">
        <div className="mx-auto grid max-w-6xl items-center gap-8 overflow-hidden rounded-3xl bg-gradient-hero px-6 py-12 md:px-12 lg:grid-cols-2">
          <div className="text-navy-foreground">
            <h2 className="text-3xl font-extrabold md:text-4xl">Ready to see your rate?</h2>
            <p className="mt-3 text-navy-foreground/85">
              Enter your ZIP code, or call and we'll walk through it together.
            </p>
            <a
              href="tel:+13464267637"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-navy-foreground/10 px-4 py-2 font-semibold text-navy-foreground hover:bg-navy-foreground/20"
            >
              <PhoneCall className="h-5 w-5" aria-hidden="true" /> (346) 426-7637
            </a>
          </div>
          <div className="rounded-2xl bg-card p-6 shadow-float">
            <ZipQuoteForm label="Start your free quote by ZIP code" />
          </div>
        </div>
      </section>
    </div>
  );
}
