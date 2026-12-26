import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiBriefcase,
  FiMapPin,
  FiDollarSign,
  FiArrowLeft,
  FiPlus,
  FiSave,
  FiCheckCircle,
  FiTag,
} from "react-icons/fi";
import InputField from "../../components/auth/InputField";
import Button from "../../components/common/Button";
import { apiRequest } from "../../utils/api";

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [originalJob, setOriginalJob] = useState(null);
  const [loadError, setLoadError] = useState("");

  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    type: "Full-time",
    salary: "",
    description: "",
    skills: [],
    status: "Active",
  });
  const [skillInput, setSkillInput] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let active = true;
    apiRequest(`/api/jobs/${id}`)
      .then(({ job }) => {
        if (!active) return;
        setOriginalJob(job);
        setForm({
          title: job.title || "",
          company: job.company || "",
          location: job.location || "",
          type: job.type || "Full-time",
          salary: job.salary || "",
          description: job.description || "",
          skills: job.skills || [],
          status: job.status || "Active",
        });
      })
      .catch((error) => {
        if (active) setLoadError(error.message);
      });
    return () => {
      active = false;
    };
  }, [id]);

  const updateField = (key, value) => {
    setForm((p) => ({ ...p, [key]: value }));
    if (errors[key]) setErrors((p) => ({ ...p, [key]: "" }));
  };

  const addSkill = () => {
    const skill = skillInput.trim();
    if (!skill || form.skills.includes(skill)) {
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
    setErrors(e);
    return Object.values(e).every((v) => !v);
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setServerError("");
    if (!validate()) return;

    setLoading(true);
    try {
      await apiRequest(`/api/jobs/${id}`, {
        method: "PUT",
        body: JSON.stringify({
          title: form.title.trim(),
          company: form.company.trim(),
          location: form.location.trim() || "Remote",
          type: form.type,
          salary: form.salary.trim(),
          description: form.description.trim(),
          skills: form.skills,
          status: form.status,
        }),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (error) {
      setServerError(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!originalJob && !loadError) {
    return <div className="glass-card p-12 text-center">Loading job...</div>;
  }

  if (!originalJob) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center">
        <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-dark-800 flex items-center justify-center mx-auto mb-4">
          <FiBriefcase className="text-slate-400 text-2xl" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">
          Job not found
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-6">
          {loadError || "This job may have been deleted or the ID is invalid."}
        </p>
        <Link to="/jobs">
          <Button icon={<FiArrowLeft />}>Back to Jobs</Button>
        </Link>
      </div>
    );
  }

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
          Edit Job
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Update the job posting details
        </p>
      </div>

      <div className="glass-card p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-5">
          {serverError && (
            <div className="p-3 rounded-xl bg-red-50 text-sm text-red-600">
              {serverError}
            </div>
          )}
          {saved && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 
                         border border-emerald-200 dark:border-emerald-500/30 
                         text-sm text-emerald-700 dark:text-emerald-400 
                         flex items-center gap-2"
            >
              <FiCheckCircle className="flex-shrink-0" />
              Changes saved successfully!
            </motion.div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              label="Job Title"
              icon={FiBriefcase}
              value={form.title}
              onChange={(e) => updateField("title", e.target.value)}
              error={errors.title}
            />
            <InputField
              label="Company"
              icon={FiBriefcase}
              value={form.company}
              onChange={(e) => updateField("company", e.target.value)}
              error={errors.company}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              label="Location"
              icon={FiMapPin}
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
                           border-2 border-slate-200 dark:border-dark-700 outline-none text-sm
                           text-slate-800 dark:text-slate-100
                           focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
              >
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contract</option>
                <option>Internship</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              label="Salary"
              icon={FiDollarSign}
              value={form.salary}
              onChange={(e) => updateField("salary", e.target.value)}
            />
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Status
              </label>
              <select
                value={form.status}
                onChange={(e) => updateField("status", e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-dark-800 
                           border-2 border-slate-200 dark:border-dark-700 outline-none text-sm
                           text-slate-800 dark:text-slate-100
                           focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
              >
                <option>Active</option>
                <option>Closing</option>
                <option>Closed</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Job Description
            </label>
            <textarea
              rows={5}
              value={form.description}
              onChange={(e) => updateField("description", e.target.value)}
              className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-dark-800 
                          border-2 outline-none text-sm resize-none
                          text-slate-800 dark:text-slate-100
                          ${
                            errors.description
                              ? "border-red-300 dark:border-red-500"
                              : "border-slate-200 dark:border-dark-700 focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
                          }`}
            />
            {errors.description && (
              <p className="text-xs text-red-500 mt-1.5">{errors.description}</p>
            )}
          </div>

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
                  placeholder="Add a skill..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-dark-800 
                             border-2 border-slate-200 dark:border-dark-700 outline-none text-sm
                             focus:border-primary-400 focus:ring-2 focus:ring-primary-100
                             text-slate-800 dark:text-slate-100"
                />
              </div>
              <Button type="button" variant="secondary" onClick={addSkill} icon={<FiPlus />}>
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
                      className="hover:text-red-500"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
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
            <Button
              type="submit"
              icon={<FiSave />}
              className="flex-1"
              disabled={loading}
            >
              {loading ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </div>
    </motion.div>
  );
};

export default EditJob;