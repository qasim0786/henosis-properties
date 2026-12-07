import { Link } from "react-router";

import { formatPrice, listingTitle, statusLabels, type PropertyCardData } from "../lib/format";

export function PropertyCard({
  property,
  layout = "grid",
}: {
  property: PropertyCardData;
  layout?: "grid" | "list";
}) {
  const title = listingTitle(property);
  const price = formatPrice(property.pricePence, property.priceQualifier, property.rentPeriod);

  return (
    <article
      className={`overflow-hidden rounded-xl border border-line bg-white ${
        layout === "list" ? "grid md:grid-cols-[220px_1fr]" : "flex flex-col"
      }`}
    >
      <Link to={`/properties/${property.slug}`} className="relative block bg-sand">
        {property.imageUrl ? (
          <img
            src={property.imageUrl}
            alt={property.imageAlt ?? title}
            className={`w-full object-cover ${layout === "list" ? "h-48 md:h-full" : "h-52"}`}
          />
        ) : (
          <div className="grid h-52 place-items-center text-sm text-ink/50">No photo</div>
        )}
        {property.status !== "AVAILABLE" ? (
          <span className="absolute left-3 top-3 rounded-full bg-navy px-2 py-1 text-xs font-semibold text-white">
            {statusLabels[property.status]}
          </span>
        ) : null}
        {property.exclusive ? (
          <span className="absolute right-3 top-3 rounded-full bg-pine px-2 py-1 text-xs font-semibold text-white">
            Exclusive
          </span>
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <h2 className="font-serif text-xl text-navy">
          <Link to={`/properties/${property.slug}`}>{title}</Link>
        </h2>
        <p className="mt-1 text-sm text-ink/70">
          {property.street}, {property.postcode}
        </p>
        <p className="mt-3 text-lg font-semibold text-ink">{price}</p>
        <p className="mt-2 line-clamp-3 text-sm text-ink/80">{property.summary}</p>
        <Link
          to={`/properties/${property.slug}`}
          className="mt-4 text-sm font-semibold text-pine"
        >
          View details
        </Link>
      </div>
    </article>
  );
}
