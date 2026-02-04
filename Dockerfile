FROM node:20-alpine3.20

ENV NODE_ENV=production

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .

RUN cp .env.example .env
ENTRYPOINT ["node", "server.js"]
