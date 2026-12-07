import { useRouteLoaderData } from "react-router";

import type { Route } from "./+types/contact";
import { PageHeader } from "../components/PageHeader";
import { telHref } from "../lib/format";
import type { loader as rootLoader } from "../root";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Contact | Henosis Properties" }];
}

export default function Contact() {
  const data = useRouteLoaderData<typeof rootLoader>("root");
  const offices = data?.offices ?? [];

  return (
    <main>
      <PageHeader
        title="Contact"
        lede="Call the office that covers the property. A general enquiry form will be added in a later pass."
      />
      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-10 md:grid-cols-3">
        {offices.map((office) => (
          <article key={office.id} className="rounded-xl border border-line bg-white p-5">
            <h2 className="font-serif text-2xl text-navy">{office.name}</h2>
            <p className="mt-3 text-sm text-ink/80">
              {office.addressLine1}
              <br />
              {office.city} {office.postcode}
            </p>
            <p className="mt-3 text-sm">
              <a className="font-semibold text-pine" href={telHref(office.phone)}>
                {office.phone}
              </a>
              <br />
              <a className="text-pine" href={`mailto:${office.email}`}>
                {office.email}
              </a>
            </p>
            <p className="mt-3 text-sm text-ink/70">{office.hours}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
