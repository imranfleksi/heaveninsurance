import { Link } from "@tanstack/react-router";
import { Menu, Phone, ShieldCheck } from "lucide-react";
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
    <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link to="/" className="flex items-center gap-2" aria-label="Heaven Insurance Solutions home">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary">
            <ShieldCheck className="h-5 w-5 text-primary-foreground" aria-hidden="true" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">
            Heaven <span className="text-primary">Insurance</span> Solutions
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
              activeProps={{ className: "text-sm font-semibold text-primary" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="tel:+18005550142"
            className="hidden items-center gap-2 text-sm font-semibold text-foreground lg:flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            (800) 555-0142
          </a>
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link to="/quote">Free quote</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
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
              className="block py-2 text-sm font-semibold text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
