
// function logBotStatus() {
//   const userId = process.env.USER_ID ?? "UNKNOWN";
//   console.log(`Bot is running for ${userId}`);
// }

// setInterval(logBotStatus, 5000);



setInterval(() => {
console.log(`Bot is running for ${process.env.USER_ID || "UNKNOWN"}`);
}, 5000);
