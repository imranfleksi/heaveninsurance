import { Link } from "@tanstack/react-router";
import { Clock, Menu, Phone, ShieldCheck, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

const nav = [
  { to: "/auto", label: "Auto Insurance" },
  { to: "/renters", label: "Renters Insurance" },
  { to: "/quote", label: "Free Quote" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-navy text-navy-foreground">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between gap-4 px-4 text-xs font-medium">
          <p className="flex items-center gap-2 text-navy-foreground/80">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            Licensed agents · Mon–Fri, 8am–6pm CT
          </p>
          <a href="tel:+13464267637" className="flex items-center gap-1.5 font-semibold hover:underline">
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            (346) 426-7637
          </a>
        </div>
      </div>

      <div className="border-b border-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-4">
          <Link to="/" className="flex min-w-0 items-center gap-2.5" aria-label="Alpha Nationwide Insurance home">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary shadow-card">
              <ShieldCheck className="h-5 w-5 text-primary-foreground" aria-hidden="true" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-display text-lg font-extrabold tracking-tight text-primary">
                Alpha Nationwide
              </span>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Insurance
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-md px-3 py-2 text-sm font-semibold text-foreground/80 transition-colors hover:bg-accent hover:text-primary"
                activeProps={{ className: "bg-accent text-primary" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild className="hidden rounded-full px-6 font-semibold sm:inline-flex">
              <Link to="/quote">Get a free quote</Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </Button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-border bg-card px-4 py-3 md:hidden">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="block rounded-md px-2 py-2.5 text-sm font-semibold text-foreground hover:bg-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
