import { Link, useRouteLoaderData } from "react-router";

import { telHref } from "../lib/format";
import type { loader as rootLoader } from "../root";

export function Footer() {
  const data = useRouteLoaderData<typeof rootLoader>("root");
  const offices = data?.offices ?? [];

  return (
    <footer className="mt-auto border-t border-line bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-3">
        {offices.map((office) => (
          <section key={office.id}>
            <h2 className="font-serif text-lg">{office.name}</h2>
            <p className="mt-2 text-sm text-white/80">
              {office.addressLine1}
              <br />
              {office.city} {office.postcode}
            </p>
            <p className="mt-2 text-sm">
              <a className="hover:underline" href={telHref(office.phone)}>
                {office.phone}
              </a>
              <br />
              <a className="hover:underline" href={`mailto:${office.email}`}>
                {office.email}
              </a>
            </p>
            <p className="mt-2 text-sm text-white/70">{office.hours}</p>
          </section>
        ))}
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-x-4 gap-y-2 px-4 py-4 text-sm text-white/80">
          <Link to="/properties" className="hover:text-white">
            Properties
          </Link>
          <Link to="/selling" className="hover:text-white">
            Selling
          </Link>
          <Link to="/exclusive" className="hover:text-white">
            Exclusive
          </Link>
          <Link to="/buying" className="hover:text-white">
            Buying
          </Link>
          <Link to="/landlords" className="hover:text-white">
            Landlords
          </Link>
          <Link to="/tenants" className="hover:text-white">
            Tenants
          </Link>
          <Link to="/commercial" className="hover:text-white">
            Commercial
          </Link>
          <Link to="/investments" className="hover:text-white">
            Investments
          </Link>
          <Link to="/legal/privacy" className="hover:text-white">
            Privacy
          </Link>
          <Link to="/legal/terms" className="hover:text-white">
            Terms
          </Link>
          <Link to="/legal/cookies" className="hover:text-white">
            Cookies
          </Link>
          <Link to="/legal/complaints" className="hover:text-white">
            Complaints
          </Link>
          <Link to="/legal/fees" className="hover:text-white">
            Fees
          </Link>
        </div>
        <p className="mx-auto max-w-7xl px-4 pb-6 text-xs text-white/60">
          Henosis Properties. Sample listings for the Leeds office skeleton.
        </p>
      </div>
    </footer>
  );
}
