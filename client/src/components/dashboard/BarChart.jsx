import { motion } from "framer-motion";

const BarChart = ({ data, height = 200, color = "from-primary-500 to-primary-600" }) => {
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="flex items-end justify-between gap-3" style={{ height }}>
      {data.map((item, index) => (
        <div
          key={item.label}
          className="flex-1 flex flex-col items-center justify-end gap-2 group"
        >
          <span className="text-xs font-bold text-slate-600 dark:text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity">
            {item.value}
          </span>
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: `${(item.value / max) * 100}%` }}
            transition={{
              duration: 0.8,
              delay: index * 0.08,
              ease: "easeOut",
            }}
            className={`w-full bg-gradient-to-t ${color} rounded-t-lg shadow-md hover:opacity-80 transition-opacity`}
            style={{ minHeight: 4 }}
          />
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default BarChart;