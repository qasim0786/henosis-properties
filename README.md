# Henosis

Leeds estate-agency site. React Router (the current Remix stack), TypeScript, Tailwind, Prisma, and Postgres.

## Setup

Postgres is expected on localhost. The database name is `henosis`.

```bash
createdb henosis
cp .env.example .env
npm install
npx prisma migrate dev
npx prisma db seed
npm run dev
```

The app runs at http://localhost:5173.

`.env` holds `DATABASE_URL`. It is gitignored. Copy `.env.example` if you clone the project.
