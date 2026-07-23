import { randomUUID } from "node:crypto";
import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { env } from "../config/env.js";
import { users } from "../data/users.js";

export const authRouter = Router();

authRouter.post("/register", async (req, res, next) => {
  try {
    const { name, email, password } = req.body ?? {};

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return res.status(400).json({
        message: "name, email ve password alanları zorunludur.",
      });
    }

    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedName.length < 2) {
      return res.status(400).json({
        message: "İsim en az 2 karakter olmalıdır.",
      });
    }

    if (!normalizedEmail.includes("@")) {
      return res.status(400).json({
        message: "Geçerli bir e-posta adresi gir.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Şifre en az 8 karakter olmalıdır.",
      });
    }

    const existingUser = users.find(
      (user) => user.email === normalizedEmail
    );

    if (existingUser) {
      return res.status(409).json({
        message: "Bu e-posta adresi zaten kayıtlı.",
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const user = {
      id: randomUUID(),
      name: normalizedName,
      email: normalizedEmail,
      passwordHash,
      createdAt: new Date().toISOString(),
    };

    users.push(user);

    return res.status(201).json({
      message: "Kullanıcı başarıyla oluşturuldu.",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
});

authRouter.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body ?? {};

    if (typeof email !== "string" || typeof password !== "string") {
      return res.status(400).json({
        message: "email ve password alanları zorunludur.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = users.find(
      (currentUser) => currentUser.email === normalizedEmail
    );

    if (!user) {
      return res.status(401).json({
        message: "E-posta veya şifre hatalı.",
      });
    }

    const passwordIsCorrect = await bcrypt.compare(
      password,
      user.passwordHash
    );

    if (!passwordIsCorrect) {
      return res.status(401).json({
        message: "E-posta veya şifre hatalı.",
      });
    }

    const accessToken = jwt.sign(
      {
        sub: user.id,
        email: user.email,
      },
      env.jwtSecret,
      {
        expiresIn: env.jwtExpiresIn,
        issuer: "express-jwt-auth-api",
        audience: "express-jwt-auth-api-users",
      }
    );

    return res.status(200).json({
      message: "Giriş başarılı.",
      tokenType: "Bearer",
      accessToken,
      expiresIn: env.jwtExpiresIn,
    });
  } catch (error) {
    next(error);
  }
});
