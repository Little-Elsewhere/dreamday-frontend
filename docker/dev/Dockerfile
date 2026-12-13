FROM node:24-alpine

WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1 \
    COREPACK_ENABLE_DOWNLOAD_PROMPT=0

RUN corepack enable

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
RUN corepack install

EXPOSE 4000
CMD ["sh", "-c", "pnpm install --frozen-lockfile && pnpm dev"]
