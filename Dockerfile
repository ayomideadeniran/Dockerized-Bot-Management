FROM node:18-alpine
WORKDIR /app
COPY bot.js .
# COPY --from=base /app/bot.js .
CMD ["node", "bot.js"]