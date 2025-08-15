# -------- Stage 1: install production deps
FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev

# -------- Stage 2: runtime image (small)
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=deps /app/node_modules /app/node_modules
COPY src/ src/
COPY public/ public/
EXPOSE 3000
CMD ["node", "src/server.js"]
