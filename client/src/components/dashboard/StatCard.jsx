import { motion } from "framer-motion";
import { FiTrendingUp, FiTrendingDown } from "react-icons/fi";

const colorMap = {
  primary: "from-primary-500 to-primary-600",
  emerald: "from-emerald-500 to-emerald-600",
  amber: "from-amber-500 to-amber-600",
  purple: "from-purple-500 to-purple-600",
};

const StatCard = ({ title, value, change, icon: Icon, color = "primary", delay = 0 }) => {
  const isPositive = change >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="stat-card"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500 font-medium">{title}</p>
          <h3 className="text-3xl font-bold text-slate-800 mt-1">{value}</h3>
        </div>
        <div
          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colorMap[color]} 
                      flex items-center justify-center shadow-glow`}
        >
          <Icon className="text-white text-xl" />
        </div>
      </div>

      <div className="flex items-center gap-2 mt-4">
        <span
          className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg
                      ${
                        isPositive
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-red-50 text-red-600"
                      }`}
        >
          {isPositive ? (
            <FiTrendingUp className="text-xs" />
          ) : (
            <FiTrendingDown className="text-xs" />
          )}
          {Math.abs(change)}%
        </span>
        <span className="text-xs text-slate-400">vs last month</span>
      </div>
    </motion.div>
  );
};

export default StatCard;