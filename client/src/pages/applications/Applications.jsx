import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FiSend, FiClock, FiCheckCircle, FiXCircle } from "react-icons/fi";
import Badge from "../../components/common/Badge";
import { apiRequest } from "../../utils/api";

const statusColor = {
  Interview: "success",
  "Under Review": "warning",
  Rejected: "danger",
  Hired: "success",
};

const statusIcon = {
  Interview: FiCheckCircle,
  "Under Review": FiClock,
  Rejected: FiXCircle,
  Hired: FiCheckCircle,
};

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const loadApplications = () =>
      apiRequest("/api/applications/my")
      .then(({ applications: results }) => {
        if (active) {
          setApplications(results);
          setError("");
        }
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    loadApplications();
    const intervalId = window.setInterval(loadApplications, 30000);
    window.addEventListener("focus", loadApplications);
    return () => {
      active = false;
      window.clearInterval(intervalId);
      window.removeEventListener("focus", loadApplications);
    };
  }, []);

  const interviews = useMemo(
    () => applications.filter((app) => app.status === "Interview").length,
    [applications]
  );
  const pending = useMemo(
    () => applications.filter((app) => app.status === "Under Review").length,
    [applications]
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
          My Applications
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Track all your job applications
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6">
          <p className="text-3xl font-bold text-slate-800 dark:text-slate-100">{applications.length}</p>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Total Applications
          </p>
        </div>
        <div className="glass-card p-6">
          <p className="text-3xl font-bold text-emerald-600">{interviews}</p>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Interviews
          </p>
        </div>
        <div className="glass-card p-6">
          <p className="text-3xl font-bold text-amber-600">{pending}</p>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Pending Review
          </p>
        </div>
      </div>

      {error && <div className="glass-card p-4 text-sm text-red-600">{error}</div>}
      {loading ? (
        <div className="glass-card p-12 text-center">Loading applications...</div>
      ) : applications.length === 0 ? (
        <div className="glass-card p-12 text-center text-slate-500">
          You have not applied to any jobs yet.
        </div>
      ) : (
      <div className="space-y-3">
        {applications.map((app, i) => {
          const Icon = statusIcon[app.status];
          return (
            <motion.div
              key={app._id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="glass-card p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:shadow-xl transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 text-white flex items-center justify-center flex-shrink-0">
                <FiSend className="text-lg" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-slate-800 dark:text-slate-100">
                  {app.job?.title || "Job removed"}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {app.job?.company}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Applied {new Date(app.createdAt).toLocaleDateString()}
                </p>
                {app.status === "Interview" && app.interviewAt && (
                  <div className="mt-3 rounded-xl border border-primary-100 dark:border-primary-500/20 bg-primary-50 dark:bg-primary-500/10 p-3">
                    <p className="flex items-center gap-2 text-sm font-semibold text-primary-700 dark:text-primary-300">
                      <FiClock />
                      Interview scheduled:{" "}
                      {new Date(app.interviewAt).toLocaleString()}
                    </p>
                    <p className="text-xs text-primary-700/80 dark:text-primary-300/80 mt-1">
                      Time is shown in your local timezone.
                    </p>
                    {app.interviewDetails && (
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 whitespace-pre-wrap break-words">
                        {app.interviewDetails}
                      </p>
                    )}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-lg font-bold text-primary-600">{app.match || 0}%</p>
                  <p className="text-[10px] text-slate-400">match</p>
                </div>
                <Badge color={statusColor[app.status]}>
                  <Icon className="mr-1 text-xs" />
                  {app.status}
                </Badge>
              </div>
            </motion.div>
          );
        })}
      </div>
      )}
    </div>
  );
};

export default Applications;