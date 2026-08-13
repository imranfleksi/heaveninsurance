import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { ZipQuoteForm } from "@/components/site/ZipQuoteForm";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Our Insurance Agents | Heaven Insurance Solutions" },
      {
        name: "description",
        content:
          "Call, email or visit Heaven Insurance Solutions in Springfield, IL. Licensed agents available Monday through Friday for auto and renters coverage.",
      },
      { property: "og:title", content: "Contact Heaven Insurance Solutions" },
      {
        property: "og:description",
        content: "Talk to a licensed local agent about auto and renters insurance coverage.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-bold md:text-5xl">Talk to a licensed agent</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Questions about coverage, a renewal, or a claim? Reach our office directly — you'll speak
        with the same team that writes your policy.
      </p>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <div className="space-y-6">
          {[
            { icon: Phone, title: "Phone", body: "(800) 555-0142", href: "tel:+18005550142" },
            { icon: Mail, title: "Email", body: "quotes@heaveninsurance.example", href: "mailto:quotes@heaveninsurance.example" },
            { icon: MapPin, title: "Office", body: "1420 Cedar Avenue, Suite 210, Springfield, IL 62704" },
            { icon: Clock, title: "Hours", body: "Monday–Friday, 8am–6pm CT · Claims reporting 24/7" },
          ].map((item) => (
            <div key={item.title} className="flex gap-4 rounded-xl border border-border bg-card p-5 shadow-card">
              <item.icon className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h2 className="font-bold">{item.title}</h2>
                {item.href ? (
                  <a href={item.href} className="text-muted-foreground hover:text-primary">
                    {item.body}
                  </a>
                ) : (
                  <p className="text-muted-foreground">{item.body}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-gradient-hero p-8 shadow-float">
          <h2 className="font-display text-2xl font-bold text-navy-foreground">
            Prefer to start online?
          </h2>
          <p className="mt-2 text-sm text-navy-foreground/80">
            Enter your ZIP code and we'll pick up the quote from there.
          </p>
          <div className="mt-6 rounded-lg bg-card p-5">
            <ZipQuoteForm label="ZIP code" />
          </div>
        </div>
      </div>
    </div>
  );
}
