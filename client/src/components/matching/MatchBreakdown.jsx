import { motion } from "framer-motion";
import {
  FiTag,
  FiAward,
  FiBookOpen,
  FiMapPin,
  FiDollarSign,
} from "react-icons/fi";
import { getMatchQuality } from "../../utils/matchingAlgorithm";

const iconMap = {
  skills: FiTag,
  experience: FiAward,
  education: FiBookOpen,
  location: FiMapPin,
  salary: FiDollarSign,
};

const labelMap = {
  skills: "Skills Match",
  experience: "Experience Fit",
  education: "Education Match",
  location: "Location Fit",
  salary: "Salary Fit",
};

const MatchBreakdown = ({ match }) => {
  const { total, breakdown, weights } = match;
  const quality = getMatchQuality(total);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-500/10 dark:to-purple-500/10">
        <div>
          <p className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
            Overall Match
          </p>
          <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">
            {total}%
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            {quality.label} Match
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Based on 5 factors
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {Object.entries(breakdown).map(([key, score], i) => {
          const Icon = iconMap[key];
          const weight = Math.round(weights[key] * 100);

          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <Icon className="text-sm text-slate-400" />
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    {labelMap[key]}
                  </span>
                  <span className="text-xs text-slate-400 dark:text-slate-500">
                    ({weight}%)
                  </span>
                </div>
                <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  {score}%
                </span>
              </div>
              <div className="h-2 bg-slate-100 dark:bg-dark-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${score}%` }}
                  transition={{ duration: 0.9, delay: i * 0.1 }}
                  className={`h-full rounded-full ${
                    score >= 80
                      ? "bg-gradient-to-r from-emerald-500 to-emerald-600"
                      : score >= 60
                      ? "bg-gradient-to-r from-primary-500 to-primary-600"
                      : score >= 40
                      ? "bg-gradient-to-r from-amber-500 to-amber-600"
                      : "bg-gradient-to-r from-red-500 to-red-600"
                  }`}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default MatchBreakdown;