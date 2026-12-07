import type { Route } from "./+types/legal";
import { StaticPage } from "../components/StaticPage";
import { legalPages } from "../content/sections";

export function meta({ loaderData }: Route.MetaArgs) {
  return [{ title: `${loaderData.title} | Henosis Properties` }];
}

export async function loader({ params }: Route.LoaderArgs) {
  const page = legalPages[params.page ?? ""];
  if (!page) throw new Response("Not found", { status: 404 });
  return page;
}

export default function Legal({ loaderData }: Route.ComponentProps) {
  return (
    <main>
      <StaticPage page={loaderData} />
    </main>
  );
}
