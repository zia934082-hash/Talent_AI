import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiBriefcase,
  FiMapPin,
  FiDollarSign,
  FiArrowLeft,
  FiPlus,
  FiCheckCircle,
  FiTag,
} from "react-icons/fi";
import InputField from "../../components/auth/InputField";
import Button from "../../components/common/Button";
import { apiRequest } from "../../utils/api";

const AddJob = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "Remote",
    type: "Full-time",
    salary: "",
    description: "",
    skills: [],
  });
  const [skillInput, setSkillInput] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);

  const updateField = (key, value) => {
    setForm((p) => ({ ...p, [key]: value }));
    if (errors[key]) setErrors((p) => ({ ...p, [key]: "" }));
    setServerError("");
  };

  const addSkill = () => {
    const skill = skillInput.trim();
    if (!skill) return;
    if (form.skills.includes(skill)) {
      setSkillInput("");
      return;
    }
    updateField("skills", [...form.skills, skill]);
    setSkillInput("");
  };

  const removeSkill = (skill) => {
    updateField(
      "skills",
      form.skills.filter((s) => s !== skill)
    );
  };

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Job title is required";
    if (!form.company.trim()) e.company = "Company name is required";
    if (!form.description.trim()) e.description = "Description is required";
    if (form.skills.length === 0) e.skills = "Add at least one skill";
    setErrors(e);
    return Object.values(e).every((v) => !v);
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setServerError("");
    if (!validate()) return;

    setLoading(true);
    try {
      const { job } = await apiRequest("/api/jobs", {
        method: "POST",
        body: JSON.stringify({
          title: form.title.trim(),
          company: form.company.trim(),
          location: form.location.trim() || "Remote",
          type: form.type,
          salary: form.salary.trim(),
          description: form.description.trim(),
          skills: form.skills,
        }),
      });
      setSuccess({
        ...job,
        id: job._id,
        postedAt: "Just now",
        postedBy: "You",
      });
    } catch (err) {
      setServerError(
        err.message === "Failed to fetch"
          ? "Unable to connect to the server. Check that the backend and MongoDB are running."
          : err.message || "Failed to create job"
      );
    } finally {
      setLoading(false);
    }
  };

  // ═══════════ SUCCESS ═══════════
  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto py-8"
      >
        <div className="glass-card p-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
            className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-500/20 
                       flex items-center justify-center mx-auto mb-6"
          >
            <FiCheckCircle className="text-emerald-600 dark:text-emerald-400 text-4xl" />
          </motion.div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">
            Job Posted Successfully! 🎉
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-6">
            <strong>{success.title}</strong> at <strong>{success.company}</strong> is now live.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              icon={<FiPlus />}
              onClick={() => {
                setSuccess(null);
                setForm({
                  title: "",
                  company: "",
                  location: "Remote",
                  type: "Full-time",
                  salary: "",
                  description: "",
                  skills: [],
                });
              }}
              className="flex-1"
            >
              Post Another
            </Button>
            <Button
              variant="secondary"
              icon={<FiArrowLeft />}
              onClick={() => navigate("/jobs")}
              className="flex-1"
            >
              Back to Jobs
            </Button>
          </div>
        </div>
      </motion.div>
    );
  }

  // ═══════════ FORM ═══════════
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="max-w-3xl mx-auto space-y-6"
    >
      <button
        onClick={() => navigate("/jobs")}
        className="flex items-center gap-2 text-sm font-medium text-slate-500 
                   dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 
                   transition-colors group"
      >
        <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
        Back to Jobs
      </button>

      <div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
          Post New Job
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Fill in the details to publish a new job opening
        </p>
      </div>

      <div className="glass-card p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-5">
          {serverError && (
            <div className="p-3 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 
                            dark:border-red-500/30 text-sm text-red-600 dark:text-red-400">
              {serverError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              label="Job Title"
              icon={FiBriefcase}
              placeholder="e.g. Senior React Developer"
              value={form.title}
              onChange={(e) => updateField("title", e.target.value)}
              error={errors.title}
            />
            <InputField
              label="Company"
              icon={FiBriefcase}
              placeholder="e.g. TechCorp Inc."
              value={form.company}
              onChange={(e) => updateField("company", e.target.value)}
              error={errors.company}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              label="Location"
              icon={FiMapPin}
              placeholder="e.g. Remote, Karachi"
              value={form.location}
              onChange={(e) => updateField("location", e.target.value)}
            />
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Job Type
              </label>
              <select
                value={form.type}
                onChange={(e) => updateField("type", e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-dark-800 
                           border-2 border-slate-200 dark:border-dark-700 
                           outline-none text-sm text-slate-800 dark:text-slate-100
                           focus:border-primary-400 focus:ring-2 focus:ring-primary-100
                           dark:focus:border-primary-500 dark:focus:ring-primary-500/20"
              >
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contract</option>
                <option>Internship</option>
              </select>
            </div>
          </div>

          <InputField
            label="Salary Range (optional)"
            icon={FiDollarSign}
            placeholder="e.g. $80k - $120k"
            value={form.salary}
            onChange={(e) => updateField("salary", e.target.value)}
          />

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Job Description
            </label>
            <textarea
              rows={5}
              value={form.description}
              onChange={(e) => updateField("description", e.target.value)}
              placeholder="Describe the role, responsibilities, and requirements..."
              className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-dark-800 
                          border-2 outline-none text-sm transition-all resize-none
                          text-slate-800 dark:text-slate-100
                          ${
                            errors.description
                              ? "border-red-300 dark:border-red-500"
                              : "border-slate-200 dark:border-dark-700 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 dark:focus:border-primary-500 dark:focus:ring-primary-500/20"
                          }`}
            />
            {errors.description && (
              <p className="text-xs text-red-500 mt-1.5">{errors.description}</p>
            )}
          </div>

          {/* Skills */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Required Skills
            </label>
            <div className="flex gap-2 mb-2">
              <div className="relative flex-1">
                <FiTag className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addSkill();
                    }
                  }}
                  placeholder="e.g. React (press Enter to add)"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-dark-800 
                             border-2 border-slate-200 dark:border-dark-700 outline-none text-sm
                             focus:border-primary-400 focus:ring-2 focus:ring-primary-100
                             dark:focus:border-primary-500 dark:focus:ring-primary-500/20
                             text-slate-800 dark:text-slate-100"
                />
              </div>
              <Button
                type="button"
                variant="secondary"
                onClick={addSkill}
                icon={<FiPlus />}
              >
                Add
              </Button>
            </div>
            {form.skills.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {form.skills.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg 
                               text-xs font-semibold bg-primary-50 dark:bg-primary-500/10 
                               text-primary-600 dark:text-primary-300"
                  >
                    {s}
                    <button
                      type="button"
                      onClick={() => removeSkill(s)}
                      className="hover:text-red-500 transition-colors"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
            {errors.skills && (
              <p className="text-xs text-red-500 mt-1.5">{errors.skills}</p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate("/jobs")}
              className="flex-1"
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1" disabled={loading}>
              {loading ? "Posting..." : "Post Job"}
            </Button>
          </div>
        </form>
      </div>
    </motion.div>
  );
};

export default AddJob;