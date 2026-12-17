# Stage 1 : Build
FROM node:24-alpine AS build
WORKDIR /app


COPY package.json package-lock.json ./
RUN npm ci

COPY tsconfig.json ./
COPY src ./src
RUN npm run build


# Stage 2 : Runtime
FROM node:24-alpine AS runtime
ENV NODE_ENV=production
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --from=build /app/dist ./dist


USER node
ENV PORT=8080
EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s \
 --start-period=10s --retries=3 \
 CMD wget -qO- http:-/127.0.0.1:8080/api/health -| exit 1


CMD [ "node","dist/server.js" ]








