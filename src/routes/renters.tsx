import { createFileRoute } from "@tanstack/react-router";
import { Building2, Laptop, PawPrint, Scale, Sofa, Umbrella } from "lucide-react";

import { ZipQuoteForm } from "@/components/site/ZipQuoteForm";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import rentersImg from "@/assets/renters.jpg";

export const Route = createFileRoute("/renters")({
  head: () => ({
    meta: [
      { title: "Renters Insurance Quotes by ZIP Code | Heaven Insurance Solutions" },
      {
        name: "description",
        content:
          "Affordable renters insurance for apartments, condos and rental homes. Protect your belongings and liability — free quote by ZIP code.",
      },
      { property: "og:title", content: "Renters Insurance Quotes by ZIP Code" },
      {
        property: "og:description",
        content:
          "Cover your belongings, liability and temporary living costs. Get a free renters insurance quote in minutes.",
      },
    ],
  }),
  component: RentersPage,
});

const coverages = [
  { icon: Sofa, title: "Personal property", body: "Furniture, clothing and appliances covered against fire, theft, smoke and water damage." },
  { icon: Laptop, title: "Electronics & valuables", body: "Laptops, phones, bikes and jewelry, with scheduled limits for high-value items." },
  { icon: Scale, title: "Personal liability", body: "If a guest is injured in your unit or you damage a neighbor's property, this responds." },
  { icon: Building2, title: "Loss of use", body: "Hotel, meals and moving costs when your rental is unlivable after a covered loss." },
  { icon: PawPrint, title: "Pet liability", body: "Optional coverage for dog-related injury claims where your carrier allows it." },
  { icon: Umbrella, title: "Bundle discount", body: "Add renters to your auto policy and most customers lower their combined premium." },
];

const faqs = [
  {
    q: "Does my landlord's insurance cover my stuff?",
    a: "No. Your landlord's policy covers the building itself. Everything you moved in — and your personal liability — is only covered by your own renters policy.",
  },
  {
    q: "How much does renters insurance cost?",
    a: "Most of our renters pay between $12 and $25 a month, depending on ZIP code, coverage limits and deductible. Bundling with auto usually brings the net cost down further.",
  },
  {
    q: "Can I add a roommate or proof of insurance for my lease?",
    a: "Yes. We can name a roommate where the carrier permits it, and we email your landlord an interested-party certificate the same day you bind coverage.",
  },
];

function RentersPage() {
  return (
    <div>
      <section className="bg-gradient-hero">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="text-navy-foreground">
            <h1 className="text-4xl font-bold md:text-5xl">
              Renters insurance that costs less than you think
            </h1>
            <p className="mt-4 max-w-xl text-lg text-navy-foreground/85">
              Coverage for your belongings, your liability and your living costs if you're pushed out
              of your rental — usually for a few dollars a week.
            </p>
          </div>
          <div className="rounded-xl bg-card p-6 shadow-float">
            <h2 className="font-display text-xl font-bold">Free renters quote</h2>
            <div className="mt-4">
              <ZipQuoteForm product="renters" label="Enter your ZIP code" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-bold md:text-4xl">What renters insurance protects</h2>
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
          <img
            src={rentersImg}
            alt="Sunlit apartment living room with plants"
            width={1200}
            height={800}
            loading="lazy"
            className="rounded-xl object-cover shadow-card"
          />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16">
        <div className="rounded-xl border border-border bg-card p-8 shadow-card">
          <h2 className="text-2xl font-bold">See your renters rate</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Free, fast, and no obligation to buy.
          </p>
          <div className="mt-6">
            <ZipQuoteForm product="renters" label="ZIP code" />
          </div>
        </div>
      </section>
    </div>
  );
}
