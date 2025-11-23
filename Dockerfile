FROM oven/bun AS build-1

WORKDIR /app

# Cache packages installation
COPY package.json package.json
COPY bun.lockb bun.lockb
COPY public public
COPY tsconfig.json .
COPY bunfig.toml .

RUN bun install

COPY ./src ./src

ENV NODE_ENV=production

RUN bun run compile

FROM oven/bun AS build-2

WORKDIR /app

COPY --from=build-1 /app/server server
COPY package.json package.json
COPY bun.lockb bun.lockb
COPY public public
COPY tsconfig.json .
COPY bunfig.toml .

RUN bun install --production

CMD ["./server"]



# FROM gcr.io/distroless/base

# WORKDIR /app

# USER root

# COPY --from=build-1 --chown=root:root /app/server server
# COPY --from=build-2 --chown=root:root /app/node_modules node_modules
# COPY public public
# COPY tsconfig.json .
# COPY bunfig.toml .

# # ENV NODE_ENV=production

# CMD ["./server"]

# EXPOSE 3000
