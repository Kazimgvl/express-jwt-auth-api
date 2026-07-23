import { app } from "./app.js";
import { env } from "./config/env.js";

const server = app.listen(env.port, () => {
  console.log(`Server çalışıyor: http://localhost:${env.port}`);
});

server.on("error", (error) => {
  console.error("Server başlatılamadı:", error);
  process.exit(1);
});

function shutdown(signal) {
  console.log(`${signal} alındı. Server kapatılıyor...`);

  server.close(() => {
    console.log("Server güvenli şekilde kapatıldı.");
    process.exit(0);
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
