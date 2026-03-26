import jwt from "jsonwebtoken";
import asyncHandler from "../utils/asyncHandler.js";
import { findUserById } from "../models/userModel.js";
import { sanitizeUser } from "../utils/serializers.js";

const extractToken = (header = "") => {
  if (!header.startsWith("Bearer ")) {
    return null;
  }

  return header.slice(7);
};

export const protect = asyncHandler(async (req, res, next) => {
  const token = extractToken(req.headers.authorization);

  if (!token) {
    res.status(401);
    throw new Error("Authentication required.");
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await findUserById(decoded.sub);

    if (!user) {
      res.status(401);
      throw new Error("User account no longer exists.");
    }

    req.user = sanitizeUser(user);
    next();
  } catch (error) {
    res.status(401);
    throw new Error("Invalid or expired token.");
  }
});

export const requireRole =
  (...roles) =>
  (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      res.status(403);
      throw new Error("You do not have permission to perform this action.");
    }

    next();
  };
