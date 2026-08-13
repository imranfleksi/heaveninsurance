import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  BadgeCheck,
  Car,
  CheckCircle2,
  Clock,
  Home,
  Loader2,
  Lock,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";


type QuoteSearch = { zip?: string | undefined; product?: "auto" | "renters" | undefined };

export const Route = createFileRoute("/quote")({
  validateSearch: (search: Record<string, unknown>): QuoteSearch => {
    const rawZip = search["zip"];
    const rawProduct = search["product"];
    return {
      zip: typeof rawZip === "string" ? rawZip.replace(/\D/g, "").slice(0, 5) : undefined,
      product: rawProduct === "renters" ? "renters" : rawProduct === "auto" ? "auto" : undefined,
    };
  },
  head: () => ({
    meta: [
      { title: "Free Insurance Quote | Auto & Renters | Heaven Insurance Solutions" },
      {
        name: "description",
        content:
          "Request a free auto or renters insurance quote. Enter your ZIP code and coverage details and a licensed agent will follow up the same business day.",
      },
      { property: "og:title", content: "Free Insurance Quote — Auto & Renters" },
      {
        property: "og:description",
        content: "Tell us your ZIP code and coverage needs for a free, no-obligation quote.",
      },
    ],
  }),
  component: QuotePage,
});

