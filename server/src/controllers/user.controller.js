import User from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getUsers = asyncHandler(async (req, res) => {
  const { role, status, search } = req.query;
  const filter = {};

  if (role && role !== "all") filter.role = role.toLowerCase();
  if (status && status !== "all") filter.status = status;
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
      { company: { $regex: search, $options: "i" } },
    ];
  }

  const users = await User.find(filter).sort({ createdAt: -1 });
  res.json({ success: true, count: users.length, users });
});

export const getUserStats = asyncHandler(async (req, res) => {
  const [total, active, candidates, recruiters] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ status: "Active" }),
    User.countDocuments({ role: "candidate" }),
    User.countDocuments({ role: "recruiter" }),
  ]);
  res.json({ success: true, stats: { total, active, candidates, recruiters } });
});

export const getRecruiterStats = asyncHandler(async (req, res) => {
  const recruiters = await User.find({ role: "recruiter" });
  const stats = {
    total: recruiters.length,
    verified: recruiters.filter((r) => r.status === "Verified").length,
    pending: recruiters.filter((r) => r.status === "Pending").length,
    totalHires: recruiters.reduce((s, r) => s + (r.hires || 0), 0),
  };
  res.json({ success: true, stats });
});

export const getCompanyManagers = asyncHandler(async (req, res) => {
  const company = req.user.company?.trim();
  if (!company) {
    res.json({ success: true, managers: [] });
    return;
  }

  const escapedCompany = company.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const managers = await User.find({
    role: "recruiter",
    status: "Verified",
    company: { $regex: `^${escapedCompany}$`, $options: "i" },
  })
    .select("name email company")
    .sort({ name: 1 });
  res.json({ success: true, managers });
});

export const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }
  const isSelf = req.user._id.toString() === user._id.toString();
  const recruiterViewingCandidate =
    req.user.role === "recruiter" && user.role === "candidate";
  if (req.user.role !== "admin" && !isSelf && !recruiterViewingCandidate) {
    res.status(403);
    throw new Error("Not allowed to view this user");
  }
  if (recruiterViewingCandidate) {
    const candidateProfile = user.toObject();
    delete candidateProfile.cnic;
    res.json({ success: true, user: candidateProfile });
    return;
  }
  res.json({ success: true, user });
});

export const getContacts = asyncHandler(async (req, res) => {
  const users = await User.find({
    _id: { $ne: req.user._id },
    role: { $in: ["candidate", "recruiter"] },
    status: { $nin: ["Suspended", "Pending"] },
  })
    .select("name email role title company avatar")
    .sort({ name: 1 });
  res.json({ success: true, users });
});

export const createUser = asyncHandler(async (req, res) => {
  const { name, email, password, role, ...rest } = req.body;

  if (!name || !email || !password || !role) {
    res.status(400);
    throw new Error("Missing required fields");
  }

  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) {
    res.status(400);
    throw new Error("Email already registered");
  }

  const user = await User.create({
    name,
    email,
    password,
    role,
    status: role === "recruiter" ? "Pending" : "Active",
    ...rest,
  });

  res.status(201).json({ success: true, user });
});

export const registerRecruiter = asyncHandler(async (req, res) => {
  const {
    name,
    email,
    password,
    phone,
    cnic,
    company,
    industry,
    title,
    companyLocation,
    mapUrl,
    salaryAmount,
    salaryPeriod,
    location,
    aboutCompany,
  } = req.body;

  if (!name || !email || !password || !company) {
    res.status(400);
    throw new Error("Name, email, password, and company are required");
  }

  const normalizedEmail = email.trim().toLowerCase();
  const exists = await User.findOne({ email: normalizedEmail });
  if (exists) {
    res.status(400);
    throw new Error("Email already registered");
  }

  const user = await User.create({
    name,
    email: normalizedEmail,
    password,
    role: "recruiter",
    status: "Pending",
    phone,
    cnic,
    company,
    industry,
    title,
    companyLocation,
    mapUrl,
    salaryAmount,
    salaryPeriod,
    location,
    aboutCompany,
  });

  res.status(201).json({ success: true, user });
});

export const updateUser = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (req.user.role !== "admin" && req.user._id.toString() !== id) {
    res.status(403);
    throw new Error("Can only update your own profile");
  }

  const user = await User.findById(id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  if (req.body.email !== undefined) {
    const email = req.body.email.trim().toLowerCase();
    const duplicate = await User.findOne({ email, _id: { $ne: id } });
    if (duplicate) {
      res.status(400);
      throw new Error("Email already registered");
    }
    user.email = email;
  }

  const allowed = [
    "name", "title", "company", "industry", "location", "companyLocation",
    "mapUrl", "phone", "cnic", "bio", "portfolioUrl", "experience",
    "education", "skills", "expectedSalary", "salaryAmount", "salaryPeriod",
    "aboutCompany", "avatar",
  ];

  for (const key of allowed) {
    if (req.body[key] !== undefined) user[key] = req.body[key];
  }
  if (req.body.notifications !== undefined) {
    const preferenceKeys = [
      "jobMatches",
      "applicationUpdates",
      "messages",
      "weeklyReports",
    ];
    for (const key of preferenceKeys) {
      if (req.body.notifications[key] !== undefined) {
        if (typeof req.body.notifications[key] !== "boolean") {
          res.status(400);
          throw new Error(`Notification preference '${key}' must be a boolean`);
        }
        user.set(`notifications.${key}`, req.body.notifications[key]);
      }
    }
  }

  if (req.body.role !== undefined || req.body.status !== undefined) {
    if (req.user.role !== "admin") {
      res.status(403);
      throw new Error("Only admins can change user roles or status");
    }
  }
  if (req.body.role !== undefined) {
    if (!["candidate", "recruiter", "admin"].includes(req.body.role)) {
      res.status(400);
      throw new Error("Invalid user role");
    }
    user.role = req.body.role;
  }
  if (req.body.status !== undefined) {
    if (!["Active", "Pending", "Suspended", "Verified"].includes(req.body.status)) {
      res.status(400);
      throw new Error("Invalid user status");
    }
    user.status = req.body.status;
  }

  await user.save();
  res.json({ success: true, user });
});

export const updateUserStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (!["Active", "Pending", "Suspended", "Verified"].includes(status)) {
    res.status(400);
    throw new Error("Invalid status");
  }

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }
  res.json({ success: true, user });
});

export const deleteUser = asyncHandler(async (req, res) => {
  if (req.user._id.toString() === req.params.id) {
    res.status(400);
    throw new Error("Cannot delete your own account");
  }

  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }
  res.json({ success: true, message: "User deleted" });
});