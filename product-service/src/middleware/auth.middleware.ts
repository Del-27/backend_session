import { NextFunction, Response, Request } from "express";

import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  //authorization : Bearer <token>
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  try {
    const decoded = jwt.verify(token, env.JWT_SECRET);
    next();
  } catch (e) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};
