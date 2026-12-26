import User from "../models/User.js";
import { signToken } from "../utils/jwt.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getSetupStatus = asyncHandler(async (_req, res) => {
  const needsInitialAdmin = !(await User.exists({}));
  res.json({ success: true, needsInitialAdmin });
});

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role) {
    res.status(400);
    throw new Error("Name, email, password, and role are required");
  }

  if (!["admin", "candidate", "recruiter"].includes(role)) {
    res.status(400);
    throw new Error("Invalid account role");
  }

  const needsInitialAdmin = !(await User.exists({}));
  if (needsInitialAdmin && role !== "admin") {
    res.status(409);
    throw new Error("The first account must be the platform admin");
  }
  if (!needsInitialAdmin && role === "admin") {
    res.status(403);
    throw new Error("Admin registration is only available for the first account");
  }

  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) {
    res.status(409);
    throw new Error("Email already registered");
  }

  const isInitialAdmin = needsInitialAdmin;
  let user;
  try {
    user = await User.create({
      name,
      email,
      password,
      role,
      status: isInitialAdmin ? "Active" : "Pending",
      bootstrapAdmin: isInitialAdmin,
    });
  } catch (error) {
    if (error.code === 11000) {
      res.status(409);
      if (error.keyPattern?.bootstrapAdmin) {
        throw new Error(
          "Initial admin setup was completed by another request. Reload and try again."
        );
      }
      throw new Error("Email already registered");
    }
    throw error;
  }

  const requiresApproval = user.status === "Pending";
  let token;
  if (!requiresApproval) {
    token = signToken(user._id, user.role);
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "lax",
    });
  }

  res.status(201).json({
    success: true,
    user,
    requiresApproval,
    ...(token ? { token } : {}),
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password, role } = req.body;

  if (!email || !password || !role) {
    res.status(400);
    throw new Error("Email, password, and role are required");
  }

  const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
  if (!user) {
    res.status(401);
    throw new Error("No account found with this email");
  }

  const isMatch = await user.matchPassword(password);
  if (!isMatch) {
    res.status(401);
    throw new Error("Incorrect password");
  }

  if (user.role !== role) {
    res.status(403);
    throw new Error(`This account is a ${user.role}. Select the correct role.`);
  }

  if (user.status === "Pending") {
    res.status(403);
    throw new Error("Account is pending admin approval");
  }

  if (user.status === "Suspended") {
    res.status(403);
    throw new Error("Account suspended");
  }

  const token = signToken(user._id, user.role);

  res.cookie("token", token, {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    sameSite: "lax",
  });

  res.json({ success: true, user, token });
});

export const getMe = asyncHandler(async (req, res) => {
  res.json({ success: true, user: req.user });
});

export const logout = asyncHandler(async (req, res) => {
  res.clearCookie("token");
  res.json({ success: true, message: "Logged out" });
});

export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    res.status(400);
    throw new Error("Current and new passwords are required");
  }
  if (newPassword.length < 6) {
    res.status(400);
    throw new Error("New password must be at least 6 characters long");
  }

  const user = await User.findById(req.user._id).select("+password");
  if (!user || !(await user.matchPassword(currentPassword))) {
    res.status(400);
    throw new Error("Current password is incorrect");
  }

  user.password = newPassword;
  await user.save();
  res.json({ success: true, message: "Password updated" });
});