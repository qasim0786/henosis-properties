import type { Route } from "./+types/team";
import { PageHeader } from "../components/PageHeader";
import { db } from "../lib/db.server";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Meet the team | Henosis Properties" }];
}

export async function loader() {
  const team = await db.teamMember.findMany({
    orderBy: { sortOrder: "asc" },
    include: { office: { select: { name: true } } },
  });
  return { team };
}

export default function Team({ loaderData }: Route.ComponentProps) {
  return (
    <main>
      <PageHeader
        title="Meet the team"
        lede="The people named on valuations and viewings. Profiles will grow when the offices are staffed for real."
      />
      <ul className="mx-auto grid max-w-6xl gap-4 px-4 py-10 md:grid-cols-3">
        {loaderData.team.map((person) => (
          <li key={person.id} className="rounded-xl border border-line bg-white p-5">
            <h2 className="font-serif text-2xl text-navy">{person.name}</h2>
            <p className="mt-1 text-sm font-semibold text-pine">{person.role}</p>
            <p className="mt-3 text-sm text-ink/80">{person.bio}</p>
            {person.office ? (
              <p className="mt-3 text-sm text-ink/60">{person.office.name}</p>
            ) : null}
          </li>
        ))}
      </ul>
    </main>
  );
}
