import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("properties", "routes/properties.tsx"),
  route("properties/:slug", "routes/properties.$slug.tsx"),
  route("areas", "routes/areas.tsx"),
  route("areas/:slug", "routes/areas.$slug.tsx"),
  route("contact", "routes/contact.tsx"),
  route("team", "routes/team.tsx"),
  route("careers", "routes/careers.tsx"),
  route("valuation", "routes/valuation.tsx"),
  route("calculators/:calculator", "routes/calculators.tsx"),
  route("legal/:page", "routes/legal.tsx"),
  route("admin", "routes/admin.tsx"),
  route(":section", "routes/section.tsx"),
] satisfies RouteConfig;
