import { Link } from "@tanstack/react-router";
import { Clock, MapPin, Phone, ShieldCheck } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <ShieldCheck className="h-5 w-5 text-primary-foreground" aria-hidden="true" />
            </span>
            <span className="font-display text-lg font-bold">Alpha Nationwide Insurance</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-navy-foreground/75">
            An independent insurance agency helping drivers and renters find dependable coverage at
            a price that fits. Licensed and locally owned.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-navy-foreground/85">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-glow" aria-hidden="true" />
              <span>
                2710 Grants Lake Blvd
                <br />
                Sugar Land, TX 77479
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary-glow" aria-hidden="true" />
              <a href="tel:+13464267637" className="font-semibold hover:underline">
                (346) 426-7637
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary-glow" aria-hidden="true" />
              <span>Mon–Fri, 8am–6pm CT</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-navy-foreground/60">Coverage</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link to="/auto" className="hover:underline">
                Auto insurance
              </Link>
            </li>
            <li>
              <Link to="/renters" className="hover:underline">
                Renters insurance
              </Link>
            </li>
            <li>
              <Link to="/quote" className="hover:underline">
                Free insurance quote
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-navy-foreground/60">Agency</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link to="/contact" className="hover:underline">
                Contact us
              </Link>
            </li>
            <li>
              <a href="tel:+13464267637" className="hover:underline">
                Claims help
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-foreground/15 px-4 py-6">
        <p className="mx-auto max-w-6xl text-xs leading-relaxed text-navy-foreground/60">
          © {new Date().getFullYear()}&nbsp;Alpha Nationwide Insurance. Quotes are estimates and are not
          a contract or a binder of insurance. Coverage, discounts and availability vary by state and
          are subject to underwriting review.
        </p>
      </div>
    </footer>
  );
}
