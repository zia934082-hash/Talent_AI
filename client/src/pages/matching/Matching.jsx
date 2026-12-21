import { motion } from "framer-motion";
import { FiTarget, FiZap, FiTrendingUp } from "react-icons/fi";

const matchingData = [
  { label: "Perfect Matches (90%+)", value: 42, color: "from-emerald-500 to-emerald-600" },
  { label: "Strong Matches (75-89%)", value: 87, color: "from-primary-500 to-primary-600" },
  { label: "Good Matches (60-74%)", value: 156, color: "from-amber-500 to-amber-600" },
  { label: "Fair Matches (<60%)", value: 234, color: "from-slate-400 to-slate-500" },
];

const Matching = () => {
  const total = matchingData.reduce((s, d) => s + d.value, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">AI Matching</h1>
        <p className="text-slate-500 mt-1">
          Smart job-candidate matching powered by our AI engine
        </p>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 bg-gradient-to-br from-primary-500 to-primary-700 text-white"
        >
          <FiZap className="text-3xl mb-3 opacity-90" />
          <p className="text-4xl font-bold">{total}</p>
          <p className="text-primary-100 text-sm mt-1">Total Matches</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6"
        >
          <FiTarget className="text-primary-600 text-3xl mb-3" />
          <p className="text-4xl font-bold text-slate-800">94%</p>
          <p className="text-slate-500 text-sm mt-1">Avg Match Accuracy</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6"
        >
          <FiTrendingUp className="text-emerald-600 text-3xl mb-3" />
          <p className="text-4xl font-bold text-slate-800">+24%</p>
          <p className="text-slate-500 text-sm mt-1">vs Last Month</p>
        </motion.div>
      </div>

      {/* Breakdown */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-bold text-slate-800 mb-6">
          Match Quality Breakdown
        </h2>
        <div className="space-y-5">
          {matchingData.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-slate-700">
                  {item.label}
                </span>
                <span className="text-sm font-bold text-slate-800">
                  {item.value}
                </span>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(item.value / total) * 100}%` }}
                  transition={{ duration: 1, delay: index * 0.15 }}
                  className={`h-full bg-gradient-to-r ${item.color} rounded-full`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Matching;