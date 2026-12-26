import { verifyToken } from "../utils/jwt.js";
import User from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const protect = asyncHandler(async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith("Bearer ")) {
    token = req.headers.authorization.split(" ")[1];
  } else if (req.cookies?.token) {
    token = req.cookies.token;
  }

  if (!token) {
    res.status(401);
    throw new Error("Not authorized — no token");
  }

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch {
    res.status(401);
    throw new Error("Invalid token");
  }

  const user = await User.findById(decoded.id);
  if (!user) {
    res.status(401);
    throw new Error("User not found");
  }
  if (user.status === "Pending") {
    res.status(403);
    throw new Error("Account is pending admin approval");
  }
  if (user.status === "Suspended") {
    res.status(403);
    throw new Error("Account suspended");
  }

  req.user = user;
  next();
});