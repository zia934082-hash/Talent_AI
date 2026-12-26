import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiEdit3,
  FiBriefcase,
  FiMapPin,
  FiClock,
  FiDollarSign,
  FiUser,
  FiFileText,
} from "react-icons/fi";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import { useAuth } from "../../context/AuthContext";
import { useNotifications } from "../../context/NotificationContext";
import { apiRequest } from "../../utils/api";
import { calculateMatchScore } from "../../utils/matchingAlgorithm";
import { ROLES } from "../../utils/roleConfig";

const statusColor = { Active: "success", Closing: "warning", Closed: "danger" };
const typeColor = {
  "Full-time": "primary",
  "Part-time": "amber",
  Contract: "purple",
  Internship: "info",
};

const ViewJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { refresh: refreshNotifications } = useNotifications();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [applying, setApplying] = useState(false);
  const [applicationMessage, setApplicationMessage] = useState("");
  const [appliedStatus, setAppliedStatus] = useState({
    jobId: null,
    applied: false,
  });
  const hasApplied =
    Boolean(job?._id) &&
    appliedStatus.jobId === job._id &&
    appliedStatus.applied;

  useEffect(() => {
    let active = true;
    apiRequest(`/api/jobs/${id}`)
      .then(({ job: result }) => {
        if (active) {
          setJob({
            ...result,
            id: result._id,
            postedBy: result.postedBy?.name || "Recruiter",
            postedAt: new Date(result.createdAt).toLocaleDateString(),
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

  useEffect(() => {
    if (user?.role !== ROLES.CANDIDATE || !job?._id) return;
    let active = true;
    apiRequest("/api/applications/my")
      .then(({ applications }) => {
        if (active) {
          setAppliedStatus({
            jobId: job._id,
            applied: applications.some(
              (application) => application.job?._id === job._id
            ),
          });
        }
      })
      .catch((requestError) => {
        if (active) setApplicationMessage(requestError.message);
      });
    return () => {
      active = false;
    };
  }, [job?._id, user?.role]);

  const applyToJob = async () => {
    if (!job || hasApplied) return;
    setApplying(true);
    setApplicationMessage("");
    try {
      const match = calculateMatchScore(user, job).total;
      await apiRequest("/api/applications", {
        method: "POST",
        body: JSON.stringify({ jobId: job._id, match }),
      });
      setAppliedStatus({ jobId: job._id, applied: true });
      setApplicationMessage("Application sent to the recruiter for review.");
      refreshNotifications();
    } catch (requestError) {
      setApplicationMessage(requestError.message);
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return <div className="glass-card p-12 text-center">Loading job...</div>;
  }

  if (!job) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center">
        <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-dark-800 flex items-center justify-center mx-auto mb-4">
          <FiBriefcase className="text-slate-400 text-2xl" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">
          Job not found
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-6">
          {error || "This job may have been deleted or the ID is invalid."}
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
      className="max-w-4xl mx-auto space-y-6"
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

      {/* Header card */}
      <div className="glass-card p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center flex-shrink-0">
              <FiBriefcase className="text-white text-2xl" />
            </div>
            <div className="min-w-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100">
                {job.title}
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-lg mt-1">
                {job.company}
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-3">
                <Badge color={statusColor[job.status]}>{job.status}</Badge>
                <Badge color={typeColor[job.type]}>{job.type}</Badge>
              </div>
            </div>
          </div>
          {user?.role === ROLES.CANDIDATE ? (
            <Button onClick={applyToJob} disabled={applying || hasApplied}>
              {applying
                ? "Applying..."
                : hasApplied
                  ? "Already applied"
                  : "Apply for this job"}
            </Button>
          ) : (
            <Link to={`/jobs/${job.id}/edit`}>
              <Button variant="secondary" icon={<FiEdit3 />}>
                Edit Job
              </Button>
            </Link>
          )}
        </div>
        {applicationMessage && (
          <p
            className={`mb-4 text-sm ${
              hasApplied
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-red-600 dark:text-red-400"
            }`}
          >
            {applicationMessage}
          </p>
        )}

        {/* Meta grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-6 border-t border-slate-100 dark:border-dark-700">
          <MetaCard icon={FiMapPin} label="Location" value={job.location} />
          <MetaCard icon={FiDollarSign} label="Salary" value={job.salary || "Negotiable"} />
          <MetaCard icon={FiClock} label="Posted" value={job.postedAt} />
          <MetaCard icon={FiUser} label="Posted By" value={job.postedBy} />
        </div>
      </div>

      {/* Description */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <FiFileText className="text-primary-600 text-xl" />
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
            Job Description
          </h2>
        </div>
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
          {job.description || "No description provided."}
        </p>
      </div>

      {/* Skills */}
      {job.skills.length > 0 && (
        <div className="glass-card p-6">
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">
            Required Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {job.skills.map((s) => (
              <span
                key={s}
                className="px-3 py-1.5 rounded-lg text-sm font-semibold 
                           bg-primary-50 dark:bg-primary-500/10 
                           text-primary-600 dark:text-primary-300"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Match score */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
            AI Match Score
          </h2>
          <span className="text-3xl font-bold text-primary-600 dark:text-primary-400">
            {job.match}%
          </span>
        </div>
        <div className="h-3 bg-slate-100 dark:bg-dark-700 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${job.match}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"
          />
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-3">
          Match score based on candidate skills, experience, and preferences
        </p>
      </div>
    </motion.div>
  );
};

const MetaCard = ({ icon: Icon, label, value }) => (
  <div className="p-3 rounded-xl bg-slate-50 dark:bg-dark-800">
    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">
      <Icon className="text-sm" /> {label}
    </div>
    <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
      {value}
    </p>
  </div>
);

export default ViewJob;