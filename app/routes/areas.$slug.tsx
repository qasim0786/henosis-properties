import { Link } from "react-router";

import type { Route } from "./+types/areas.$slug";
import { PageHeader } from "../components/PageHeader";
import { db } from "../lib/db.server";

export function meta({ loaderData }: Route.MetaArgs) {
  return [{ title: `${loaderData.title} | Henosis Properties` }];
}

export async function loader({ params }: Route.LoaderArgs) {
  const area = await db.area.findUnique({ where: { slug: params.slug } });
  if (!area) throw new Response("Not found", { status: 404 });
  return area;
}

export default function AreaGuide({ loaderData }: Route.ComponentProps) {
  return (
    <main>
      <PageHeader title={loaderData.title} lede={loaderData.summary} />
      <div className="mx-auto max-w-3xl px-4 py-10">
        <p className="leading-relaxed text-ink/85">{loaderData.body}</p>
        <p className="mt-6">
          <Link
            to={`/properties?q=${encodeURIComponent(loaderData.title)}`}
            className="text-sm font-semibold text-pine"
          >
            Search properties in {loaderData.title}
          </Link>
        </p>
      </div>
    </main>
  );
}
