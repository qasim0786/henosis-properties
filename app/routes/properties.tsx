import { Link } from "react-router";

import type { Route } from "./+types/properties";
import { PropertyCard } from "../components/PropertyCard";
import { SearchBar } from "../components/SearchBar";
import { searchProperties } from "../lib/properties.server";
import { departmentLabels, searchHref, type SearchState } from "../lib/search";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Property search | Henosis Properties" }];
}

export async function loader({ request }: Route.LoaderArgs) {
  return searchProperties(new URL(request.url));
}

export default function Properties({ loaderData }: Route.ComponentProps) {
  const { state, total, pages, properties } = loaderData;
  const heading = state.exclusive
    ? "Exclusive properties"
    : departmentLabels[state.department];

  return (
    <main>
      <div className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <h1 className="font-serif text-4xl text-navy">{heading}</h1>
          <p className="mt-2 text-ink/70">
            {total} {total === 1 ? "property" : "properties"} found
          </p>
          <div className="mt-6">
            <SearchBar defaults={state} idPrefix="results" />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <div className="flex flex-wrap gap-3">
            <span className="text-ink/60">View</span>
            <ViewLink state={state} view="grid" label="Grid" />
            <ViewLink state={state} view="list" label="List" />
            <ViewLink state={state} view="map" label="Map" />
          </div>
          <div className="flex flex-wrap gap-3">
            <span className="text-ink/60">Sort</span>
            <SortLink state={state} sort="price_desc" label="Price descending" />
            <SortLink state={state} sort="price_asc" label="Price ascending" />
            <SortLink state={state} sort="latest" label="Latest" />
          </div>
          <div className="flex flex-wrap gap-3">
            <span className="text-ink/60">Per page</span>
            {([12, 24, 48] as const).map((limit) => (
              <Link
                key={limit}
                to={searchHref(state, { limit, page: 1 })}
                className={state.limit === limit ? "font-semibold text-pine" : "text-navy"}
                aria-current={state.limit === limit ? "page" : undefined}
              >
                {limit}
              </Link>
            ))}
          </div>
        </div>

        {state.view === "map" ? (
          <div className="mt-6 rounded-xl border border-dashed border-navy/30 bg-white p-6">
            <h2 className="font-serif text-2xl text-navy">Map view</h2>
            <p className="mt-2 text-ink/70">
              Map pins will be added in a later pass. These are the listings in the current search.
            </p>
            <ul className="mt-4 space-y-2">
              {properties.map((property) => (
                <li key={property.slug}>
                  <Link to={`/properties/${property.slug}`} className="text-pine">
                    {property.street}, {property.postcode}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : properties.length === 0 ? (
          <p className="mt-8 text-ink/70">No properties match those filters.</p>
        ) : (
          <div
            className={`mt-6 grid gap-5 ${
              state.view === "list" ? "grid-cols-1" : "md:grid-cols-2 xl:grid-cols-3"
            }`}
          >
            {properties.map((property) => (
              <PropertyCard
                key={property.slug}
                property={property}
                layout={state.view === "list" ? "list" : "grid"}
              />
            ))}
          </div>
        )}

        {pages > 1 ? (
          <nav className="mt-8 flex flex-wrap gap-3 text-sm" aria-label="Pagination">
            {Array.from({ length: pages }, (_, index) => index + 1).map((page) => (
              <Link
                key={page}
                to={searchHref(state, { page })}
                className={page === state.page ? "font-semibold text-pine" : "text-navy"}
                aria-current={page === state.page ? "page" : undefined}
              >
                {page}
              </Link>
            ))}
          </nav>
        ) : null}
      </div>
    </main>
  );
}

function ViewLink({
  state,
  view,
  label,
}: {
  state: SearchState;
  view: SearchState["view"];
  label: string;
}) {
  return (
    <Link
      to={searchHref(state, { view, page: 1 })}
      className={state.view === view ? "font-semibold text-pine" : "text-navy"}
      aria-current={state.view === view ? "page" : undefined}
    >
      {label}
    </Link>
  );
}

function SortLink({
  state,
  sort,
  label,
}: {
  state: SearchState;
  sort: SearchState["sort"];
  label: string;
}) {
  return (
    <Link
      to={searchHref(state, { sort, page: 1 })}
      className={state.sort === sort ? "font-semibold text-pine" : "text-navy"}
    >
      {label}
    </Link>
  );
}
