import type { Prisma, PropertyType } from "@prisma/client";

import { db } from "./db.server";
import type { PropertyCardData } from "./format";
import { parseSearch, type SearchState } from "./search";

const cardSelect = {
  slug: true,
  department: true,
  status: true,
  exclusive: true,
  bedrooms: true,
  bathrooms: true,
  style: true,
  propertyType: true,
  street: true,
  postcode: true,
  area: true,
  pricePence: true,
  priceQualifier: true,
  rentPeriod: true,
  summary: true,
  images: {
    where: { isFloorplan: false, isEpc: false },
    orderBy: { sortOrder: "asc" },
    take: 1,
    select: { url: true, alt: true },
  },
} satisfies Prisma.PropertySelect;

type CardRow = Prisma.PropertyGetPayload<{ select: typeof cardSelect }>;

function toCard(property: CardRow): PropertyCardData {
  const image = property.images[0];
  return {
    slug: property.slug,
    department: property.department,
    status: property.status,
    exclusive: property.exclusive,
    bedrooms: property.bedrooms,
    bathrooms: property.bathrooms,
    style: property.style,
    propertyType: property.propertyType,
    street: property.street,
    postcode: property.postcode,
    area: property.area,
    pricePence: property.pricePence,
    priceQualifier: property.priceQualifier,
    rentPeriod: property.rentPeriod,
    summary: property.summary,
    imageUrl: image?.url ?? null,
    imageAlt: image?.alt ?? null,
  };
}

export async function featuredProperties() {
  const rows = await db.property.findMany({
    where: { featured: true },
    orderBy: { publishedAt: "desc" },
    select: cardSelect,
  });
  return rows.map(toCard);
}

export async function searchProperties(url: URL) {
  const parsed = parseSearch(url);
  const where: Prisma.PropertyWhereInput = {
    department: parsed.department,
  };

  if (parsed.q) {
    where.OR = [
      { street: { contains: parsed.q, mode: "insensitive" } },
      { area: { contains: parsed.q, mode: "insensitive" } },
      { city: { contains: parsed.q, mode: "insensitive" } },
      { postcode: { contains: parsed.q, mode: "insensitive" } },
    ];
  }

  if (parsed.type) where.propertyType = parsed.type as PropertyType;
  if (parsed.minBeds) where.bedrooms = { gte: parsed.minBeds };
  if (parsed.minPrice || parsed.maxPrice) {
    where.pricePence = {};
    if (parsed.minPrice) where.pricePence.gte = parsed.minPrice * 100;
    if (parsed.maxPrice) where.pricePence.lte = parsed.maxPrice * 100;
  }
  if (parsed.department === "LET" && !parsed.includeLetAgreed) {
    where.status = { not: "LET_AGREED" };
  }
  if (parsed.department === "COMMERCIAL" && parsed.intent) {
    where.intent = parsed.intent;
  }
  if (parsed.minArea) where.floorAreaSqFt = { gte: parsed.minArea };
  if (parsed.exclusive) where.exclusive = true;

  const orderBy: Prisma.PropertyOrderByWithRelationInput =
    parsed.sort === "price_asc"
      ? { pricePence: "asc" }
      : parsed.sort === "latest"
        ? { publishedAt: "desc" }
        : { pricePence: "desc" };

  const total = await db.property.count({ where });
  const pages = Math.max(1, Math.ceil(total / parsed.limit));
  const state: SearchState = {
    ...parsed,
    page: Math.min(parsed.page, pages),
  };

  const rows = await db.property.findMany({
    where,
    orderBy,
    skip: (state.page - 1) * state.limit,
    take: state.limit,
    select: cardSelect,
  });

  return { state, total, pages, properties: rows.map(toCard) };
}

export async function propertyBySlug(slug: string) {
  const property = await db.property.findUnique({
    where: { slug },
    include: {
      images: { orderBy: { sortOrder: "asc" } },
      features: { orderBy: { sortOrder: "asc" } },
      office: true,
    },
  });

  if (!property) return null;

  const siblings = await db.property.findMany({
    where: { department: property.department },
    orderBy: { publishedAt: "desc" },
    select: { slug: true },
  });
  const index = siblings.findIndex((item) => item.slug === slug);

  return {
    property,
    previousSlug: index > 0 ? (siblings[index - 1]?.slug ?? null) : null,
    nextSlug:
      index >= 0 && index < siblings.length - 1
        ? (siblings[index + 1]?.slug ?? null)
        : null,
  };
}
