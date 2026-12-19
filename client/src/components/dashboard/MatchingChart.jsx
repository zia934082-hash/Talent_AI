import { motion } from "framer-motion";

const data = [
  { month: "Jan", value: 65 },
  { month: "Feb", value: 78 },
  { month: "Mar", value: 85 },
  { month: "Apr", value: 72 },
  { month: "May", value: 90 },
  { month: "Jun", value: 95 },
];

const MatchingChart = () => {
  const max = 100;
  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-slate-800">AI Matching Rate</h2>
          <p className="text-sm text-slate-500">Successful matches per month</p>
        </div>
        <span className="text-2xl font-bold text-primary-600">+24%</span>
      </div>

      <div className="flex items-end justify-between gap-3 h-48">
        {data.map((item, index) => (
          <motion.div
            key={item.month}
            initial={{ height: 0 }}
            animate={{ height: `${(item.value / max) * 100}%` }}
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