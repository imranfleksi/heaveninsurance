import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { CheckCircle2, MapPin } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
      { title: "Free Insurance Quote | Auto & Renters | Summit Shield Insurance" },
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
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\d{5}$/.test(zip)) {
      setError("Please enter a valid 5-digit ZIP code.");
      return;
    }
    if (!wantsAuto && !wantsRenters) {
      setError("Select at least one coverage type.");
      return;
    }
    setError(null);
    setSubmitted(true);
    navigate({
      to: "/quote",
      search: { zip, product: wantsAuto ? "auto" : "renters" },
      replace: true,
    });
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-primary" aria-hidden="true" />
        <h1 className="mt-6 text-3xl font-bold md:text-4xl">Your quote request is in</h1>
        <p className="mt-4 text-muted-foreground">
          A licensed agent is pulling rates for ZIP {zip} and will reach out the same business day.
          Need it sooner? Call{" "}
          <a href="tel:+18005550142" className="font-semibold text-primary hover:underline">
            (800) 555-0142
          </a>
          .
        </p>
        <Button className="mt-8" onClick={() => setSubmitted(false)}>
          Start another quote
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-bold md:text-5xl">Your free insurance quote</h1>
        <p className="mt-4 text-muted-foreground">
          Rates are filed by ZIP code, so we start there. Everything below stays with our agency —
          no sharing your details with a dozen carriers you've never heard of.
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        className="mt-10 grid gap-8 rounded-xl border border-border bg-card p-6 shadow-card md:p-8"
      >
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <Label htmlFor="zip">ZIP code</Label>
            <div className="relative mt-2">
              <MapPin
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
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
                placeholder="62704"
                className="pl-9"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="housing">Current coverage</Label>
            <Select defaultValue="insured">
              <SelectTrigger id="housing" className="mt-2">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="insured">I have insurance now</SelectItem>
                <SelectItem value="lapsed">My coverage lapsed</SelectItem>
                <SelectItem value="new">First-time buyer</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <fieldset>
          <legend className="text-sm font-semibold">What should we quote?</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-border p-4 transition hover:border-primary">
              <Checkbox
                checked={wantsAuto}
                onCheckedChange={(v) => setWantsAuto(v === true)}
                aria-label="Auto insurance"
              />
              <span>
                <span className="block font-semibold">Auto insurance</span>
                <span className="block text-sm text-muted-foreground">
                  Cars, trucks, SUVs and motorcycles
                </span>
              </span>
            </label>
            <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-border p-4 transition hover:border-primary">
              <Checkbox
                checked={wantsRenters}
                onCheckedChange={(v) => setWantsRenters(v === true)}
                aria-label="Renters insurance"
              />
              <span>
                <span className="block font-semibold">Renters insurance</span>
                <span className="block text-sm text-muted-foreground">
                  Apartments, condos and rental homes
                </span>
              </span>
            </label>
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
            <Select defaultValue="morning">
              <SelectTrigger id="contactTime" className="mt-2">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="morning">Morning</SelectItem>
                <SelectItem value="afternoon">Afternoon</SelectItem>
                <SelectItem value="evening">Evening</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {error && (
          <p role="alert" className="text-sm font-medium text-destructive">
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-4">
          <Button type="submit" size="lg" className="px-8">
            Get my free quote
          </Button>
          <p className="text-xs text-muted-foreground">
            Submitting requests a quote only. It does not bind coverage.
          </p>
        </div>
      </form>
    </div>
  );
}
