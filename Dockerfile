# Etapa de build: instala solo dependencias de producción con el lockfile.
FROM node:26-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev

# Etapa runtime: imagen mínima ejecutando como usuario no privilegiado.
FROM node:26-alpine
WORKDIR /app
COPY --from=build /app/node_modules ./node_modules
COPY package.json ./
COPY src/ ./src/
# Etapa de build: instala solo dependencias de producción con el lockfile.
FROM node:26-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev

# Etapa runtime: imagen mínima ejecutando como usuario no privilegiado.
FROM node:26-alpine
WORKDIR /app
COPY --from=build /app/node_modules ./node_modules
COPY package.json ./
COPY src/ ./src/
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -qO- http://localhost:3000/health || exit 1
USER node
CMD ["node", "src/app.js"]

EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -qO- http://localhost:3000/health || exit 1
CMD ["node", "src/app.js"]
USER node
