import type { Route } from "./+types/calculators";
import { StaticPage } from "../components/StaticPage";
import { calculators } from "../content/sections";

export function meta({ loaderData }: Route.MetaArgs) {
  return [{ title: `${loaderData.title} | Henosis Properties` }];
}

export async function loader({ params }: Route.LoaderArgs) {
  const page = calculators[params.calculator ?? ""];
  if (!page) throw new Response("Not found", { status: 404 });
  return page;
}

export default function Calculator({ loaderData }: Route.ComponentProps) {
  return (
    <main>
      <StaticPage page={loaderData} />
    </main>
  );
}
