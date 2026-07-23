import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export function requireAuth(req, res, next) {
  const authorizationHeader = req.get("authorization");

  if (!authorizationHeader) {
    return res.status(401).json({
      message: "Authorization header bulunamadı.",
    });
  }

  const [scheme, token] = authorizationHeader.split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({
      message: "Bearer token formatı geçersiz.",
    });
  }

  try {
    const payload = jwt.verify(token, env.jwtSecret, {
      issuer: "express-jwt-auth-api",
      audience: "express-jwt-auth-api-users",
    });

    if (typeof payload === "string") {
      return res.status(401).json({
        message: "Token payload formatı geçersiz.",
      });
    }

    req.auth = payload;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Token geçersiz veya süresi dolmuş.",
    });
  }
}
