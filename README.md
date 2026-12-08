# Henosis

Henosis is a Leeds estate-agency website. Visitors can search homes for sale, homes to let, and commercial property, open a listing, and move through the usual agency pages: selling, buying, landlords, tenants, valuations, area guides, and the three offices.

The public site is a skeleton. Listings, offices, team profiles, vacancies, and area guides come from Postgres. Forms are on the page so the layout is in place, but they do not save or email anything yet. There is no staff login.

The shape of the site follows a typical UK estate-agency site (search by department, listing cards, a property page with a branch phone number). The copy, offices, and listings are original sample data. They are not taken from any live agency.

## Stack

| Piece | What it is |
| --- | --- |
| App | [React Router](https://reactrouter.com/) 8 framework mode. This is the current Remix stack: file-based route modules, loaders, and server rendering, built with Vite. |
| Language | TypeScript |
| UI | React 19 and Tailwind CSS 4 |
| Database | PostgreSQL. The database name is `henosis`. |
| ORM | Prisma 6. Schema, migrations, and the seed script live in `prisma/`. |

Prices are stored as integer pence so the database never holds a floating-point pound amount. A listing at £1,150,000 is `115000000`. Rent uses the same column, with `rentPeriod` saying whether that figure is per calendar month, per annum, or per week.

## Requirements

- Node.js 22 or newer
- npm
- PostgreSQL running locally and accepting connections for your OS user

This project was set up against Postgres 16 on localhost, with a database owned by the local user. The checked-in example URL assumes that user is `qasim`:

```
postgresql://qasim@localhost:5432/henosis
```

Change the user in `.env` if your local role is different. No password is set in the example because a default Homebrew Postgres install on this machine authenticates the local user over the socket.

## Setup

From the project root:

```bash
createdb henosis
cp .env.example .env
npm install
npx prisma migrate dev
npx prisma db seed
npm run dev
```

The app is then at [http://localhost:5173](http://localhost:5173).

`npx prisma migrate dev` applies `prisma/migrations/` and generates the Prisma client. `npx prisma db seed` runs `prisma/seed.ts`, which clears the public tables and inserts the sample offices and listings. Running the seed again replaces that sample data. It will also delete any rows you have added to those tables.

`.env` is gitignored. `.env.example` is the template. Prisma reads `DATABASE_URL` from `.env`. Vite loads the same file for the dev server, which is how the React Router loaders see it.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the Vite dev server with hot reload. |
| `npm run build` | Production build. Client assets go to `build/client` and the server bundle to `build/server`. |
| `npm start` | Applies committed migrations with `prisma migrate deploy`, then serves the production build. Run `npm run build` first. |
| `npm run typecheck` | Generates route types, then runs `tsc`. |
| `npm run db:migrate` | `prisma migrate dev`. Use this when `prisma/schema.prisma` changes. Creates a new migration file. |
| `npm run db:migrate:deploy` | `prisma migrate deploy`. Applies migrations already in `prisma/migrations`. This is the production command. |
| `npm run db:seed` | Re-runs the seed. |

## How a request works

React Router renders each URL on the server. A route module can export a `loader` that runs only on the server, and a default component that renders the page.

`app/root.tsx` is the document shell. Its loader loads the three offices once. The header and footer read that data with `useRouteLoaderData`, so every page shows the office phone numbers and addresses without fetching them again.

`app/lib/db.server.ts` is the Prisma client. The `.server` suffix keeps it out of the browser bundle. In development the client is stored on `globalThis` so hot reload does not open a new database connection on every change.

Listing queries live in `app/lib/properties.server.ts`. Search query parsing and the price bands live in `app/lib/search.ts`, which is safe to import from the browser because it does not touch Prisma. `app/lib/format.ts` turns pence, qualifiers, and bedroom counts into the labels on the cards (`OIRO £675,000`, `£1,250 pcm`, `5 Bed Detached House`).

## Routes

Routes are declared in `app/routes.ts`, not by file name alone. A path points at a module under `app/routes/`.

| URL | Module | What the page does |
| --- | --- | --- |
| `/` | `home.tsx` | Hero, department search, links to book a valuation, and featured listings. |
| `/properties` | `properties.tsx` | Search results. Reads the query string and queries Prisma. |
| `/properties/:slug` | `properties.$slug.tsx` | One listing: gallery, facts, description, floor-plan slot, location slot, previous and next, print and share, viewing form. |
| `/areas` | `areas.tsx` | Area guides from the `Area` table. |
| `/areas/:slug` | `areas.$slug.tsx` | One area, plus a link that searches properties by that name. |
| `/contact` | `contact.tsx` | The three offices. No enquiry form yet. |
| `/team` | `team.tsx` | Team members and the office they sit in. |
| `/careers` | `careers.tsx` | Active vacancies. Applications are not stored. |
| `/valuation` | `valuation.tsx` | Sales, rental, or commercial appraisal. `?type=sale`, `?type=rental`, or `?type=commercial`. The form is a placeholder. |
| `/calculators/:calculator` | `calculators.tsx` | `stamp-duty`, `capital-gains`, or `rental-yield`. The page explains the calculator. The maths is not built. |
| `/legal/:page` | `legal.tsx` | `privacy`, `terms`, `cookies`, `complaints`, `fees`. Short placeholder notices. |
| `/admin` | `admin.tsx` | A note that staff sign-in is later. No password works. |
| `/:section` | `section.tsx` | The remaining marketing pages. Unknown slugs return 404. |

The section pages, and the copy for calculators and legal pages, are the objects in `app/content/sections.ts`. `StaticPage` renders the title, the lede, optional bullet points, optional two-column service cards, and links. These pages are not loaded from the database.

The section slugs are:

- `/selling`
- `/buying`
- `/exclusive`
- `/landlords`
- `/tenants`
- `/commercial`
- `/investments`
- `/about`
- `/repairs`
- `/mortgages`
- `/property-finder`

`/exclusive` links to `/properties?exclusive=1`. `/landlords` describes let-only against full management. `/tenants` links to the repair page and the lettings search.

The header has the main sections on wide screens. **Menu** opens the rest: valuation, about, team, area guides, mortgages, property finder, repairs, the three calculators, and contact. On a narrow screen the same menu also lists the main sections, because the top nav is hidden.

## Search

The search form is a GET form. It posts nothing. It navigates to `/properties` with query parameters, and the loader turns those into a Prisma `where` clause.

| Parameter | Meaning |
| --- | --- |
| `department` | `SALE` (the default), `LET`, or `COMMERCIAL`. |
| `q` | Matches street, area, city, or postcode. The match is case-insensitive. |
| `type` | A `PropertyType`. Sale and let offer houses, flats, bungalows, character property, and land. Commercial offers offices, retail, industrial, mixed use, and land. A type that does not belong to the department is ignored. |
| `minBeds` | Minimum bedrooms, 1 to 6. Used for sale and let. |
| `minPrice` / `maxPrice` | Pounds, not pence. The loader multiplies by 100 before comparing with `pricePence`. The dropdown bands change with the department. |
| `includeLetAgreed` | `1` to keep let-agreed homes in a lettings search. Without it, `LET_AGREED` listings are hidden. Sale results still include under-offer homes. |
| `minArea` | Minimum floor area in square feet. Used for commercial. |
| `intent` | `SALE` or `LET` inside the commercial department. Empty means either. |
| `exclusive` | `1` to keep only exclusive instructions. |
| `sort` | `price_desc` (the default), `price_asc`, or `latest` (`publishedAt` descending). |
| `limit` | `12`, `24`, or `48`. Anything else becomes 12. |
| `page` | 1-based. The loader clamps it to the last page that has results. |
| `view` | `grid` (the default), `list`, or `map`. |

Map view lists the addresses in the current result. It does not draw a map. Latitude and longitude are stored on each property for a later map.

Example: homes for sale in Alwoodley with at least four bedrooms, up to £1,000,000, cheapest first:

```
/properties?q=Alwoodley&minBeds=4&maxPrice=1000000&sort=price_asc
```

## Property page

`/properties/:slug` loads the property with its images, feature bullets, and office. A missing slug is a 404.

Previous and next walk the other listings in the same department, ordered by `publishedAt` descending. The back link returns to that department's search, not to the exact filters the visitor used.

Images with `isFloorplan` or `isEpc` are kept out of the gallery. Floor plans render in their own section. If a listing has none, the page says so. The location block prints the address and, when present, the stored coordinates. It does not embed a map.

Print calls `window.print()`. Share copies the current URL. The viewing form asks for name, email, phone, and a message, then tells the visitor that nothing was sent. It does not write an `Enquiry` row.

## Data model

Defined in `prisma/schema.prisma`.

**Office.** A branch: name, address, phone, email, opening hours, and a sort order. The seed creates North Leeds, East Leeds, and West Leeds. Phone numbers use the Ofcom fiction range `0113 496 0xxx`. Email addresses use `.example`, which is a reserved domain.

**Property.** One instruction.

- `department` is the search tab: `SALE`, `LET`, or `COMMERCIAL`.
- `intent` is `SALE` or `LET`. For a house or a flat it matches the department. For commercial it says whether that unit is for sale or to let.
- `status` is `AVAILABLE`, `UNDER_OFFER`, `SOLD_STC`, or `LET_AGREED`.
- `exclusive` and `featured` are flags. Featured listings are the ones on the home page. Exclusive listings are the premium collection.
- `propertyType` is the filter value. `style` is the free-text label in the heading, such as `Detached House` or `Retail unit`.
- Address is split into `street`, `area`, `city`, and `postcode` so search can match any part.
- `priceQualifier` is `ASKING`, `OIRO`, `OFFERS_OVER`, `FROM`, `GUIDE`, or `POA`. `POA` hides the number.
- `furnishing`, `epcRating`, `councilTaxBand`, `floorAreaSqFt`, and `availableFrom` are optional particulars.
- `officeId` is the branch that takes the viewing.

**PropertyImage.** `url`, alt text, sort order, and flags for a floor plan or an EPC graphic. The seed uses Unsplash URLs. The page still renders if an image fails to load, but the card will show a broken image rather than a generated placeholder.

**PropertyFeature.** One bullet on the listing, with a sort order.

**Enquiry.** Ready for later forms. `kind` is `VIEWING`, `VALUATION`, `MORTGAGE`, `REPAIR`, `INVESTMENT`, `CONTACT`, `PROPERTY_FINDER`, or `GENERAL`. It can point at a property and store extra fields in `payload`. Nothing in the app inserts these rows yet.

**Area.** A neighbourhood guide: slug, title, summary, body, optional image. The seed covers Chapel Allerton, Roundhay, Headingley, Leeds city centre, Alwoodley, and Shadwell.

**TeamMember.** Name, role, bio, optional contact details, and an optional office.

**Vacancy.** A job title, description, location, and an `active` flag. The careers page only lists active rows.

**Testimonial.** A quote, an author, and an optional role. The seed inserts two. No page renders them yet.

**User.** An email, a name, a role (`ADMIN` or `STAFF`), and `passwordHash`. The seed creates `admin@henosis.example` with the hash set to the literal string `not-set`. That is not a password and there is no login route.

## Seed data

`prisma/seed.ts` deletes existing rows in dependency order, then inserts:

- 3 offices
- 3 team members, one per office
- 1 vacancy (lettings negotiator)
- 2 testimonials
- 6 area guides
- 1 admin user
- 10 properties, with images and feature bullets

The ten listings are a mix on purpose, so each filter has something to return:

| Listing | Department | Why it is there |
| --- | --- | --- |
| Oakmere Drive, Alwoodley | Sale | Featured, exclusive, five bedrooms, £1,150,000 |
| Maple Crescent, Roundhay | Sale | Featured, `OIRO` qualifier |
| Ash Grove, Headingley | Sale | `UNDER_OFFER` |
| Orchard Plot, Alwoodley | Sale | Land, guide price, no bedroom count |
| The Old Vicarage, Shadwell | Sale | Featured, exclusive, character property |
| River Wharf, city centre | Let | Featured, furnished, £1,250 pcm |
| Crescent View, Chapel Allerton | Let | Unfurnished house |
| Victoria Court, city centre | Let | `LET_AGREED`, hidden unless the lettings search includes let-agreed |
| Station Parade, Chapel Allerton | Commercial | To let, £18,500 p.a., 850 sq ft |
| Low Lane, Pudsey | Commercial | For sale, mixed use, offers over £240,000 |

## Project layout

```
app/
  root.tsx                 Document, office loader, error page
  routes.ts                URL to module map
  app.css                  Tailwind theme: navy, pine, sand, serif headings
  content/sections.ts      Copy for marketing, legal, and calculator pages
  components/              Header, footer, search, cards, gallery, forms
  lib/db.server.ts         Prisma client
  lib/properties.server.ts Listing queries
  lib/search.ts            Query-string parsing and result links
  lib/format.ts            Prices and listing titles
  routes/                  One module per page
prisma/
  schema.prisma
  seed.ts
  migrations/              The init migration
```

Route modules import a generated type from `./+types/<route>`. Those files are created by `react-router typegen`, which `npm run typecheck` and the dev server both run. They are not written by hand. `tsconfig.json` includes `.react-router/types`.

Shared colours and the two fonts are in `app/app.css`. Inter is the body font. Source Serif 4 is the heading font. Both are loaded from Google Fonts in `app/root.tsx`.

## Deploying on Railway

`railway.toml` and `railway.json` are Railway's old Config as Code format. New services cannot opt into that, and it stops being read on 2027-01-01. This repo uses Infrastructure as Code instead: [`.railway/railway.ts`](.railway/railway.ts).

That file is a named partial called `henosis`. Applying it only claims the resources it names. It does not delete other services already in the Railway project.

It expects:

- an application service named `henosis`
- a Postgres service named `Postgres`

`DATABASE_URL` on the app is a reference to that database. The pre-deploy command is `npx prisma migrate deploy`, which runs the SQL in `prisma/migrations` before the new container takes traffic. The same command also runs at the start of `npm start`, so a deploy still migrates if the pre-deploy setting has not been applied yet.

The production image is the `Dockerfile`. `prisma` is a runtime dependency, and the image copies `prisma/` before `npm ci`, then runs `prisma generate`. That is what creates the client under `node_modules/.prisma`. Without that step the server crashes on boot with `@prisma/client did not initialize yet`.

Before the first production apply, check the names in `.railway/railway.ts` against the Railway canvas. If the service or database has a different name, change the strings in the file. A mismatch creates a second service instead of configuring the one that is already deploying.

```bash
railway login
railway link
railway config plan
railway config apply
```

`railway config plan` only prints the diff. Read it before apply.

Do not run `npm run db:seed` against production. The seed deletes the existing rows and replaces them with the sample listings.

Set `DATABASE_URL` on the Railway service to the Postgres connection string (the IaC file does this by reference). Railway injects it into the container. Do not commit that value.

## What is deliberately not built

These exist as pages, schema, or placeholder copy so the next pass does not have to invent the structure:

- Saving a viewing, valuation, mortgage, repair, investment, contact, or property-finder enquiry, and sending email
- Photo upload on a repair report
- A map of search results or of a single listing
- Stamp duty, capital gains, and rental yield calculations
- Staff authentication and a screen to create or edit listings
- Rendering the seeded testimonials

The `Enquiry` and `User` tables are the place those features will write. Do not treat the sample admin row as a working account.
