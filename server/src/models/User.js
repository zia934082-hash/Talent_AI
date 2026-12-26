import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true, minlength: 6, select: false },
    bootstrapAdmin: { type: Boolean, default: false, select: false },
    role: {
      type: String,
      enum: ["candidate", "recruiter", "admin"],
      default: "candidate",
    },
    status: {
      type: String,
      enum: ["Active", "Pending", "Suspended", "Verified"],
      default: "Active",
    },
    title: { type: String, default: "" },
    company: { type: String, default: "" },
    industry: { type: String, default: "" },
    location: { type: String, default: "" },
    companyLocation: { type: String, default: "" },
    mapUrl: { type: String, default: "" },
    phone: { type: String, default: "" },
    cnic: { type: String, default: "" },
    bio: { type: String, default: "" },
    portfolioUrl: { type: String, default: "" },
    experience: { type: String, default: "" },
    education: { type: String, default: "" },
    skills: [{ type: String }],
    expectedSalary: { type: String, default: "" },
    salaryAmount: { type: String, default: "" },
    salaryPeriod: { type: String, default: "monthly" },
    aboutCompany: { type: String, default: "" },
    notifications: {
      jobMatches: { type: Boolean, default: true },
      applicationUpdates: { type: Boolean, default: true },
      messages: { type: Boolean, default: true },
      weeklyReports: { type: Boolean, default: false },
    },
    jobsPosted: { type: Number, default: 0 },
    hires: { type: Number, default: 0 },
    rating: { type: Number, default: 0 },
    avatar: { type: String, default: null },
  },
  { timestamps: true }
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.matchPassword = async function (entered) {
  return bcrypt.compare(entered, this.password);
};

userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  delete obj.bootstrapAdmin;
  return obj;
};

export default mongoose.model("User", userSchema);