import { FiArrowRight, FiMapPin, FiClock } from "react-icons/fi";
import { motion } from "framer-motion";
import Badge from "../common/Badge";

const jobs = [
  {
    id: 1,
    title: "Senior React Developer",
    company: "TechCorp Inc.",
    location: "Remote",
    type: "Full-time",
    match: 95,
    posted: "2h ago",
    status: "Active",
  },
  {
    id: 2,
    title: "ML Engineer",
    company: "DataFlow AI",
    location: "Karachi, PK",
    type: "Full-time",
    match: 88,
    posted: "1d ago",
    status: "Active",
  },
  {
    id: 3,
    title: "UI/UX Designer",
    company: "Creative Studio",
    location: "Lahore, PK",
    type: "Contract",
    match: 92,
    posted: "3d ago",
    status: "Active",
  },
  {
    id: 4,
    title: "DevOps Engineer",
    company: "CloudNine",
    location: "Remote",
    type: "Full-time",
    match: 78,
    posted: "5d ago",
    status: "Closing",
  },
];

const RecentJobs = () => {
  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Recent Jobs</h2>
          <p className="text-sm text-slate-500">Latest job postings</p>
        </div>
        <button className="flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors group">
          View All
          <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="space-y-3">
        {jobs.map((job, index) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center justify-between p-4 rounded-xl 
                       bg-slate-50 hover:bg-primary-50/50 border border-transparent
                       hover:border-primary-200 transition-all duration-300 cursor-pointer group"
          >
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h3 className="font-semibold text-slate-800 group-hover:text-primary-600 transition-colors">
                  {job.title}
                </h3>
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
              <div className="flex items-center gap-2">
                <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"
                    style={{ width: `${job.match}%` }}
                  />
                </div>
                <span className="text-sm font-bold text-primary-600">{job.match}%</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">AI Match</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default RecentJobs;