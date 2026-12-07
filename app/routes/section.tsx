import type { Route } from "./+types/section";
import { StaticPage } from "../components/StaticPage";
import { sections } from "../content/sections";

export function meta({ loaderData }: Route.MetaArgs) {
  return [{ title: `${loaderData.title} | Henosis Properties` }];
}

export async function loader({ params }: Route.LoaderArgs) {
  const page = sections[params.section ?? ""];
  if (!page) throw new Response("Not found", { status: 404 });
  return page;
}

export default function Section({ loaderData }: Route.ComponentProps) {
  return (
    <main>
      <StaticPage page={loaderData} />
    </main>
  );
}
