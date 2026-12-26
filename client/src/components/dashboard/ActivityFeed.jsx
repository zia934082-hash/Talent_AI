import { motion } from "framer-motion";

const ActivityFeed = ({ items }) => {
  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.08 }}
            className="flex items-start gap-3"
          >
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0
                          ${item.bgColor || "bg-primary-50 dark:bg-primary-500/10"} 
                          ${item.textColor || "text-primary-600 dark:text-primary-400"}`}
            >
              <Icon className="text-base" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                {item.title}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {item.description}
              </p>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">
                {item.time}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default ActivityFeed;