import { Link } from "react-router";

import type { Route } from "./+types/areas";
import { PageHeader } from "../components/PageHeader";
import { db } from "../lib/db.server";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Area guides | Henosis Properties" }];
}

export async function loader() {
  const areas = await db.area.findMany({ orderBy: { title: "asc" } });
  return { areas };
}

export default function Areas({ loaderData }: Route.ComponentProps) {
  return (
    <main>
      <PageHeader
        title="Area guides"
        lede="Short notes on the Leeds neighbourhoods the offices cover. Each guide is a starting point, not a full local history."
      />
      <ul className="mx-auto grid max-w-6xl gap-4 px-4 py-10 md:grid-cols-2">
        {loaderData.areas.map((area) => (
          <li key={area.id} className="rounded-xl border border-line bg-white p-5">
            <h2 className="font-serif text-2xl text-navy">
              <Link to={`/areas/${area.slug}`}>{area.title}</Link>
            </h2>
            <p className="mt-2 text-ink/80">{area.summary}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
