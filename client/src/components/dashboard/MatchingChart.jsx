import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { apiRequest } from "../../utils/api";

const MatchingChart = () => {
  const [applications, setApplications] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    apiRequest("/api/applications")
      .then(({ applications: results }) => {
        if (active) setApplications(results);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      });
    return () => {
      active = false;
    };
  }, []);

  const data = useMemo(() => {
    const now = new Date();
    return Array.from({ length: 6 }, (_, index) => {
      const date = new Date(now.getFullYear(), now.getMonth() - 5 + index, 1);
      const monthApplications = applications.filter((application) => {
        const createdAt = new Date(application.createdAt);
        return createdAt.getFullYear() === date.getFullYear() &&
          createdAt.getMonth() === date.getMonth();
      });
      return {
        month: date.toLocaleString("en", { month: "short" }),
        value: monthApplications.length
          ? Math.round(
              monthApplications.reduce((sum, app) => sum + (app.match || 0), 0) /
                monthApplications.length
            )
          : 0,
      };
    });
  }, [applications]);

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Average Match Score</h2>
          <p className="text-sm text-slate-500">
            {error || "Calculated from saved applications"}
          </p>
        </div>
        <span className="text-2xl font-bold text-primary-600">
          {applications.length} applications
        </span>
      </div>

      <div className="flex items-end justify-between gap-3 h-48">
        {data.map((item, index) => (
          <motion.div
            key={item.month}
            initial={{ height: 0 }}
            animate={{ height: `${item.value}%` }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
            className="flex-1 flex flex-col items-center justify-end gap-2 group"
          >
            <span className="text-xs font-bold text-primary-600 opacity-0 group-hover:opacity-100 transition-opacity">
              {item.value}%
            </span>
            <div className="w-full bg-gradient-to-t from-primary-500 to-primary-400 rounded-t-lg hover:from-primary-600 hover:to-primary-500 transition-all duration-300 shadow-md" />
            <span className="text-xs font-medium text-slate-500">{item.month}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default MatchingChart;