import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FiBarChart2, FiTrendingUp, FiUsers, FiBriefcase } from "react-icons/fi";
import StatCard from "../../components/dashboard/StatCard";
import { apiRequest } from "../../utils/api";

const Analytics = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    apiRequest("/api/applications")
      .then(({ applications: results }) => {
        if (active) setApplications(results);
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
  }, []);

  const { stats, funnel } = useMemo(() => {
    const total = applications.length;
    const interviews = applications.filter((app) => app.status === "Interview").length;
    const hired = applications.filter((app) => app.status === "Hired").length;
    const hiredApps = applications.filter((app) => app.status === "Hired");
    const averageDays = hiredApps.length
      ? Math.round(
          hiredApps.reduce(
            (sum, app) =>
              sum +
              (new Date(app.updatedAt) - new Date(app.createdAt)) /
                (1000 * 60 * 60 * 24),
            0
          ) / hiredApps.length
        )
      : 0;
    const stages = [
      { stage: "Applications Received", count: total, color: "from-primary-500 to-primary-600" },
      { stage: "Under Review", count: applications.filter((app) => app.status === "Under Review").length, color: "from-primary-400 to-primary-500" },
      { stage: "Interviewed", count: interviews, color: "from-emerald-500 to-emerald-600" },
      { stage: "Rejected", count: applications.filter((app) => app.status === "Rejected").length, color: "from-amber-500 to-amber-600" },
      { stage: "Hired", count: hired, color: "from-purple-500 to-purple-600" },
    ];
    return {
      stats: [
        { title: "Total Applications", value: total.toLocaleString(), change: 0, icon: FiUsers, color: "primary" },
        { title: "Interviews Scheduled", value: interviews.toLocaleString(), change: 0, icon: FiBriefcase, color: "emerald" },
        { title: "Hire Rate", value: `${total ? Math.round((hired / total) * 100) : 0}%`, change: 0, icon: FiTrendingUp, color: "purple" },
        { title: "Avg Time to Hire", value: `${averageDays} days`, change: 0, icon: FiBarChart2, color: "amber" },
      ],
      funnel: stages.map((stage) => ({
        ...stage,
        pct: total ? Math.round((stage.count / total) * 100) : 0,
      })),
    };
  }, [applications]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
          Analytics
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Deep insights into your hiring performance
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={stat.title} {...stat} delay={index * 0.1} />
        ))}
      </div>

      {error && <div className="glass-card p-4 text-sm text-red-600">{error}</div>}
      {loading && <div className="glass-card p-4 text-sm text-slate-500">Loading analytics...</div>}

      <div className="glass-card p-6">
        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">
          Hiring Funnel
        </h2>
        <div className="space-y-4">
          {funnel.map((step, i) => (
            <motion.div
              key={step.stage}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  {step.stage}
                </span>
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  {step.count}{" "}
                  <span className="font-bold text-slate-800 dark:text-slate-100">
                    ({step.pct}%)
                  </span>
                </span>
              </div>
              <div className="h-2.5 bg-slate-100 dark:bg-dark-700 rounded-full overflow-hidden">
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