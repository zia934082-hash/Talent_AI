import { motion } from "framer-motion";
import { FiServer, FiDatabase, FiActivity, FiShield, FiCheckCircle, FiCpu, FiHardDrive } from "react-icons/fi";
import Badge from "../../components/common/Badge";

const services = [
  { name: "API Server", status: "Operational", uptime: "99.98%", icon: FiServer, cpu: "42%", memory: "61%" },
  { name: "Database", status: "Operational", uptime: "99.95%", icon: FiDatabase, cpu: "28%", memory: "74%" },
  { name: "AI Matching Engine", status: "Operational", uptime: "99.87%", icon: FiActivity, cpu: "65%", memory: "58%" },
  { name: "Authentication", status: "Operational", uptime: "100%", icon: FiShield, cpu: "18%", memory: "31%" },
];

const System = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">System Health</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Real-time platform status</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6">
          <FiCpu className="text-primary-600 text-3xl mb-3" />
          <p className="text-4xl font-bold text-slate-800 dark:text-slate-100">47%</p>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Avg CPU Usage</p>
        </div>
        <div className="glass-card p-6">
          <FiHardDrive className="text-emerald-600 text-3xl mb-3" />
          <p className="text-4xl font-bold text-slate-800 dark:text-slate-100">56%</p>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Avg Memory Usage</p>
        </div>
        <div className="glass-card p-6">
          <FiActivity className="text-purple-600 text-3xl mb-3" />
          <p className="text-4xl font-bold text-slate-800 dark:text-slate-100">99.9%</p>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Overall Uptime</p>
        </div>
      </div>

      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Services</h2>
          <Badge color="success"><FiCheckCircle className="mr-1" /> All Systems OK</Badge>
        </div>
        <div className="space-y-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-dark-800"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
                  <Icon className="text-xl" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-800 dark:text-slate-100">{s.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    CPU {s.cpu} · Memory {s.memory}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{s.uptime}</p>
                  <p className="text-[10px] text-slate-400">uptime</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default System;