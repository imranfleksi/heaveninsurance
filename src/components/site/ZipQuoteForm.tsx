import { useNavigate } from "@tanstack/react-router";
import { Loader2, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

type Props = {
  product?: "auto" | "renters";
  label?: string;
  variant?: "light" | "dark";
};

export function ZipQuoteForm({ product = "auto", label, variant = "light" }: Props) {
  const navigate = useNavigate();
  const [zip, setZip] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (pending) return;
    if (!/^\d{5}$/.test(zip)) {
      setError("Please enter a valid 5-digit ZIP code.");
      return;
    }
    setError(null);
    setPending(true);
    timer.current = setTimeout(() => {
      navigate({ to: "/quote", search: { zip, product } });
    }, 900);
  }


  return (
    <form onSubmit={onSubmit} className="w-full">
      <label
        htmlFor={`zip-${product}`}
        className={
          variant === "dark"
            ? "block text-sm font-semibold text-navy-foreground/80"
            : "block text-sm font-semibold text-muted-foreground"
        }
      >
        {label ?? "Enter your ZIP code to start your free quote"}
      </label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <MapPin
            className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            id={`zip-${product}`}
            name="zip"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={5}
            placeholder="ZIP code"
            value={zip}
            onChange={(e) => setZip(e.target.value.replace(/\D/g, "").slice(0, 5))}
            className="h-14 w-full rounded-md border border-input bg-card pl-11 pr-4 text-lg font-medium text-card-foreground shadow-sm outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/40"
          />
        </div>
        <Button type="submit" size="lg" className="h-14 px-8 text-base font-semibold">
          Get my quote
        </Button>
      </div>
      <p
        role={error ? "alert" : undefined}
        className={
          error
            ? "mt-2 text-sm font-medium text-destructive"
            : variant === "dark"
              ? "mt-2 text-xs text-navy-foreground/70"
              : "mt-2 text-xs text-muted-foreground"
        }
      >
        {error ?? "Free, no obligation. Takes about 2 minutes."}
      </p>
    </form>
  );
}
