

import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const authMiddleware = (
  req,
  res,
  next,
) => {
  //authorization : Bearer <token>
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  try {
    const decoded = jwt.verify(token,process.env.JWT_SECRET);
    next();
  } catch (e) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};
