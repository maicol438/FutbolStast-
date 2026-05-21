# ✅ ERROR 3 CORREGIDO: Cambiado de node:14 a node:24-slim (imagen moderna y ligera)
FROM node:24-slim

WORKDIR /app

COPY package*.json ./

RUN npm install --omit=dev

COPY . .

# ✅ ERROR 4 CORREGIDO: Puerto corregido de 8080 → 3000 (coincide con process.env.PORT)
EXPOSE 3000

CMD ["npm", "start"]
