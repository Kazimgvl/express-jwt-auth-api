import express from "express";

import { authRouter } from "./routes/authRoutes.js";
import { userRouter } from "./routes/userRoutes.js";

export const app = express();

app.disable("x-powered-by");

app.use(express.json({ limit: "10kb" }));

app.use((req, res, next) => {
  console.log(
    `[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`
  );

  next();
});

app.get("/api/health", (req, res) => {
  return res.status(200).json({
    status: "ok",
    message: "Express JWT API çalışıyor.",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);

app.use((req, res) => {
  return res.status(404).json({
    message: "Endpoint bulunamadı.",
  });
});

app.use((error, req, res, next) => {
  console.error(error);

  return res.status(500).json({
    message: "Sunucuda beklenmeyen bir hata oluştu.",
  });
});
