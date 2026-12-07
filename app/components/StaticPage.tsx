import { Link } from "react-router";

import type { SectionPage } from "../content/sections";
import { PageHeader } from "./PageHeader";

export function StaticPage({ page }: { page: SectionPage }) {
  return (
    <>
      <PageHeader title={page.title} lede={page.lede} />
      <div className="mx-auto max-w-6xl px-4 py-10">
        {page.points ? (
          <ul className="max-w-3xl list-disc space-y-2 pl-5 text-ink/85">
            {page.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        ) : null}
        {page.columns ? (
          <div className="grid gap-4 md:grid-cols-2">
            {page.columns.map((column) => (
              <section key={column.title} className="rounded-xl border border-line bg-white p-5">
                <h2 className="font-serif text-2xl text-navy">{column.title}</h2>
                <p className="mt-3 text-ink/80">{column.body}</p>
              </section>
            ))}
          </div>
        ) : null}
        {page.links ? (
          <ul className="mt-8 flex flex-wrap gap-3">
            {page.links.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="inline-flex rounded-md bg-pine px-4 py-2 text-sm font-semibold text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </>
  );
}
