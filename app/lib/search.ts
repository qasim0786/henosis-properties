export const saleTypes = [
  { value: "HOUSE", label: "Houses" },
  { value: "FLAT", label: "Flats / Apartments" },
  { value: "BUNGALOW", label: "Bungalows" },
  { value: "CHARACTER", label: "Character property" },
  { value: "LAND", label: "Land" },
] as const;

export const letTypes = saleTypes;

export const commercialTypes = [
  { value: "OFFICE", label: "Offices" },
  { value: "RETAIL", label: "Retail" },
  { value: "INDUSTRIAL", label: "Industrial" },
  { value: "MIXED_USE", label: "Mixed use" },
  { value: "LAND", label: "Land" },
] as const;

export const salePrices = [
  50000, 75000, 100000, 150000, 200000, 250000, 300000, 400000, 500000, 600000,
  750000, 1000000, 1500000, 2000000,
];

export const rentPrices = [
  500, 600, 750, 900, 1000, 1250, 1500, 1750, 2000, 2500, 3000, 4000,
];

export const commercialPrices = [
  10000, 15000, 20000, 25000, 50000, 75000, 100000, 150000, 250000, 500000,
  1000000, 2000000,
];

export const floorAreas = [250, 500, 1000, 2000, 5000, 10000];

export const departments = ["SALE", "LET", "COMMERCIAL"] as const;

export type DepartmentName = (typeof departments)[number];

export type SearchState = {
  department: DepartmentName;
  q: string;
  type: string;
  minBeds: number | null;
  minPrice: number | null;
  maxPrice: number | null;
  includeLetAgreed: boolean;
  minArea: number | null;
  intent: "" | "SALE" | "LET";
  page: number;
  limit: 12 | 24 | 48;
  sort: "price_desc" | "price_asc" | "latest";
  view: "grid" | "list" | "map";
  exclusive: boolean;
};

function positiveInt(value: string | null) {
  if (!value) return null;
  const number = Number(value);
  if (!Number.isFinite(number) || number <= 0) return null;
  return Math.round(number);
}

export function typesFor(department: DepartmentName) {
  return department === "COMMERCIAL" ? commercialTypes : saleTypes;
}

export function pricesFor(department: DepartmentName) {
  if (department === "LET") return rentPrices;
  if (department === "COMMERCIAL") return commercialPrices;
  return salePrices;
}

export function parseSearch(url: URL): SearchState {
  const departmentParam = url.searchParams.get("department");
  const department: DepartmentName =
    departmentParam === "LET" || departmentParam === "COMMERCIAL"
      ? departmentParam
      : "SALE";

  const allowed: readonly string[] = typesFor(department).map((item) => item.value);
  const typeParam = url.searchParams.get("type") ?? "";
  const type = allowed.includes(typeParam) ? typeParam : "";

  const minBedsRaw = Number(url.searchParams.get("minBeds"));
  const minBeds =
    Number.isInteger(minBedsRaw) && minBedsRaw >= 1 && minBedsRaw <= 6
      ? minBedsRaw
      : null;

  const intentParam = url.searchParams.get("intent");
  const intent = intentParam === "SALE" || intentParam === "LET" ? intentParam : "";

  const limitRaw = Number(url.searchParams.get("limit"));
  const limit: SearchState["limit"] = limitRaw === 24 || limitRaw === 48 ? limitRaw : 12;

  const sortParam = url.searchParams.get("sort");
  const sort: SearchState["sort"] =
    sortParam === "price_asc" || sortParam === "latest" ? sortParam : "price_desc";

  const viewParam = url.searchParams.get("view");
  const view: SearchState["view"] =
    viewParam === "list" || viewParam === "map" ? viewParam : "grid";

  const pageRaw = Number(url.searchParams.get("page"));
  const page = Number.isInteger(pageRaw) && pageRaw > 0 ? pageRaw : 1;

  return {
    department,
    q: (url.searchParams.get("q") ?? "").trim(),
    type,
    minBeds,
    minPrice: positiveInt(url.searchParams.get("minPrice")),
    maxPrice: positiveInt(url.searchParams.get("maxPrice")),
    includeLetAgreed: url.searchParams.get("includeLetAgreed") === "1",
    minArea: positiveInt(url.searchParams.get("minArea")),
    intent,
    page,
    limit,
    sort,
    view,
    exclusive: url.searchParams.get("exclusive") === "1",
  };
}

export function searchHref(state: SearchState, patch: Partial<SearchState> = {}) {
  const next = { ...state, ...patch };
  const params = new URLSearchParams();

  if (next.department !== "SALE") params.set("department", next.department);
  if (next.q) params.set("q", next.q);
  if (next.type) params.set("type", next.type);
  if (next.minBeds) params.set("minBeds", String(next.minBeds));
  if (next.minPrice) params.set("minPrice", String(next.minPrice));
  if (next.maxPrice) params.set("maxPrice", String(next.maxPrice));
  if (next.includeLetAgreed) params.set("includeLetAgreed", "1");
  if (next.minArea) params.set("minArea", String(next.minArea));
  if (next.intent) params.set("intent", next.intent);
  if (next.exclusive) params.set("exclusive", "1");
  if (next.sort !== "price_desc") params.set("sort", next.sort);
  if (next.limit !== 12) params.set("limit", String(next.limit));
  if (next.view !== "grid") params.set("view", next.view);
  if (next.page > 1) params.set("page", String(next.page));

  const query = params.toString();
  return query ? `/properties?${query}` : "/properties";
}

export const departmentLabels: Record<DepartmentName, string> = {
  SALE: "For sale",
  LET: "To let",
  COMMERCIAL: "Commercial",
};
