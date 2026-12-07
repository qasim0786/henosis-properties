import type { Route } from "./+types/admin";
import { PageHeader } from "../components/PageHeader";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Admin | Henosis Properties" }];
}

export default function Admin() {
  return (
    <main>
      <PageHeader
        title="Staff"
        lede="Sign-in and listing management will be added in a later pass. There is a user table ready for that, and no password works yet."
      />
    </main>
  );
}
