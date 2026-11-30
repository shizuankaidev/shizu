# syntax=docker/dockerfile:1

# ------------------------------ Build ------------------------------
FROM node:22-alpine AS build

WORKDIR /app

# Copia primeiro os manifests para aproveitar o cache de camadas.
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# ----------------------------- Runtime -----------------------------
FROM nginx:alpine AS runtime

# Configuração própria: subdiretório, fallback de SPA, cache e healthcheck.
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf

# O Vite publica com base /shizuPortifolio/, então o conteúdo vai para
# um diretório com o mesmo nome dentro da raiz do Nginx.
COPY --from=build /app/dist /usr/share/nginx/html/shizuPortifolio

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1/healthz > /dev/null || exit 1
