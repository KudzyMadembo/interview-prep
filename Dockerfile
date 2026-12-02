FROM node:26-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
COPY client/package.json client/
COPY server/package.json server/
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run build -w client

FROM node:26-slim
ENV NODE_ENV=production API_PORT=8787 DATA_DIR=/data
WORKDIR /app
COPY --from=build /app/package.json /app/package-lock.json ./
COPY --from=build /app/server ./server
COPY --from=build /app/shared ./shared
COPY --from=build /app/client/dist ./client/dist
COPY --from=build /app/node_modules ./node_modules
VOLUME ["/data"]
EXPOSE 8787
CMD ["node", "server/src/index.ts"]
