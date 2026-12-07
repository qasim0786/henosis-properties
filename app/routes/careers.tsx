import type { Route } from "./+types/careers";
import { PageHeader } from "../components/PageHeader";
import { db } from "../lib/db.server";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Careers | Henosis Properties" }];
}

export async function loader() {
  const vacancies = await db.vacancy.findMany({
    where: { active: true },
    orderBy: { title: "asc" },
  });
  return { vacancies };
}

export default function Careers({ loaderData }: Route.ComponentProps) {
  return (
    <main>
      <PageHeader
        title="Careers"
        lede="Open roles are listed below. Sending a CV through the site comes later. Until then, email careers@henosis.example."
      />
      <ul className="mx-auto max-w-3xl space-y-4 px-4 py-10">
        {loaderData.vacancies.map((vacancy) => (
          <li key={vacancy.id} className="rounded-xl border border-line bg-white p-5">
            <h2 className="font-serif text-2xl text-navy">{vacancy.title}</h2>
            <p className="mt-1 text-sm text-pine">{vacancy.location}</p>
            <p className="mt-3 text-ink/80">{vacancy.description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
