import { Link } from "react-router";

import type { Route } from "./+types/properties.$slug";
import { Gallery } from "../components/Gallery";
import { ListingTools } from "../components/ListingTools";
import { ViewingForm } from "../components/ViewingForm";
import { formatPrice, listingTitle, statusLabels, telHref } from "../lib/format";
import { propertyBySlug } from "../lib/properties.server";

export function meta({ loaderData }: Route.MetaArgs) {
  const title = loaderData ? listingTitle(loaderData.property) : "Property";
  return [{ title: `${title} | Henosis Properties` }];
}

export async function loader({ params }: Route.LoaderArgs) {
  const result = await propertyBySlug(params.slug);
  if (!result) throw new Response("Not found", { status: 404 });
  return result;
}

export default function PropertyDetail({ loaderData }: Route.ComponentProps) {
  const { property, previousSlug, nextSlug } = loaderData;
  const photos = property.images.filter((image) => !image.isFloorplan && !image.isEpc);
  const floorplans = property.images.filter((image) => image.isFloorplan);
  const title = listingTitle(property);
  const price = formatPrice(property.pricePence, property.priceQualifier, property.rentPeriod);
  const back =
    property.department === "SALE"
      ? "/properties"
      : `/properties?department=${property.department}`;

  return (
    <main>
      <div className="bg-navy text-sm text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link to={back} className="hover:underline">
            Back to search results
          </Link>
          <div className="flex gap-4">
            {previousSlug ? (
              <Link to={`/properties/${previousSlug}`} className="hover:underline">
                Previous property
              </Link>
            ) : (
              <span className="text-white/50">Previous property</span>
            )}
            {nextSlug ? (
              <Link to={`/properties/${nextSlug}`} className="hover:underline">
                Next property
              </Link>
            ) : (
              <span className="text-white/50">Next property</span>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 lg:grid-cols-[1.4fr_0.8fr]">
        <Gallery images={photos.map((image) => ({ url: image.url, alt: image.alt }))} />
        <aside className="h-fit rounded-xl border border-line bg-white p-6">
          <p className="text-sm text-ink/60">{property.area}</p>
          <h1 className="mt-1 font-serif text-3xl text-navy">
            {property.street}, {property.postcode}
          </h1>
          <p className="mt-2 text-lg text-pine">{title}</p>
          {property.status !== "AVAILABLE" ? (
            <p className="mt-3 inline-flex rounded-full bg-navy px-3 py-1 text-xs font-semibold text-white">
              {statusLabels[property.status]}
            </p>
          ) : null}
          <ul className="mt-4 space-y-1 text-sm text-ink/80">
            {property.features.map((feature) => (
              <li key={feature.id}>{feature.text}</li>
            ))}
          </ul>
          {property.availableFrom ? (
            <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-navy">
              Available: {property.availableFrom}
            </p>
          ) : null}
          <p className="mt-4 flex gap-4 text-sm text-navy">
            {property.bedrooms ? <span>{property.bedrooms} bedrooms</span> : null}
            {property.bathrooms ? <span>{property.bathrooms} bathrooms</span> : null}
          </p>
          <p className="mt-4 border-t border-line pt-4 text-3xl font-semibold text-ink">{price}</p>
          <p className="mt-4 text-sm">
            Call {property.office.name} on{" "}
            <a className="font-semibold text-pine" href={telHref(property.office.phone)}>
              {property.office.phone}
            </a>
          </p>
        </aside>
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="space-y-8">
          <section>
            <h2 className="font-serif text-2xl text-navy">Full details</h2>
            <p className="mt-3 whitespace-pre-line leading-relaxed text-ink/85">{property.description}</p>
            <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
              {property.epcRating ? (
                <div>
                  <dt className="text-ink/60">EPC</dt>
                  <dd>{property.epcRating}</dd>
                </div>
              ) : null}
              {property.councilTaxBand ? (
                <div>
                  <dt className="text-ink/60">Council tax</dt>
                  <dd>Band {property.councilTaxBand}</dd>
                </div>
              ) : null}
              {property.floorAreaSqFt ? (
                <div>
                  <dt className="text-ink/60">Floor area</dt>
                  <dd>{property.floorAreaSqFt.toLocaleString("en-GB")} sq ft</dd>
                </div>
              ) : null}
              {property.furnishing ? (
                <div>
                  <dt className="text-ink/60">Furnishing</dt>
                  <dd>{property.furnishing.replaceAll("_", " ").toLowerCase()}</dd>
                </div>
              ) : null}
            </dl>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-navy">Floor plan</h2>
            {floorplans.length > 0 ? (
              floorplans.map((plan) => (
                <img key={plan.id} src={plan.url} alt={plan.alt} className="mt-3 w-full rounded-xl" />
              ))
            ) : (
              <p className="mt-3 text-ink/70">A floor plan is not on file for this listing yet.</p>
            )}
          </section>

          <section>
            <h2 className="font-serif text-2xl text-navy">Location</h2>
            <p className="mt-3 text-ink/80">
              {property.street}, {property.area}, {property.city} {property.postcode}
            </p>
            <div className="mt-3 rounded-xl border border-dashed border-navy/30 bg-white p-6 text-sm text-ink/70">
              Map pins will be added in a later pass.
              {property.latitude && property.longitude
                ? ` Approximate point: ${property.latitude.toFixed(3)}, ${property.longitude.toFixed(3)}.`
                : null}
            </div>
          </section>

          <ListingTools />
        </div>
        <ViewingForm />
      </div>
    </main>
  );
}
