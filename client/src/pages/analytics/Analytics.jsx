import { motion } from "framer-motion";
import { FiBarChart2, FiTrendingUp, FiUsers, FiBriefcase } from "react-icons/fi";
import StatCard from "../../components/dashboard/StatCard";

const Analytics = () => {
  const stats = [
    {
      title: "Total Applications",
      value: "4,521",
      change: 15.3,
      icon: FiUsers,
      color: "primary",
    },
    {
      title: "Interviews Scheduled",
      value: "342",
      change: 8.7,
      icon: FiBriefcase,
      color: "emerald",
    },
    {
      title: "Offer Acceptance",
      value: "78%",
      change: 3.2,
      icon: FiTrendingUp,
      color: "purple",
    },
    {
      title: "Avg Time to Hire",
      value: "12 days",
      change: -5.4,
      icon: FiBarChart2,
      color: "amber",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Analytics</h1>
        <p className="text-slate-500 mt-1">
          Deep insights into your hiring performance
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={stat.title} {...stat} delay={index * 0.1} />
        ))}
      </div>

      <div className="glass-card p-6">
        <h2 className="text-lg font-bold text-slate-800 mb-4">
          Hiring Funnel
        </h2>
        <div className="space-y-4">
          {[
            { stage: "Applications Received", count: 4521, pct: 100, color: "from-primary-500 to-primary-600" },
            { stage: "Screened by AI", count: 2314, pct: 51, color: "from-primary-400 to-primary-500" },
            { stage: "Shortlisted", count: 892, pct: 20, color: "from-amber-500 to-amber-600" },
            { stage: "Interviewed", count: 342, pct: 8, color: "from-emerald-500 to-emerald-600" },
            { stage: "Hired", count: 78, pct: 2, color: "from-purple-500 to-purple-600" },
          ].map((step, i) => (
            <motion.div
              key={step.stage}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-semibold text-slate-700">
                  {step.stage}
                </span>
                <span className="text-sm text-slate-500">
                  {step.count} <span className="font-bold text-slate-800">({step.pct}%)</span>
                </span>
              </div>
              <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${step.pct}%` }}
                  transition={{ duration: 1, delay: i * 0.15 }}
                  className={`h-full bg-gradient-to-r ${step.color} rounded-full`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Analytics;