
import "dotenv/config";

const port = Number(process.env.PORT ?? 3000);
const jwtSecret = process.env.JWT_SECRET;
const jwtExpiresIn = process.env.JWT_EXPIRES_IN ?? "1h";

if (!Number.isInteger(port) || port <= 0) {
  throw new Error("PORT pozitif bir tam sayı olmalıdır.");
}

if (!jwtSecret || jwtSecret.length < 32) {
  throw new Error(
    "JWT_SECRET bulunamadı veya çok kısa. En az 32 karakter kullan."
  );
}

export const env = Object.freeze({
  port,
  jwtSecret,
  jwtExpiresIn,
});