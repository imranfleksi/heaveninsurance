import { Car, CheckCircle2, Home } from "lucide-react";
import { useState } from "react";

import { ZipQuoteForm } from "@/components/site/ZipQuoteForm";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "auto", label: "Auto", icon: Car },
  { id: "renters", label: "Renters", icon: Home },
] as const;

export function HeroQuoteCard() {
  const [product, setProduct] = useState<"auto" | "renters">("auto");

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-float md:p-7">
      <p className="text-sm font-semibold text-muted-foreground">What would you like to insure?</p>
      <div className="mt-3 grid grid-cols-2 gap-3" role="group" aria-label="Choose coverage">
        {tabs.map((t) => {
          const active = product === t.id;
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={active}
              onClick={() => setProduct(t.id)}
              className={cn(
                "flex items-center justify-center gap-2 rounded-xl border-2 px-4 py-3.5 font-display text-base font-bold transition",
                active
                  ? "border-primary bg-accent text-primary"
                  : "border-border bg-card text-foreground/70 hover:border-primary/40 hover:text-primary",
              )}
            >
              <t.icon className="h-5 w-5" aria-hidden="true" />
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="mt-5">
        <ZipQuoteForm key={product} product={product} label="Enter your ZIP code" />
      </div>

      <ul className="mt-5 grid gap-2 border-t border-border pt-5 text-sm text-muted-foreground sm:grid-cols-2">
        {["No credit card needed", "Bundle and save up to 25%", "Licensed local agents", "Same-day coverage"].map(
          (item) => (
            <li key={item} className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              {item}
            </li>
          ),
        )}
      </ul>
    </div>
  );
}
