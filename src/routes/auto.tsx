import { createFileRoute } from "@tanstack/react-router";
import { Car, CircleDollarSign, LifeBuoy, ShieldCheck, Truck, Wrench } from "lucide-react";

import { ZipQuoteForm } from "@/components/site/ZipQuoteForm";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import autoImg from "@/assets/auto.jpg";

export const Route = createFileRoute("/auto")({
  head: () => ({
    meta: [
      { title: "Auto Insurance Quotes by ZIP Code | Heaven Insurance Solutions" },
      {
        name: "description",
        content:
          "Compare auto insurance coverage — liability, collision, comprehensive and roadside. Enter your ZIP code for a free car insurance quote.",
      },
      { property: "og:title", content: "Auto Insurance Quotes by ZIP Code" },
      {
        property: "og:description",
        content:
          "Liability, collision, comprehensive and roadside coverage from licensed local agents. Free quote by ZIP code.",
      },
    ],
  }),
  component: AutoPage,
});

const coverages = [
  { icon: ShieldCheck, title: "Liability", body: "Bodily injury and property damage protection that meets or exceeds your state minimum." },
  { icon: Car, title: "Collision", body: "Repairs or replaces your vehicle after a crash, regardless of who was at fault." },
  { icon: Truck, title: "Comprehensive", body: "Covers theft, hail, fire, falling objects, vandalism and animal strikes." },
  { icon: LifeBuoy, title: "Uninsured motorist", body: "Steps in when the other driver has no coverage or not nearly enough." },
  { icon: Wrench, title: "Roadside & rental", body: "Towing, lockouts, jump starts, and a rental car while yours is repaired." },
  { icon: CircleDollarSign, title: "Discounts", body: "Safe driver, multi-car, bundling, good student, telematics and paid-in-full savings." },
];

const faqs = [
  {
    q: "Why does my ZIP code change my auto rate?",
    a: "Rates are filed by territory. Claim frequency, repair costs, theft rates and weather risk all vary by ZIP, so two neighboring towns can price differently for the same driver.",
  },
  {
    q: "How much coverage do I actually need?",
    a: "State minimums are a floor, not a plan. Most of our clients carry higher liability limits plus uninsured motorist coverage, since a single at-fault injury claim can far exceed minimum limits.",
  },
  {
    q: "Can I keep my current coverage dates?",
    a: "Yes. We can set your new policy to start the day your old one ends so you never have a gap, which also protects your continuous-coverage discount.",
  },
];

function AutoPage() {
  return (
    <div>
      <section className="bg-gradient-hero">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="text-navy-foreground">
            <h1 className="text-4xl font-bold md:text-5xl">Auto insurance built around how you drive</h1>
            <p className="mt-4 max-w-xl text-lg text-navy-foreground/85">
              We shop your profile across our carriers, apply every discount you qualify for, and
              explain what each coverage actually pays for.
            </p>
          </div>
          <div className="rounded-xl bg-card p-6 shadow-float">
            <h2 className="font-display text-xl font-bold">Free auto quote</h2>
            <div className="mt-4">
              <ZipQuoteForm product="auto" label="Enter your ZIP code" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-bold md:text-4xl">What your policy can include</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {coverages.map((c) => (
            <div key={c.title} className="rounded-xl border border-border bg-card p-6 shadow-card">
              <c.icon className="h-6 w-6 text-primary" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-bold">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
          <img
            src={autoImg}
            alt="Silver sedan parked on a sunny street"
            width={1200}
            height={800}
            loading="lazy"
            className="rounded-xl object-cover shadow-card"
          />
          <div>
            <h2 className="text-3xl font-bold">Common questions</h2>
            <Accordion type="single" collapsible className="mt-4">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`item-${i}`}>
                  <AccordionTrigger className="text-left font-semibold">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16">
        <div className="rounded-xl border border-border bg-card p-8 shadow-card">
          <h2 className="text-2xl font-bold">Check your rate now</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            It takes about two minutes and there's no obligation to buy.
          </p>
          <div className="mt-6">
            <ZipQuoteForm product="auto" label="ZIP code" />
          </div>
        </div>
      </section>
    </div>
  );
}
