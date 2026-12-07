export const propertyTypeLabels: Record<string, string> = {
  HOUSE: "House",
  FLAT: "Flat",
  BUNGALOW: "Bungalow",
  CHARACTER: "Character property",
  LAND: "Land",
  OFFICE: "Office",
  RETAIL: "Retail",
  INDUSTRIAL: "Industrial",
  MIXED_USE: "Mixed use",
};

export const statusLabels: Record<string, string> = {
  AVAILABLE: "Available",
  UNDER_OFFER: "Under offer",
  SOLD_STC: "Sold STC",
  LET_AGREED: "Let agreed",
};

const qualifierLabels: Record<string, string> = {
  ASKING: "",
  OIRO: "OIRO ",
  OFFERS_OVER: "Offers over ",
  FROM: "From ",
  GUIDE: "Guide ",
  POA: "",
};

const rentPeriodLabels: Record<string, string> = {
  PCM: " pcm",
  PA: " p.a.",
  PW: " pw",
};

export type PropertyCardData = {
  slug: string;
  department: "SALE" | "LET" | "COMMERCIAL";
  status: "AVAILABLE" | "UNDER_OFFER" | "SOLD_STC" | "LET_AGREED";
  exclusive: boolean;
  bedrooms: number | null;
  bathrooms: number | null;
  style: string | null;
  propertyType: string;
  street: string;
  postcode: string;
  area: string;
  pricePence: number;
  priceQualifier: string;
  rentPeriod: string | null;
  summary: string;
  imageUrl: string | null;
  imageAlt: string | null;
};

export function formatPounds(pounds: number) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(pounds);
}

export function formatPrice(
  pricePence: number,
  qualifier: string,
  rentPeriod: string | null,
) {
  if (qualifier === "POA") return "POA";
  const amount = formatPounds(pricePence / 100);
  const prefix = qualifierLabels[qualifier] ?? "";
  const suffix = rentPeriod ? (rentPeriodLabels[rentPeriod] ?? "") : "";
  return `${prefix}${amount}${suffix}`;
}

export function listingTitle(property: {
  bedrooms: number | null;
  style: string | null;
  propertyType: string;
}) {
  const kind = property.style ?? propertyTypeLabels[property.propertyType] ?? "Property";
  if (property.bedrooms && property.propertyType !== "LAND") {
    return `${property.bedrooms} Bed ${kind}`;
  }
  return kind;
}

export function telHref(phone: string) {
  return `tel:${phone.replace(/\s/g, "")}`;
}
