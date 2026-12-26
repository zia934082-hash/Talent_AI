import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    location: { type: String, default: "Remote" },
    type: {
      type: String,
      enum: ["Full-time", "Part-time", "Contract", "Internship"],
      default: "Full-time",
    },
    salary: { type: String, default: "" },
    description: { type: String, default: "" },
    skills: [{ type: String }],
    requiredExperience: { type: Number, default: 2 },
    requiredEducation: { type: String, default: "BS Computer Science" },
    status: {
      type: String,
      enum: ["Active", "Closing", "Closed"],
      default: "Active",
    },
    match: { type: Number, default: 0 },
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Job", jobSchema);