import { useState } from "react";

import { formatPounds } from "../lib/format";
import {
  departmentLabels,
  floorAreas,
  pricesFor,
  typesFor,
  type DepartmentName,
  type SearchState,
} from "../lib/search";

const departments: DepartmentName[] = ["SALE", "LET", "COMMERCIAL"];

export function SearchBar({
  defaults,
  idPrefix = "search",
}: {
  defaults?: Partial<SearchState>;
  idPrefix?: string;
}) {
  const [department, setDepartment] = useState<DepartmentName>(defaults?.department ?? "SALE");
  const [type, setType] = useState(defaults?.type ?? "");
  const types = typesFor(department);
  const prices = pricesFor(department);

  return (
    <form action="/properties" method="get" className="rounded-xl bg-navy p-4 text-white shadow-lg">
      <div className="mb-4 flex flex-wrap gap-2">
        {departments.map((item) => (
          <button
            key={item}
            type="button"
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              department === item ? "bg-pine text-white" : "bg-white/10 text-white"
            }`}
            onClick={() => {
              setDepartment(item);
              setType("");
            }}
          >
            {departmentLabels[item]}
          </button>
        ))}
      </div>
      <input type="hidden" name="department" value={department} />
      {defaults?.exclusive ? <input type="hidden" name="exclusive" value="1" /> : null}

      <div className="grid gap-3 md:grid-cols-6">
        <label className="text-xs font-medium uppercase tracking-wide text-white/70 md:col-span-2">
          Location
          <input
            id={`${idPrefix}-q`}
            name="q"
            defaultValue={defaults?.q ?? ""}
            placeholder="Postcode or area"
            className="mt-1 w-full rounded-md border-0 bg-white px-3 py-2 text-sm text-ink"
          />
        </label>

        <label className="text-xs font-medium uppercase tracking-wide text-white/70">
          Property type
          <select
            id={`${idPrefix}-type`}
            name="type"
            value={type}
            onChange={(event) => setType(event.target.value)}
            className="mt-1 w-full rounded-md border-0 bg-white px-3 py-2 text-sm text-ink"
          >
            <option value="">All properties</option>
            {types.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        {department === "COMMERCIAL" ? (
          <label className="text-xs font-medium uppercase tracking-wide text-white/70">
            Min area
            <select
              name="minArea"
              defaultValue={defaults?.minArea ?? ""}
              className="mt-1 w-full rounded-md border-0 bg-white px-3 py-2 text-sm text-ink"
            >
              <option value="">Any</option>
              {floorAreas.map((area) => (
                <option key={area} value={area}>
                  {area.toLocaleString("en-GB")} sq ft
                </option>
              ))}
            </select>
          </label>
        ) : (
          <label className="text-xs font-medium uppercase tracking-wide text-white/70">
            Min bedrooms
            <select
              name="minBeds"
              defaultValue={defaults?.minBeds ?? ""}
              className="mt-1 w-full rounded-md border-0 bg-white px-3 py-2 text-sm text-ink"
            >
              <option value="">No min</option>
              {[1, 2, 3, 4, 5, 6].map((beds) => (
                <option key={beds} value={beds}>
                  {beds} or more
                </option>
              ))}
            </select>
          </label>
        )}

        <label className="text-xs font-medium uppercase tracking-wide text-white/70">
          Min price
          <select
            key={`${department}-min-price`}
            name="minPrice"
            defaultValue={defaults?.minPrice ?? ""}
            className="mt-1 w-full rounded-md border-0 bg-white px-3 py-2 text-sm text-ink"
          >
            <option value="">No min</option>
            {prices.map((price) => (
              <option key={price} value={price}>
                {formatPounds(price)}
              </option>
            ))}
          </select>
        </label>

        <label className="text-xs font-medium uppercase tracking-wide text-white/70">
          Max price
          <select
            key={`${department}-max-price`}
            name="maxPrice"
            defaultValue={defaults?.maxPrice ?? ""}
            className="mt-1 w-full rounded-md border-0 bg-white px-3 py-2 text-sm text-ink"
          >
            <option value="">No max</option>
            {prices.map((price) => (
              <option key={price} value={price}>
                {formatPounds(price)}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        {department === "LET" ? (
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="includeLetAgreed"
              value="1"
              defaultChecked={defaults?.includeLetAgreed ?? false}
            />
            Include let agreed
          </label>
        ) : department === "COMMERCIAL" ? (
          <label className="text-sm">
            For sale / to let
            <select
              name="intent"
              defaultValue={defaults?.intent ?? ""}
              className="ml-2 rounded-md border-0 bg-white px-2 py-1 text-sm text-ink"
            >
              <option value="">Either</option>
              <option value="SALE">For sale</option>
              <option value="LET">To let</option>
            </select>
          </label>
        ) : (
          <span />
        )}
        <button
          type="submit"
          className="rounded-md bg-pine px-4 py-2 text-sm font-semibold text-white"
        >
          Search
        </button>
      </div>
    </form>
  );
}
