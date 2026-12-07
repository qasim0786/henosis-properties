import type { Route } from "./+types/valuation";
import { PageHeader } from "../components/PageHeader";

const copy = {
  sale: {
    title: "Sales valuation",
    lede: "Tell the sales team you want a visit. The booking form is not saved yet, so call the office that covers your street.",
  },
  rental: {
    title: "Rental valuation",
    lede: "Ask for a rental figure and a comparison of let-only and full management. The form will store requests in a later pass.",
  },
  commercial: {
    title: "Commercial appraisal",
    lede: "Shops, offices, and mixed-use buildings. Call the commercial agent until the appraisal form is connected.",
  },
} as const;

export function meta({ loaderData }: Route.MetaArgs) {
  return [{ title: `${loaderData.title} | Henosis Properties` }];
}

export async function loader({ request }: Route.LoaderArgs) {
  const type = new URL(request.url).searchParams.get("type");
  const kind = type === "rental" || type === "commercial" ? type : "sale";
  return { kind, ...copy[kind] };
}

export default function Valuation({ loaderData }: Route.ComponentProps) {
  return (
    <main>
      <PageHeader title={loaderData.title} lede={loaderData.lede} />
      <div className="mx-auto max-w-3xl px-4 py-10">
        <p className="rounded-xl border border-dashed border-navy/30 bg-white p-5 text-sm text-ink/75">
          Name, email, phone, address, and a preferred time will be collected here. Submissions are
          not stored in this pass.
        </p>
      </div>
    </main>
  );
}
