import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiUser,
  FiMail,
  FiMapPin,
  FiArrowLeft,
  FiSave,
  FiCheckCircle,
  FiBriefcase,
  FiCreditCard,
  FiPhone,
  FiMap,
  FiDollarSign,
  FiGlobe,
} from "react-icons/fi";
import {
  validateEmail,
  validateName,
  validatePhone,
  validateCNIC,
  validateCompany,
  validateForm,
  isValid,
  formatCNIC,
  formatPhone,
} from "../../utils/validators";
import InputField from "../../components/auth/InputField";
import Button from "../../components/common/Button";
import Avatar from "../../components/common/Avatar";
import { apiRequest } from "../../utils/api";

const COMPANY_OPTIONS = [
  "TechCorp Inc.",
  "DataFlow AI",
  "Creative Studio",
  "CloudNine",
  "FinTech Solutions",
  "AppWorks",
  "Other",
];

const INDUSTRY_OPTIONS = [
  "Technology",
  "Finance",
  "Healthcare",
  "E-commerce",
  "Education",
  "Manufacturing",
  "Other",
];

const EditRecruiter = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [originalRecruiter, setOriginalRecruiter] = useState(null);
  const [loadError, setLoadError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    cnic: "",
    company: "",
    industry: "",
    title: "",
    companyLocation: "",
    mapUrl: "",
    salaryAmount: "",
    salaryPeriod: "monthly",
    location: "",
    status: "Pending",
    aboutCompany: "",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let active = true;
    apiRequest(`/api/users/${id}`)
      .then(({ user }) => {
        if (!active) return;
        setOriginalRecruiter(user);
        setForm({
          name: user.name || "",
          email: user.email || "",
          phone: user.phone || "",
          cnic: user.cnic || "",
          company: user.company || "",
          industry: user.industry || "",
          title: user.title || "",
          companyLocation: user.companyLocation || "",
          mapUrl: user.mapUrl || "",
          salaryAmount: user.salaryAmount || "",
          salaryPeriod: user.salaryPeriod || "monthly",
          location: user.location || "",
          status: user.status || "Pending",
          aboutCompany: user.aboutCompany || "",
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
    setServerError("");
  };

  const validate = () => {
    const e = validateForm(form, {
      name: validateName,
      email: validateEmail,
      phone: validatePhone,
      cnic: validateCNIC,
      company: validateCompany,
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
      await apiRequest(`/api/users/${id}`, {
        method: "PUT",
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          phone: form.phone.trim(),
          cnic: form.cnic.trim(),
          company: form.company.trim(),
          industry: form.industry.trim() || "Other",
          title: form.title.trim() || "Recruiter",
          companyLocation: form.companyLocation.trim() || "Not specified",
          mapUrl: form.mapUrl.trim(),
          salaryAmount: form.salaryAmount.trim(),
          salaryPeriod: form.salaryPeriod,
          location: form.location.trim() || "Not specified",
          status: form.status,
          aboutCompany: form.aboutCompany.trim(),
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

  if (!originalRecruiter && !loadError) {
    return <div className="glass-card p-12 text-center">Loading recruiter...</div>;
  }

  if (!originalRecruiter) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center">
        <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-dark-800 flex items-center justify-center mx-auto mb-4">
          <FiUser className="text-slate-400 text-2xl" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">
          Recruiter not found
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-6">
          {loadError || "This recruiter may have been deleted or the ID is invalid."}
        </p>
        <Link to="/recruiters">
          <Button icon={<FiArrowLeft />}>Back to Recruiters</Button>
        </Link>
      </div>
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
        onClick={() => navigate("/recruiters")}
        className="flex items-center gap-2 text-sm font-medium text-slate-500 
                   dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 
                   transition-colors group"
      >
        <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
        Back to Recruiters
      </button>

      <div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
          Edit Recruiter
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Update personal details, company info, and salary preferences
        </p>
      </div>

      <div className="glass-card p-6 flex items-center gap-4">
        <Avatar name={form.name || "Recruiter"} size="xl" />
        <div>
          <p className="font-semibold text-slate-800 dark:text-slate-100">
            {form.name || "Recruiter Name"}
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {form.email || "recruiter@company.com"}
          </p>
          <p className="text-xs text-slate-400 mt-0.5">
            {form.company || "Company"} · {form.title || "Recruiter"}
          </p>
        </div>
      </div>

      <div className="glass-card p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {serverError && (
            <div className="p-3 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 
                            dark:border-red-500/30 text-sm text-red-600 dark:text-red-400">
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

          <SectionTitle icon={FiUser} title="Personal Information" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              label="Full Name"
              icon={FiUser}
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              error={errors.name}
            />
            <InputField
              label="Email Address"
              type="email"
              icon={FiMail}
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
            label="Personal Location"
            icon={FiMapPin}
            placeholder="e.g. Karachi, PK"
            value={form.location}
            onChange={(e) => updateField("location", e.target.value)}
          />

          <SectionTitle icon={FiBriefcase} title="Company Information" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Company
              </label>
              <select
                value={form.company}
                onChange={(e) => updateField("company", e.target.value)}
                className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-dark-800 
                            border-2 outline-none text-sm text-slate-800 dark:text-slate-100
                            focus:ring-2 focus:ring-primary-100
                            ${
                              errors.company
                                ? "border-red-300 dark:border-red-500"
                                : "border-slate-200 dark:border-dark-700 focus:border-primary-400 dark:focus:border-primary-500"
                            }`}
              >
                <option value="">Select company...</option>
                {COMPANY_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              {errors.company && (
                <p className="text-xs text-red-500 mt-1.5">{errors.company}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Industry
              </label>
              <select
                value={form.industry}
                onChange={(e) => updateField("industry", e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-dark-800 
                           border-2 border-slate-200 dark:border-dark-700 outline-none text-sm
                           text-slate-800 dark:text-slate-100
                           focus:border-primary-400 focus:ring-2 focus:ring-primary-100
                           dark:focus:border-primary-500 dark:focus:ring-primary-500/20"
              >
                <option value="">Select industry...</option>
                {INDUSTRY_OPTIONS.map((i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <InputField
            label="Job Title"
            icon={FiBriefcase}
            placeholder="e.g. HR Manager"
            value={form.title}
            onChange={(e) => updateField("title", e.target.value)}
          />

          <InputField
            label="Company Location"
            icon={FiMapPin}
            placeholder="e.g. Karachi, PK"
            value={form.companyLocation}
            onChange={(e) => updateField("companyLocation", e.target.value)}
          />

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Google Maps URL (optional)
            </label>
            <div className="relative">
              <FiMap className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="url"
                value={form.mapUrl}
                onChange={(e) => updateField("mapUrl", e.target.value)}
                placeholder="https://maps.google.com/..."
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-dark-800 
                           border-2 border-slate-200 dark:border-dark-700 outline-none text-sm
                           text-slate-800 dark:text-slate-100
                           focus:border-primary-400 focus:ring-2 focus:ring-primary-100
                           dark:focus:border-primary-500 dark:focus:ring-primary-500/20"
              />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
              Paste a Google Maps link to help candidates find your office
            </p>
          </div>

          <SectionTitle icon={FiDollarSign} title="Salary Preference" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              label="Salary Amount"
              icon={FiDollarSign}
              placeholder="e.g. 5000"
              value={form.salaryAmount}
              onChange={(e) => updateField("salaryAmount", e.target.value)}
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

          <SectionTitle icon={FiGlobe} title="About Company" />

          <div>
            <textarea
              rows={4}
              value={form.aboutCompany}
              onChange={(e) => updateField("aboutCompany", e.target.value)}
              placeholder="Describe your company — mission, culture, what you do..."
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-dark-800 
                         border-2 border-slate-200 dark:border-dark-700 outline-none text-sm
                         text-slate-800 dark:text-slate-100 resize-none
                         focus:border-primary-400 focus:ring-2 focus:ring-primary-100
                         dark:focus:border-primary-500 dark:focus:ring-primary-500/20"
            />
          </div>

          <SectionTitle icon={FiCheckCircle} title="Account Status" />

          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Status
            </label>
            <select
              value={form.status}
              onChange={(e) => updateField("status", e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-dark-800 
                         border-2 border-slate-200 dark:border-dark-700 
                         outline-none text-sm text-slate-800 dark:text-slate-100
                         focus:border-primary-400 focus:ring-2 focus:ring-primary-100
                         dark:focus:border-primary-500 dark:focus:ring-primary-500/20"
            >
              <option value="Verified">Verified</option>
              <option value="Pending">Pending</option>
              <option value="Suspended">Suspended</option>
            </select>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate("/recruiters")}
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

const SectionTitle = ({ icon: Icon, title }) => (
  <div className="flex items-center gap-2 pt-4 border-t border-slate-100 dark:border-dark-700 first:border-t-0 first:pt-0">
    <Icon className="text-primary-600 dark:text-primary-400 text-lg" />
    <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
      {title}
    </h3>
  </div>
);

export default EditRecruiter;