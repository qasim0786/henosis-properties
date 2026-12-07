import { useState } from "react";
import { Link } from "react-router";

import type { PropertyCardData } from "../lib/format";
import { departmentLabels, type DepartmentName } from "../lib/search";
import { PropertyCard } from "./PropertyCard";

const tabs: { id: DepartmentName; href: string }[] = [
  { id: "SALE", href: "/properties" },
  { id: "LET", href: "/properties?department=LET" },
  { id: "COMMERCIAL", href: "/properties?department=COMMERCIAL" },
];

export function FeaturedList({ properties }: { properties: PropertyCardData[] }) {
  const [department, setDepartment] = useState<DepartmentName>("SALE");
  const visible = properties.filter((property) => property.department === department);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-serif text-3xl text-navy">Featured properties</h2>
        <div className="flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`rounded-full px-3 py-1 text-sm font-semibold ${
                department === tab.id ? "bg-navy text-white" : "bg-white text-navy"
              }`}
              onClick={() => setDepartment(tab.id)}
            >
              {departmentLabels[tab.id]}
            </button>
          ))}
        </div>
      </div>
      {visible.length === 0 ? (
        <p className="mt-6 text-ink/70">No featured listings in this department yet.</p>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {visible.map((property) => (
            <PropertyCard key={property.slug} property={property} />
          ))}
        </div>
      )}
      <p className="mt-6">
        <Link
          to={tabs.find((tab) => tab.id === department)?.href ?? "/properties"}
          className="text-sm font-semibold text-pine"
        >
          See all {departmentLabels[department].toLowerCase()}
        </Link>
      </p>
    </section>
  );
}
