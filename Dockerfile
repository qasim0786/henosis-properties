FROM node:24-alpine AS base
RUN apk add --no-cache openssl

FROM base AS development-dependencies-env
WORKDIR /app
COPY package.json package-lock.json ./
COPY prisma ./prisma
RUN npm ci
COPY . .

FROM base AS production-dependencies-env
WORKDIR /app
COPY package.json package-lock.json ./
COPY prisma ./prisma
RUN npm ci --omit=dev
RUN npx prisma generate

FROM base AS build-env
WORKDIR /app
COPY --from=development-dependencies-env /app /app
RUN npm run build

FROM base
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
COPY prisma ./prisma
COPY --from=production-dependencies-env /app/node_modules ./node_modules
COPY --from=build-env /app/build ./build
CMD ["npm", "run", "start"]