function QuotePage() {
  const { zip: zipParam, product } = Route.useSearch();
  const navigate = useNavigate();

  const [zip, setZip] = useState(zipParam ?? "");
  const [wantsAuto, setWantsAuto] = useState(product !== "renters");
  const [wantsRenters, setWantsRenters] = useState(product === "renters");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    if (!/^\d{5}$/.test(zip)) {
      setError("Please enter a valid 5-digit ZIP code.");
      return;
    }
    if (!wantsAuto && !wantsRenters) {
      setError("Select at least one coverage type.");
      return;
    }
    setError(null);
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      navigate({
        to: "/quote",
        search: { zip, product: wantsAuto ? "auto" : "renters" },
        replace: true,
      });
    }, 1100);
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl animate-in fade-in slide-in-from-bottom-4 px-4 py-24 text-center duration-500">
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/15">
          <CheckCircle2 className="h-11 w-11 text-primary" aria-hidden="true" />
        </span>
        <h1 className="mt-6 text-3xl font-bold md:text-4xl">Your quote request is in</h1>
        <p className="mt-4 text-muted-foreground">
          A licensed agent is pulling rates for ZIP {zip} and will reach out the same business day.
          Need it sooner? Call{" "}
          <a href="tel:+13464267637" className="font-semibold text-primary hover:underline">
            (346) 426-7637
          </a>
          .
        </p>
        <Button className="mt-8" onClick={() => setSubmitted(false)}>
          Start another quote
        </Button>
      </div>
    );
  }

  const coverage = [
    {
      key: "auto" as const,
      icon: Car,
      title: "Auto insurance",
      body: "Cars, trucks, SUVs and motorcycles",
      checked: wantsAuto,
      toggle: () => setWantsAuto((v) => !v),
    },
    {
      key: "renters" as const,
      icon: Home,
      title: "Renters insurance",
      body: "Apartments, condos and rental homes",
      checked: wantsRenters,
      toggle: () => setWantsRenters((v) => !v),
    },
  ];

  return (
    <div>
      <section className="bg-gradient-hero">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-primary-foreground">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Free quote · 2 minutes
          </span>
          <h1 className="mt-5 max-w-2xl text-4xl font-bold text-navy-foreground md:text-5xl">
            Let's build your <span className="text-primary">best rate</span>
          </h1>
          <p className="mt-4 max-w-xl text-navy-foreground/80">
            {zipParam
              ? `Great news — we write coverage in ZIP ${zipParam}. Finish these details and a licensed agent takes it from here.`
              : "Rates are filed by ZIP code, so we start there. Everything below stays with our agency."}
          </p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-navy-foreground/85">
            <span className="flex items-center gap-2">
              <BadgeCheck className="h-4 w-4 text-primary" aria-hidden="true" /> Licensed local agents
            </span>
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" aria-hidden="true" /> Same-day follow up
            </span>
            <span className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-primary" aria-hidden="true" /> Never sold to third parties
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1.6fr_1fr]">
        <form
          onSubmit={onSubmit}
          className="animate-in fade-in slide-in-from-bottom-3 grid gap-8 rounded-2xl border border-border bg-card p-6 shadow-float duration-500 md:p-8"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <Label htmlFor="zip">ZIP code</Label>
              <div className="relative mt-2">
                <MapPin
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary"
                  aria-hidden="true"
                />
                <Input
                  id="zip"
                  name="zip"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={5}
                  value={zip}
                  onChange={(e) => setZip(e.target.value.replace(/\D/g, "").slice(0, 5))}
                  placeholder="77479"
                  className="pl-9 font-semibold tracking-wider"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="housing">Current coverage</Label>
              <select
                id="housing"
                name="currentCoverage"
                defaultValue="insured"
                className="mt-2 h-9 w-full rounded-md border border-input bg-card px-3 text-sm text-card-foreground outline-none focus:border-primary focus:ring-2 focus:ring-ring/40"
              >
                <option value="insured">I have insurance now</option>
                <option value="lapsed">My coverage lapsed</option>
                <option value="new">First-time buyer</option>
              </select>
            </div>
          </div>

          <fieldset>
            <legend className="text-sm font-semibold">What should we quote?</legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {coverage.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={item.toggle}
                  aria-pressed={item.checked}
                  className={
                    item.checked
                      ? "flex items-start gap-3 rounded-xl border-2 border-primary bg-primary/10 p-4 text-left shadow-card transition"
                      : "flex items-start gap-3 rounded-xl border-2 border-border p-4 text-left transition hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-card"
                  }
                >
                  <span
                    className={
                      item.checked
                        ? "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground"
                        : "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground"
                    }
                  >
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="flex items-center gap-2 font-semibold">
                      {item.title}
                      {item.checked && (
                        <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
                      )}
                    </span>
                    <span className="block text-sm text-muted-foreground">{item.body}</span>
                  </span>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <Label htmlFor="name">Full name</Label>
              <Input id="name" name="name" autoComplete="name" required className="mt-2" placeholder="Jordan Reyes" />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="mt-2"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                className="mt-2"
                placeholder="(555) 123-4567"
              />
            </div>
            <div>
              <Label htmlFor="contactTime">Best time to reach you</Label>
              <select
                id="contactTime"
                name="contactTime"
                defaultValue="morning"
                className="mt-2 h-9 w-full rounded-md border border-input bg-card px-3 text-sm text-card-foreground outline-none focus:border-primary focus:ring-2 focus:ring-ring/40"
              >
                <option value="morning">Morning</option>
                <option value="afternoon">Afternoon</option>
                <option value="evening">Evening</option>
              </select>
            </div>
          </div>

          {error && (
            <p role="alert" className="text-sm font-medium text-destructive">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-4">
            <Button type="submit" size="lg" disabled={submitting} className="px-8">
              {submitting ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                  Sending your request…
                </span>
              ) : (
                "Get my free quote"
              )}
            </Button>
            <p className="text-xs text-muted-foreground">
              Submitting requests a quote only. It does not bind coverage.
            </p>
          </div>
        </form>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
            <h2 className="font-display text-lg font-bold">How it works</h2>
            <ol className="mt-4 space-y-4">
              {[
                "Tell us your ZIP and what to cover",
                "We compare carriers and discounts",
                "A licensed agent calls with your options",
              ].map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                  <span className="text-sm text-muted-foreground">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl bg-navy p-6 text-navy-foreground shadow-float">
            <h2 className="font-display text-lg font-bold">Rather talk it through?</h2>
            <p className="mt-2 text-sm text-navy-foreground/80">
              Our office answers on the first ring, Mon–Fri 8am–6pm CT.
            </p>
            <a
              href="tel:+13464267637"
              className="mt-4 inline-flex items-center gap-2 text-lg font-bold text-primary hover:underline"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              (346) 426-7637
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
