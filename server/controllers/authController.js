import asyncHandler from "../utils/asyncHandler.js";
import { comparePassword, hashPassword } from "../utils/passwordUtils.js";
import { generateToken } from "../utils/tokenUtils.js";
import { createUser, findUserByEmail, findUserById, updateUserProfile } from "../models/userModel.js";
import { sanitizeUser } from "../utils/serializers.js";

export const registerUser = asyncHandler(async (req, res) => {
  const { fullName, email, password, role, companyName } = req.body;

  if (!fullName || !email || !password || !role) {
    res.status(400);
    throw new Error("Full name, email, password, and role are required.");
  }

  if (!["candidate", "employer"].includes(role)) {
    res.status(400);
    throw new Error("Role must be candidate or employer.");
  }

  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    res.status(409);
    throw new Error("An account with this email already exists.");
  }

  const passwordHash = await hashPassword(password);
  const user = await createUser({
    fullName,
    email,
    passwordHash,
    role,
    companyName: role === "employer" ? companyName : null
  });

  res.status(201).json({
    token: generateToken(user),
    user: sanitizeUser(user)
  });
});

export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error("Email and password are required.");
  }

  const user = await findUserByEmail(email);

  if (!user || !(await comparePassword(password, user.password_hash))) {
    res.status(401);
    throw new Error("Invalid email or password.");
  }

  res.json({
    token: generateToken(user),
    user: sanitizeUser(user)
  });
});

export const getCurrentUser = asyncHandler(async (req, res) => {
  const user = await findUserById(req.user.id);
  res.json({
    user: sanitizeUser(user)
  });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const payload = {
    fullName: req.body.fullName || null,
    headline: req.body.headline || null,
    bio: req.body.bio || null,
    location: req.body.location || null,
    website: req.body.website || null,
    companyName: req.user.role === "employer" ? req.body.companyName || null : null,
    companySize: req.user.role === "employer" ? req.body.companySize || null : null,
    skills:
      req.user.role === "candidate"
        ? (req.body.skills || "")
            .split(",")
            .map((skill) => skill.trim())
            .filter(Boolean)
        : null
  };

  const updatedUser = await updateUserProfile(req.user.id, payload);

  res.json({
    user: sanitizeUser(updatedUser)
  });
});
