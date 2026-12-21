import { motion } from "framer-motion";
import { FiArrowRight, FiAlertTriangle, FiCheckCircle } from "react-icons/fi";
import WelcomeBanner from "../../components/dashboard/WelcomeBanner";
import StatCard from "../../components/dashboard/StatCard";
import Badge from "../../components/common/Badge";
import {
  ADMIN_STATS,
  SYSTEM_HEALTH,
  RECENT_USERS,
} from "../../data/dashboardData";

const statusColor = { Active: "success", Pending: "warning", Suspended: "danger" };
const roleColor = { Candidate: "primary", Recruiter: "emerald", Admin: "purple" };

const AdminDashboard = () => (
  <div className="space-y-6">
    <WelcomeBanner subtitle="Platform overview — users, revenue, and system health." />

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {ADMIN_STATS.map((stat, i) => (
        <StatCard key={stat.title} {...stat} delay={i * 0.1} />
      ))}
    </div>

    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-slate-800">🖥️ System Health</h2>
            <p className="text-sm text-slate-500">Real-time status</p>
          </div>
          <Badge color="success">
            <FiCheckCircle className="mr-1" /> All OK
          </Badge>
        </div>
        <div className="space-y-3">
          {SYSTEM_HEALTH.map((sys, i) => {
            const Icon = sys.icon;
            return (
              <motion.div
                key={sys.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
                  <Icon className="text-lg" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-800 text-sm">{sys.name}</p>
                  <p className="text-xs text-slate-500">{sys.status}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-emerald-600">{sys.uptime}</p>
                  <p className="text-[10px] text-slate-400">uptime</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="xl:col-span-2 glass-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-slate-800">👥 Recent Users</h2>
            <p className="text-sm text-slate-500">Newest sign-ups</p>
          </div>
          <button className="flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700 group">
            Manage All
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase text-slate-400 border-b border-slate-200">
                <th className="pb-3 font-semibold">User</th>
                <th className="pb-3 font-semibold">Role</th>
                <th className="pb-3 font-semibold">Joined</th>
                <th className="pb-3 font-semibold text-right">Status</th>
              </tr>
            </thead>
            <tbody>
              {RECENT_USERS.map((u, i) => (
                <motion.tr
                  key={u.email}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                >
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {u.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-800 truncate">{u.name}</p>
                        <p className="text-xs text-slate-400 truncate">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3">
                    <Badge color={roleColor[u.role]}>{u.role}</Badge>
                  </td>
                  <td className="py-3 text-xs text-slate-500">{u.joined}</td>
                  <td className="py-3 text-right">
                    <Badge color={statusColor[u.status]}>{u.status}</Badge>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-5 border-l-4 border-amber-400 flex items-start gap-3"
    >
      <FiAlertTriangle className="text-amber-500 text-xl flex-shrink-0 mt-0.5" />
      <div className="flex-1">
        <h3 className="font-semibold text-slate-800 text-sm">Pending Approvals</h3>
        <p className="text-sm text-slate-500">
          You have <strong>3 recruiter accounts</strong> waiting for verification.
        </p>
      </div>
      <button className="text-sm font-semibold text-primary-600 hover:text-primary-700">
        Review Now →
      </button>
    </motion.div>
  </div>
);

export default AdminDashboard;