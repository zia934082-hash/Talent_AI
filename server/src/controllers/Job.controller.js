import Job from "../models/Job.js";
import User from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getJobs = asyncHandler(async (req, res) => {
  const { search, status, type } = req.query;
  const filter = {};

  if (status && status !== "all") filter.status = status;
  if (type && type !== "all") filter.type = type;
  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { company: { $regex: search, $options: "i" } },
      { skills: { $regex: search, $options: "i" } },
    ];
  }

  const jobs = await Job.find(filter)
    .populate("postedBy", "name email")
    .sort({ createdAt: -1 });

  res.json({ success: true, count: jobs.length, jobs });
});

export const getJobById = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id).populate("postedBy", "name email");
  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }
  res.json({ success: true, job });
});

export const createJob = asyncHandler(async (req, res) => {
  const { title, company, location, type, salary, description, skills, requiredExperience, requiredEducation } = req.body;

  if (!title || !company) {
    res.status(400);
    throw new Error("Title and company are required");
  }

  const job = await Job.create({
    title,
    company,
    location: location || "Remote",
    type: type || "Full-time",
    salary: salary || "",
    description: description || "",
    skills: skills || [],
    requiredExperience: requiredExperience || 2,
    requiredEducation: requiredEducation || "BS Computer Science",
    postedBy: req.user._id,
  });

  await User.findByIdAndUpdate(req.user._id, { $inc: { jobsPosted: 1 } });

  res.status(201).json({ success: true, job });
});

export const updateJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }

  if (req.user.role !== "admin" && job.postedBy.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Not allowed to edit this job");
  }

  const allowed = [
    "title", "company", "location", "type", "salary", "description",
    "skills", "requiredExperience", "requiredEducation", "status",
  ];
  for (const key of allowed) {
    if (req.body[key] !== undefined) job[key] = req.body[key];
  }

  await job.save();
  res.json({ success: true, job });
});

export const deleteJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }

  if (req.user.role !== "admin" && job.postedBy.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Not allowed to delete this job");
  }

  await job.deleteOne();
  res.json({ success: true, message: "Job deleted" });
});