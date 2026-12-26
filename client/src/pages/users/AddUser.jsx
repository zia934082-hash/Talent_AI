import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiUser,
  FiMail,
  FiLock,
  FiMapPin,
  FiArrowLeft,
  FiUserPlus,
  FiCheckCircle,
  FiCreditCard,
  FiPhone,
  FiBriefcase,
  FiAward,
  FiBookOpen,
  FiGlobe,
  FiDollarSign,
  FiPlus,
  FiTag,
} from "react-icons/fi";
import {
  validateEmail,
  validatePassword,
  validateName,
  validatePhone,
  validateCNIC,
  validateForm,
  isValid,
  formatCNIC,
  formatPhone,
} from "../../utils/validators";
import InputField from "../../components/auth/InputField";
import Button from "../../components/common/Button";
import { apiRequest } from "../../utils/api";

const EDUCATION_OPTIONS = [
  "High School",
  "Associate Degree",
  "BS Computer Science",
  "BS Software Engineering",
  "BS Information Technology",
  "BS Electrical Engineering",
  "MS Computer Science",
  "MS Software Engineering",
  "MBA",
  "PhD",
  "Other",
];

const AddUser = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    cnic: "",
    password: "",
    location: "",
    title: "",
    experience: "",
    education: "",
    bio: "",
    portfolioUrl: "",
    expectedSalary: "",
    salaryPeriod: "monthly",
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
    const e = validateForm(form, {
      name: validateName,
      email: validateEmail,
      password: validatePassword,
      phone: validatePhone,
      cnic: validateCNIC,
    });
    setErrors(e);
    return isValid(e);
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setServerError("");
    if (!validate()) return;

    setLoading(true);
    try {
      const { user } = await apiRequest("/api/users", {
        method: "POST",
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          password: form.password,
          phone: form.phone.trim(),
          cnic: form.cnic.trim(),
          role: "candidate",
          location: form.location.trim() || "Not specified",
          title: form.title.trim() || "Candidate",
          experience: form.experience.trim(),
          education: form.education.trim(),
          bio: form.bio.trim(),
          portfolioUrl: form.portfolioUrl.trim(),
          expectedSalary: form.expectedSalary.trim(),
          salaryPeriod: form.salaryPeriod,
          skills: form.skills,
        }),
      });
      setSuccess({ ...user, id: user._id, role: "Candidate" });
    } catch (err) {
      setServerError(
        err.message === "Failed to fetch"
          ? "Unable to connect to the server. Check that the backend and MongoDB are running."
          : err.message || "Failed to add candidate"
      );
    } finally {
      setLoading(false);
    }
  };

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
            Candidate Added Successfully
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-6">
            <strong>{success.name}</strong> has been added as a Candidate.
          </p>

          <div className="bg-slate-50 dark:bg-dark-800 rounded-xl p-4 mb-6 text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <Detail label="Name" value={success.name} />
              <Detail label="Email" value={success.email} />
              <Detail label="Phone" value={success.phone} />
              <Detail label="CNIC" value={success.cnic} />
              <Detail label="Title" value={success.title} />
              <Detail label="Location" value={success.location} />
              {success.experience && (
                <Detail label="Experience" value={`${success.experience} years`} />
              )}
              {success.education && (
                <Detail label="Education" value={success.education} />
              )}
              <Detail label="Status" value={success.status} />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              icon={<FiUserPlus />}
              onClick={() => {
                setSuccess(null);
                setForm({
                  name: "",
                  email: "",
                  phone: "",
                  cnic: "",
                  password: "",
                  location: "",
                  title: "",
                  experience: "",
                  education: "",
                  bio: "",
                  portfolioUrl: "",
                  expectedSalary: "",
                  salaryPeriod: "monthly",
                  skills: [],
                });
              }}
              className="flex-1"
            >
              Add Another
            </Button>
            <Button
              variant="secondary"
              icon={<FiArrowLeft />}
              onClick={() => navigate("/users")}
              className="flex-1"
            >
              Back to Users
            </Button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      <button
        onClick={() => navigate("/users/choose-type")}
        className="flex items-center gap-2 text-sm font-medium text-slate-500 
                   dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 
                   transition-colors group"
      >
        <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
        Back to User Type
      </button>

      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 
                        flex items-center justify-center flex-shrink-0 shadow-glow">
          <FiUser className="text-white text-xl" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
            Add New Candidate
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Create a candidate profile with full details
          </p>
        </div>
      </div>

      <div className="glass-card p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {serverError && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 
                         dark:border-red-500/30 text-sm text-red-600 dark:text-red-400"
            >
              {serverError}
            </motion.div>
          )}

          <SectionTitle icon={FiUser} title="Personal Information" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              label="Full Name"
              icon={FiUser}
              placeholder="e.g. Sarah Ahmed"
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              error={errors.name}
            />
            <InputField
              label="Email Address"
              type="email"
              icon={FiMail}
              placeholder="candidate@example.com"
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              error={errors.email}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              label="Phone Number"
              icon={FiPhone}
              placeholder="+92 300 1234567"
              value={form.phone}
              onChange={(e) => updateField("phone", formatPhone(e.target.value))}
              error={errors.phone}
            />
            <InputField
              label="CNIC"
              icon={FiCreditCard}
              placeholder="12345-1234567-1"
              value={form.cnic}
              onChange={(e) => updateField("cnic", formatCNIC(e.target.value))}
              error={errors.cnic}
            />
          </div>

          <InputField
            label="Location"
            icon={FiMapPin}
            placeholder="e.g. Karachi, PK"
            value={form.location}
            onChange={(e) => updateField("location", e.target.value)}
          />

          <InputField
            label="Temporary Password"
            type="password"
            icon={FiLock}
            placeholder="Minimum 6 characters"
            value={form.password}
            onChange={(e) => updateField("password", e.target.value)}
            error={errors.password}
          />

          <SectionTitle icon={FiBriefcase} title="Professional Information" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              label="Job Title"
              icon={FiBriefcase}
              placeholder="e.g. Frontend Developer"
              value={form.title}
              onChange={(e) => updateField("title", e.target.value)}
            />
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Years of Experience
              </label>
              <div className="relative">
                <FiAward className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
                <input
                  type="number"
                  min="0"
                  max="50"
                  value={form.experience}
                  onChange={(e) => updateField("experience", e.target.value)}
                  placeholder="e.g. 3"
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-dark-800 
                             border-2 border-slate-200 dark:border-dark-700 outline-none text-sm
                             text-slate-800 dark:text-slate-100
                             focus:border-primary-400 focus:ring-2 focus:ring-primary-100
                             dark:focus:border-primary-500 dark:focus:ring-primary-500/20"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Education
            </label>
            <div className="relative">
              <FiBookOpen className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
              <select
                value={form.education}
                onChange={(e) => updateField("education", e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-dark-800 
                           border-2 border-slate-200 dark:border-dark-700 outline-none text-sm
                           text-slate-800 dark:text-slate-100
                           focus:border-primary-400 focus:ring-2 focus:ring-primary-100
                           dark:focus:border-primary-500 dark:focus:ring-primary-500/20"
              >
                <option value="">Select education...</option>
                {EDUCATION_OPTIONS.map((e) => (
                  <option key={e} value={e}>
                    {e}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Skills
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
          </div>

          <SectionTitle icon={FiDollarSign} title="Salary & Portfolio" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              label="Expected Salary"
              icon={FiDollarSign}
              placeholder="e.g. 8000"
              value={form.expectedSalary}
              onChange={(e) => updateField("expectedSalary", e.target.value)}
            />

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Salary Period
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: "monthly", label: "Monthly" },
                  { value: "yearly", label: "Yearly" },
                ].map((opt) => (
                  <motion.button
                    key={opt.value}
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => updateField("salaryPeriod", opt.value)}
                    className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl 
                                border-2 text-sm font-semibold transition-all duration-300
                                ${
                                  form.salaryPeriod === opt.value
                                    ? "border-primary-500 bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 shadow-sm"
                                    : "border-slate-200 dark:border-dark-700 text-slate-600 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600"
                                }`}
                  >
                    {opt.label}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Portfolio / LinkedIn URL (optional)
            </label>
            <div className="relative">
              <FiGlobe className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="url"
                value={form.portfolioUrl}
                onChange={(e) => updateField("portfolioUrl", e.target.value)}
                placeholder="https://linkedin.com/in/username"
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-dark-800 
                           border-2 border-slate-200 dark:border-dark-700 outline-none text-sm
                           text-slate-800 dark:text-slate-100
                           focus:border-primary-400 focus:ring-2 focus:ring-primary-100
                           dark:focus:border-primary-500 dark:focus:ring-primary-500/20"
              />
            </div>
          </div>

          <SectionTitle icon={FiUser} title="About Candidate" />

          <div>
            <textarea
              rows={4}
              value={form.bio}
              onChange={(e) => updateField("bio", e.target.value)}
              placeholder="Short bio — experience, interests, career goals..."
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-dark-800 
                         border-2 border-slate-200 dark:border-dark-700 outline-none text-sm
                         text-slate-800 dark:text-slate-100 resize-none
                         focus:border-primary-400 focus:ring-2 focus:ring-primary-100
                         dark:focus:border-primary-500 dark:focus:ring-primary-500/20"
            />
          </div>

          <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200 
                          dark:border-blue-500/30 text-sm text-blue-700 dark:text-blue-400">
            The candidate account will be <strong>Active</strong> immediately and
            can start browsing and applying to jobs.
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate("/users/choose-type")}
              className="flex-1"
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1" disabled={loading}>
              {loading ? "Adding..." : "Add Candidate"}
            </Button>
          </div>
        </form>
      </div>
    </motion.div>
  );
};

const SectionTitle = ({ icon: Icon, title }) => (
  <div className="flex items-center gap-2 pt-4 border-t border-slate-100 dark:border-dark-700 first:border-t-0 first:pt-0">
    <Icon className="text-primary-600 dark:text-primary-400 text-lg" />
    <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
      {title}
    </h3>
  </div>
);

const Detail = ({ label, value }) => (
  <div className="flex flex-col">
    <span className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wider">
      {label}
    </span>
    <span className="font-semibold text-slate-800 dark:text-slate-100">
      {value}
    </span>
  </div>
);

export default AddUser;