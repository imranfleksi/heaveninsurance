import { Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-primary" aria-hidden="true" />
            <span className="font-display text-lg font-bold">Heaven Insurance Solutions</span>
          </div>
          <p className="mt-3 max-w-sm text-sm text-navy-foreground/75">
            An independent insurance agency helping drivers and renters find dependable coverage at
            a price that fits. Licensed and locally owned.
          </p>
          <p className="mt-4 text-sm text-navy-foreground/75">
            1420 Cedar Avenue, Suite 210
            <br />
            Springfield, IL 62704
            <br />
            <a href="tel:+18005550142" className="font-semibold hover:underline">
              (800) 555-0142
            </a>
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide">Coverage</h3>
          <ul className="mt-3 space-y-2 text-sm text-navy-foreground/80">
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
          <h3 className="text-sm font-bold uppercase tracking-wide">Agency</h3>
          <ul className="mt-3 space-y-2 text-sm text-navy-foreground/80">
            <li>
              <Link to="/contact" className="hover:underline">
                Contact us
              </Link>
            </li>
            <li>
              <a href="tel:+18005550142" className="hover:underline">
                Claims help
              </a>
            </li>
            <li>Mon–Fri, 8am–6pm CT</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-foreground/15 px-4 py-6">
        <p className="mx-auto max-w-6xl text-xs text-navy-foreground/60">
          © {new Date().getFullYear()} Heaven Insurance Solutions. Quotes are estimates and are not
          a contract or a binder of insurance. Coverage, discounts and availability vary by state and
          are subject to underwriting review.
        </p>
      </div>
    </footer>
  );
}
