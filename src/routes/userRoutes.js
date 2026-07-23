import { Router } from "express";

import { users } from "../data/users.js";
import { requireAuth } from "../middleware/authMiddleware.js";

export const userRouter = Router();

userRouter.get("/me", requireAuth, (req, res) => {
  const user = users.find(
    (currentUser) => currentUser.id === req.auth.sub
  );

  if (!user) {
    return res.status(404).json({
      message: "Token sahibine ait kullanıcı bulunamadı.",
    });
  }

  return res.status(200).json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
    },
  });
});
