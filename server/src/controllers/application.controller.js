import Application from "../models/Application.js";
import Job from "../models/Job.js";
import User from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const applyToJob = asyncHandler(async (req, res) => {
  const { jobId, match } = req.body;

  const job = await Job.findById(jobId);
  if (!job) {
    res.status(404);
    throw new Error("Job not found");
  }

  const existing = await Application.findOne({
    job: jobId,
    candidate: req.user._id,
  });
  if (existing) {
    res.status(400);
    throw new Error("Already applied to this job");
  }

  const application = await Application.create({
    job: jobId,
    candidate: req.user._id,
    match: match || 0,
  });

  res.status(201).json({ success: true, application });
});

export const getMyApplications = asyncHandler(async (req, res) => {
  const applications = await Application.find({ candidate: req.user._id })
    .populate("job")
    .sort({ createdAt: -1 });
  res.json({ success: true, applications });
});

export const getAllApplications = asyncHandler(async (req, res) => {
  const filter =
    req.user.role === "admin"
      ? {}
      : {
          $or: [
            {
              job: {
                $in: await Job.find({ postedBy: req.user._id }).distinct("_id"),
              },
            },
            { assignedManager: req.user._id },
          ],
        };
  const applications = await Application.find(filter)
    .populate("job")
    .populate("candidate", "name email title skills")
    .populate("assignedManager", "name email company")
    .sort({ createdAt: -1 });
  res.json({ success: true, applications });
});

export const updateApplicationStatus = asyncHandler(async (req, res) => {
  const { status, stage, assignedManager, interviewAt, interviewDetails } = req.body;
  const validStatuses = ["Under Review", "Interview", "Rejected", "Hired"];
  if (status !== undefined && !validStatuses.includes(status)) {
    res.status(400);
    throw new Error("Invalid application status");
  }
  if (stage !== undefined && typeof stage !== "string") {
    res.status(400);
    throw new Error("Application stage must be text");
  }
  if (
    assignedManager !== undefined &&
    assignedManager !== null &&
    typeof assignedManager !== "string"
  ) {
    res.status(400);
    throw new Error("Assigned manager must be a recruiter ID or null");
  }
  if (interviewAt !== undefined && typeof interviewAt !== "string") {
    res.status(400);
    throw new Error("Interview date and time are required");
  }
  if (
    interviewDetails !== undefined &&
    (typeof interviewDetails !== "string" || interviewDetails.length > 1000)
  ) {
    res.status(400);
    throw new Error("Interview details must be text no longer than 1000 characters");
  }
  if (
    status === undefined &&
    stage === undefined &&
    assignedManager === undefined &&
    interviewAt === undefined &&
    interviewDetails === undefined
  ) {
    res.status(400);
    throw new Error("An application update is required");
  }

  const application = await Application.findById(req.params.id);
  if (!application) {
    res.status(404);
    throw new Error("Application not found");
  }

  const job = await Job.findById(application.job).select("postedBy company");
  if (!job) {
    res.status(404);
    throw new Error("The job for this application no longer exists");
  }
  const isJobOwner = job.postedBy.toString() === req.user._id.toString();
  const isAssignedManager =
    application.assignedManager?.toString() === req.user._id.toString();
  if (req.user.role === "recruiter" && !isJobOwner && !isAssignedManager) {
    res.status(403);
    throw new Error("You can only manage applications for jobs or employees assigned to you");
  }

  const nextStatus = status ?? application.status;
  if (interviewAt !== undefined) {
    const scheduledAt = new Date(interviewAt);
    if (Number.isNaN(scheduledAt.getTime()) || scheduledAt <= new Date()) {
      res.status(400);
      throw new Error("Interview must be scheduled for a future date and time");
    }
    if (nextStatus !== "Interview") {
      res.status(400);
      throw new Error("Interview details can only be set for an interview-stage application");
    }
    application.interviewAt = scheduledAt;
  }
  if (nextStatus === "Interview" && !application.interviewAt) {
    res.status(400);
    throw new Error("Schedule an interview date and time before moving this application to Interview");
  }
  if (interviewDetails !== undefined) {
    application.interviewDetails = interviewDetails.trim();
  }

  if (status !== undefined && status !== application.status) {
    application.statusUpdatedAt = new Date();
  }
  if (status && status !== "Interview" && application.status === "Interview") {
    application.interviewAt = null;
    application.interviewDetails = "";
  }
  if (status === "Hired" && application.status !== "Hired") {
    application.hiredAt = new Date();
  } else if (status && status !== "Hired" && application.status === "Hired") {
    application.hiredAt = null;
    application.assignedManager = null;
    application.managerAssignedAt = null;
  }
  if (status !== undefined) application.status = status;
  if (stage !== undefined) application.stage = stage;

  if (assignedManager !== undefined) {
    if (application.status !== "Hired") {
      res.status(400);
      throw new Error("A manager can only be assigned to a hired candidate");
    }

    if (assignedManager === null) {
      application.assignedManager = null;
      application.managerAssignedAt = null;
    } else {
      if (!/^[a-f\d]{24}$/i.test(assignedManager)) {
        res.status(400);
        throw new Error("Invalid recruiter ID");
      }

      const manager = await User.findOne({
        _id: assignedManager,
        role: "recruiter",
        status: "Verified",
      }).select("company");
      if (!manager) {
        res.status(404);
        throw new Error("Verified company manager not found");
      }
      if (
        !job.company ||
        manager.company?.trim().toLowerCase() !== job.company.trim().toLowerCase()
      ) {
        res.status(400);
        throw new Error("The manager must belong to the same company as the job");
      }
      if (application.assignedManager?.toString() !== manager._id.toString()) {
        application.assignedManager = manager._id;
        application.managerAssignedAt = new Date();
      }
    }
  }

  await application.save();

  await application.populate("job");
  await application.populate("candidate", "name email title skills");
  await application.populate("assignedManager", "name email company");
  res.json({ success: true, application });
});