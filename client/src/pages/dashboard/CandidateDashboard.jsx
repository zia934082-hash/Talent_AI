import { motion } from "framer-motion";
import { FiBriefcase, FiMapPin, FiClock, FiArrowRight } from "react-icons/fi";
import WelcomeBanner from "../../components/dashboard/WelcomeBanner";
import StatCard from "../../components/dashboard/StatCard";
import Badge from "../../components/common/Badge";
import {
  CANDIDATE_STATS,
  RECOMMENDED_JOBS,
  RECENT_APPLICATIONS,
} from "../../data/dashboardData";

const statusColor = {
  Interview: "success",
  "Under Review": "warning",
  Rejected: "danger",
};

const CandidateDashboard = () => (
  <div className="space-y-6">
    <WelcomeBanner subtitle="Here are the latest AI-matched jobs picked for you." />

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {CANDIDATE_STATS.map((stat, i) => (
        <StatCard key={stat.title} {...stat} delay={i * 0.1} />
      ))}
    </div>

    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <div className="xl:col-span-2 glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-slate-800">🎯 AI-Recommended Jobs</h2>
            <p className="text-sm text-slate-500">Matched to your skills & preferences</p>
          </div>
          <button className="flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700 group">
            View All
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <div className="space-y-3">
          {RECOMMENDED_JOBS.map((job, i) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 hover:bg-primary-50/50 border border-transparent hover:border-primary-200 transition-all duration-300 cursor-pointer group"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center flex-shrink-0">
                <FiBriefcase className="text-white text-lg" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-slate-800 group-hover:text-primary-600 transition-colors truncate">
                  {job.title}
                </h3>
                <p className="text-sm text-slate-500 truncate">
                  {job.company} · {job.salary}
                </p>
                <div className="flex items-center gap-3 mt-1 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <FiMapPin /> {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <FiClock /> {job.posted}
                  </span>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="text-xl font-bold text-primary-600">{job.match}%</div>
                <p className="text-[10px] text-slate-400">Match</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="glass-card p-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-slate-800">📋 My Applications</h2>
          <p className="text-sm text-slate-500">Recent activity</p>
        </div>
        <div className="space-y-3">
          {RECENT_APPLICATIONS.map((app, i) => (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <div className="flex items-start justify-between mb-1.5">
                <h3 className="font-semibold text-slate-800 text-sm truncate flex-1">
                  {app.job}
                </h3>
                <Badge color={statusColor[app.status]}>{app.status}</Badge>
              </div>
              <p className="text-xs text-slate-500">{app.company}</p>
              <p className="text-xs text-slate-400 mt-1">{app.stage}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default CandidateDashboard;