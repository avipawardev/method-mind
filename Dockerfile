FROM node:22-bookworm-slim AS build

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-bookworm-slim AS server-deps

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts

FROM node:22-bookworm-slim

# The runner compiles Java, C, and C++. jmods, docs, man pages, and locales are not used at run time.
RUN apt-get update \
  && apt-get install -y --no-install-recommends python3 openjdk-17-jdk-headless g++ gcc \
  && rm -rf /var/lib/apt/lists/* /var/cache/apt/* /usr/share/doc/* /usr/share/man/* /usr/share/info/* /usr/share/locale/* \
     /usr/lib/jvm/*/jmods /usr/lib/jvm/*/lib/src.zip /usr/lib/jvm/*/man \
  && rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack /opt/yarn-* /usr/local/bin/yarn /usr/local/bin/yarnpkg

WORKDIR /app
COPY --from=server-deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/server ./server
COPY --from=build /app/src/lib/seo.ts ./src/lib/seo.ts
COPY package.json ./

ENV NODE_ENV=production
EXPOSE 10000
CMD ["node", "--experimental-strip-types", "server/index.ts"]
