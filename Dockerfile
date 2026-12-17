FROM node:22-alpine
WORKDIR /app
COPY package.json server.js SKILL.md ./
COPY examples ./examples
ENV NODE_ENV=production
CMD ["node", "server.js"]
