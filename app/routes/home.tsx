import { Link } from "react-router";

import type { Route } from "./+types/home";
import { FeaturedList } from "../components/FeaturedList";
import { SearchBar } from "../components/SearchBar";
import { featuredProperties } from "../lib/properties.server";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Henosis Properties | Sales and lettings in Leeds" },
    {
      name: "description",
      content: "Homes for sale and to let, plus commercial property, from the Henosis offices in Leeds.",
    },
  ];
}

export async function loader() {
  return { featured: await featuredProperties() };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <main>
      <section className="relative overflow-hidden bg-navy text-white">
        <img
          src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=2000&q=80"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
            Leeds
          </p>
          <h1 className="mt-3 max-w-xl font-serif text-4xl leading-tight sm:text-5xl">
            Sales and lettings across Leeds
          </h1>
          <p className="mt-4 max-w-lg text-lg text-white/90">
            Three offices covering north, east, and west Leeds. Search the current instructions or book a valuation.
          </p>
        </div>
      </section>

      <div className="relative z-10 mx-auto -mt-8 max-w-6xl px-4">
        <SearchBar idPrefix="home" />
      </div>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-12 md:grid-cols-2">
        <article className="rounded-xl bg-white p-6">
          <h2 className="font-serif text-2xl text-navy">Thinking of selling?</h2>
          <p className="mt-3 text-ink/80">
            Ask for a free appraisal. A negotiator will visit and talk through a marketing price.
          </p>
          <Link to="/valuation?type=sale" className="mt-4 inline-flex text-sm font-semibold text-pine">
            Book a sales valuation
          </Link>
        </article>
        <article className="rounded-xl bg-white p-6">
          <h2 className="font-serif text-2xl text-navy">Thinking of letting?</h2>
          <p className="mt-3 text-ink/80">
            We can give a rental figure and explain let-only against full management.
          </p>
          <Link to="/valuation?type=rental" className="mt-4 inline-flex text-sm font-semibold text-pine">
            Book a rental valuation
          </Link>
        </article>
      </section>

      <FeaturedList properties={loaderData.featured} />
    </main>
  );
}
