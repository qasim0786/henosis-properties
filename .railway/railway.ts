import { defineRailway, postgres, project, service } from "railway/iac";

// Replaces the deprecated railway.toml / railway.json config file.
// This partial only claims the service and database named here. Other
// Railway resources in the same environment are left alone.
export const partial = "henosis";

export default defineRailway((ctx) => {
  const db = postgres("Postgres");

  const web = service("henosis", {
    preDeploy: "npx prisma migrate deploy",
    start: "npm run start",
    env: {
      NODE_ENV: "production",
      DATABASE_URL: db.env.DATABASE_URL,
    },
  });

  return project(ctx.projectName ?? "henosis", {
    resources: [web, db],
  });
});
