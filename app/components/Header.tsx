import { useState } from "react";
import { Link, useRouteLoaderData } from "react-router";

import { telHref } from "../lib/format";
import type { loader as rootLoader } from "../root";

const primary = [
  { to: "/properties", label: "Properties" },
  { to: "/selling", label: "Selling" },
  { to: "/exclusive", label: "Exclusive" },
  { to: "/buying", label: "Buying" },
  { to: "/landlords", label: "Landlords" },
  { to: "/tenants", label: "Tenants" },
  { to: "/commercial", label: "Commercial" },
  { to: "/investments", label: "Investments" },
  { to: "/careers", label: "Careers" },
];

const secondary = [
  { to: "/valuation", label: "Book a valuation" },
  { to: "/about", label: "About" },
  { to: "/team", label: "Meet the team" },
  { to: "/areas", label: "Area guides" },
  { to: "/mortgages", label: "Mortgages" },
  { to: "/property-finder", label: "Property finder" },
  { to: "/repairs", label: "Report a repair" },
  { to: "/calculators/stamp-duty", label: "Stamp duty calculator" },
  { to: "/calculators/capital-gains", label: "Capital gains calculator" },
  { to: "/calculators/rental-yield", label: "Rental yield calculator" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const data = useRouteLoaderData<typeof rootLoader>("root");
  const offices = data?.offices ?? [];
  const [open, setOpen] = useState(false);

  return (
    <header className="relative border-b border-line bg-white">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-navy font-serif text-lg text-white">
            H
          </span>
          <span>
            <span className="block font-serif text-xl leading-none text-navy">Henosis</span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-ink/60">
              Properties
            </span>
          </span>
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-x-3 text-sm text-navy lg:flex">
          {primary.map((item) => (
            <Link key={item.to} to={item.to} className="hover:text-pine">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link
            to="/valuation"
            className="hidden rounded-md bg-pine px-3 py-2 text-sm font-semibold text-white hover:bg-pine/90 sm:inline-flex"
          >
            Get a valuation
          </Link>
          <button
            type="button"
            className="rounded-md bg-navy px-3 py-2 text-sm font-semibold text-white"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            Menu
          </button>
        </div>
      </div>

      {open ? (
        <nav className="absolute right-4 top-16 z-30 w-72 rounded-xl border border-line bg-white p-4 shadow-lg">
          <ul className="space-y-2 text-sm lg:hidden">
            {primary.map((item) => (
              <li key={item.to}>
                <Link to={item.to} onClick={() => setOpen(false)} className="text-navy">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-2 space-y-2 border-t border-line pt-2 text-sm lg:mt-0 lg:border-0 lg:pt-0">
            {secondary.map((item) => (
              <li key={item.to}>
                <Link to={item.to} onClick={() => setOpen(false)} className="text-navy">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      {offices.length > 0 ? (
        <div className="bg-navy text-white">
          <ul className="mx-auto flex max-w-7xl flex-wrap gap-x-6 gap-y-1 px-4 py-2 text-sm">
            {offices.map((office) => (
              <li key={office.id}>
                <span className="text-white/70">{office.name.replace("Henosis ", "")}: </span>
                <a className="font-medium hover:underline" href={telHref(office.phone)}>
                  {office.phone}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
