import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiEdit3,
  FiBriefcase,
  FiMail,
  FiMapPin,
  FiCalendar,
  FiStar,
  FiUser,
  FiSend,
  FiAward,
  FiPhone,
  FiGlobe,
  FiDollarSign,
} from "react-icons/fi";
import Avatar from "../../components/common/Avatar";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import { apiRequest } from "../../utils/api";

const statusColor = {
  Verified: "success",
  Pending: "warning",
  Suspended: "danger",
};

const ViewRecruiter = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recruiter, setRecruiter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    apiRequest(`/api/users/${id}`)
      .then(({ user }) => {
        if (active) {
          setRecruiter({
            ...user,
            id: user._id,
            joined: new Date(user.createdAt).toLocaleDateString(),
          });
        }
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return <div className="glass-card p-12 text-center">Loading recruiter...</div>;
  }

  // Not found
  if (!recruiter) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center">
        <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-dark-800 flex items-center justify-center mx-auto mb-4">
          <FiUser className="text-slate-400 text-2xl" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">
          Recruiter not found
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-6">
          {error || "This recruiter may have been deleted or the ID is invalid."}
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
      {/* Back */}
      <button
        onClick={() => navigate("/recruiters")}
        className="flex items-center gap-2 text-sm font-medium text-slate-500 
                   dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 
                   transition-colors group"
      >
        <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
        Back to Recruiters
      </button>

      {/* Profile card */}
      <div className="glass-card overflow-hidden">
        <div className="h-32 bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-600 relative">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        </div>

        <div className="p-6 -mt-16 relative">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 mb-6">
            <div className="ring-4 ring-white dark:ring-dark-800 rounded-full">
              <Avatar name={recruiter.name} size="xl" />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                {recruiter.name}
              </h1>
              <p className="text-slate-500 dark:text-slate-400">
                {recruiter.title || "Recruiter"} · {recruiter.company}
              </p>
            </div>
            <div className="flex gap-2">
              <Link to={`/recruiters/${recruiter.id}/edit`}>
                <Button variant="secondary" icon={<FiEdit3 />}>
                  Edit
                </Button>
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Badge color={statusColor[recruiter.status]}>
              {recruiter.status}
            </Badge>
          </div>
        </div>
      </div>

      {/* Metrics row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard
          icon={FiBriefcase}
          value={recruiter.jobsPosted}
          label="Jobs Posted"
          color="emerald"
        />
        <MetricCard
          icon={FiAward}
          value={recruiter.hires}
          label="Total Hires"
          color="primary"
        />
        <MetricCard
          icon={FiStar}
          value={recruiter.rating > 0 ? recruiter.rating : "—"}
          label="Rating"
          color="amber"
        />
      </div>

      {/* Info grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personal Info */}
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center gap-2 mb-6">
            <FiUser className="text-emerald-600 text-xl" />
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
              Recruiter Information
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <InfoRow icon={FiUser} label="Full Name" value={recruiter.name} />
            <InfoRow icon={FiMail} label="Email" value={recruiter.email} isEmail />
            <InfoRow icon={FiPhone} label="Phone" value={recruiter.phone} isPhone />
            <InfoRow icon={FiBriefcase} label="Company" value={recruiter.company} />
            <InfoRow icon={FiBriefcase} label="Job Title" value={recruiter.title} />
            <InfoRow icon={FiAward} label="Industry" value={recruiter.industry} />
            <InfoRow icon={FiMapPin} label="Recruiter Location" value={recruiter.location} />
            <InfoRow icon={FiMapPin} label="Company Location" value={recruiter.companyLocation} />
            <InfoRow
              icon={FiDollarSign}
              label="Salary Range"
              value={
                recruiter.salaryAmount
                  ? `${recruiter.salaryAmount} (${recruiter.salaryPeriod || "monthly"})`
                  : ""
              }
            />
            <InfoRow icon={FiCalendar} label="Joined" value={recruiter.joined} />
          </div>
          {recruiter.mapUrl && (
            <div className="mt-4">
              <InfoRow
                icon={FiGlobe}
                label="Company Map"
                value={recruiter.mapUrl}
                isExternalLink
              />
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="glass-card p-6">
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">
            Quick Actions
          </h2>
          <div className="space-y-2">
            <Link to={`/recruiters/${recruiter.id}/edit`} className="block">
              <Button variant="secondary" icon={<FiEdit3 />} className="w-full">
                Edit Profile
              </Button>
            </Link>
            <Button
              variant="secondary"
              icon={<FiSend />}
              className="w-full"
              onClick={() => navigate("/messages")}
            >
              Send Message
            </Button>
          </div>

          {recruiter.status === "Pending" && (
            <div className="mt-4 p-3 rounded-xl bg-amber-50 dark:bg-amber-500/10 
                            border border-amber-200 dark:border-amber-500/30 
                            text-xs text-amber-700 dark:text-amber-400">
              ⏳ This recruiter is awaiting your verification
            </div>
          )}
        </div>
      </div>

      {recruiter.aboutCompany && (
        <div className="glass-card p-6">
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-3">
            About the Company
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
            {recruiter.aboutCompany}
          </p>
        </div>
      )}
    </motion.div>
  );
};

// ─── Metric card ───
const MetricCard = ({ icon: Icon, value, label, color }) => {
  const colorMap = {
    primary: "from-primary-500 to-primary-600",
    emerald: "from-emerald-500 to-emerald-600",
    amber: "from-amber-500 to-amber-600",
  };
  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-3">
        <div
          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorMap[color]} 
                      flex items-center justify-center flex-shrink-0`}
        >
          <Icon className="text-white text-xl" />
        </div>
        <div>
          <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">
            {value}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
        </div>
      </div>
    </div>
  );
};

// ─── Info row ───
const InfoRow = ({
  icon: Icon,
  label,
  value,
  isEmail = false,
  isPhone = false,
  isExternalLink = false,
}) => (
  <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-dark-800">
    <Icon className="text-slate-400 text-lg mt-0.5 flex-shrink-0" />
    <div className="flex-1 min-w-0">
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
        {label}
      </p>
      {value && isExternalLink ? (
        <a
          href={getSafeExternalUrl(value)}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline mt-0.5 break-all"
        >
          {value}
        </a>
      ) : value && (isEmail || isPhone) ? (
        <a
          href={isEmail ? `mailto:${value}` : `tel:${value}`}
          className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline mt-0.5 break-words"
        >
          {value}
        </a>
      ) : (
        <p className="text-sm font-medium text-slate-800 dark:text-slate-100 mt-0.5 break-words">
          {value || "—"}
        </p>
      )}
    </div>
  </div>
);

const getSafeExternalUrl = (value) => {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : undefined;
  } catch {
    return undefined;
  }
};

export default ViewRecruiter;