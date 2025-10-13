# --- Giai đoạn build ---
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# --- Giai đoạn chạy ---
FROM node:20-alpine
WORKDIR /app

# Chỉ copy phần cần thiết để chạy
COPY --from=builder /app/dist ./dist
COPY package*.json ./

# Cài dependencies cần cho production
RUN npm install --omit=dev

# ⚠️ Render cần EXPOSE để detect port
EXPOSE 8080

# ⚙️ Lệnh chạy NestJS build sẵn
CMD ["node", "dist/main.js"]
