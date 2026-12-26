import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
    candidate: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    assignedManager: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    hiredAt: { type: Date, default: null },
    managerAssignedAt: { type: Date, default: null },
    statusUpdatedAt: { type: Date, default: null },
    interviewAt: { type: Date, default: null },
    interviewDetails: { type: String, default: "" },
    status: {
      type: String,
      enum: ["Under Review", "Interview", "Rejected", "Hired"],
      default: "Under Review",
    },
    stage: { type: String, default: "Screening" },
    match: { type: Number, default: 0 },
  },
  { timestamps: true }
);

applicationSchema.index({ job: 1, candidate: 1 }, { unique: true });

export default mongoose.model("Application", applicationSchema);