import { useEffect, useState } from "react";
import { FiArrowRight, FiMapPin, FiClock } from "react-icons/fi";
import { motion } from "framer-motion";
import Badge from "../common/Badge";
import { apiRequest } from "../../utils/api";
import { useAuth } from "../../context/AuthContext";

const RecentJobs = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    apiRequest("/api/jobs")
      .then(({ jobs: records }) => {
        if (active) {
          const visibleJobs =
            user?.role === "admin"
              ? records
              : records.filter(
                  (job) => String(job.postedBy?._id) === String(user?._id)
                );
          setJobs(
            visibleJobs.slice(0, 4).map((job) => ({
              ...job,
              id: job._id,
              posted: new Date(job.createdAt).toLocaleDateString(),
            }))
          );
        }
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      });
    return () => {
      active = false;
    };
  }, [user?._id, user?.role]);

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Recent Jobs</h2>
          <p className="text-sm text-slate-500">Latest job postings</p>
        </div>
        <span className="flex items-center gap-1 text-sm font-semibold text-primary-600">
          {error || "Latest"}
          <FiArrowRight />
        </span>
      </div>

      <div className="space-y-3">
        {jobs.map((job, index) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center justify-between p-4 rounded-xl bg-slate-50 hover:bg-primary-50/50 border border-transparent hover:border-primary-200 transition-all duration-300"
          >
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h3 className="font-semibold text-slate-800">{job.title}</h3>
                <Badge color={job.status === "Active" ? "success" : "warning"}>
                  {job.status}
                </Badge>
              </div>
              <p className="text-sm text-slate-500">{job.company}</p>
              <div className="flex items-center gap-4 mt-2 text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <FiMapPin /> {job.location}
                </span>
                <span className="flex items-center gap-1">
                  <FiClock /> {job.posted}
                </span>
              </div>
            </div>
            <div className="text-right ml-4">
              <span className="text-sm font-bold text-primary-600">
                {job.type}
              </span>
              <p className="text-xs text-slate-400 mt-1">{job.salary || "Negotiable"}</p>
            </div>
          </motion.div>
        ))}
        {!error && jobs.length === 0 && (
          <p className="text-sm text-slate-500">No jobs have been posted yet.</p>
        )}
      </div>
    </div>
  );
};

export default RecentJobs;
