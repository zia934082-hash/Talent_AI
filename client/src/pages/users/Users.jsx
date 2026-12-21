import { motion } from "framer-motion";
import { FiUsers, FiSearch, FiFilter, FiMoreVertical } from "react-icons/fi";
import Avatar from "../../components/common/Avatar";
import Badge from "../../components/common/Badge";

const users = [
  { id: 1, name: "Sarah Ahmed", email: "sarah@example.com", role: "Candidate", status: "Active", joined: "2 days ago" },
  { id: 2, name: "Usman Tariq", email: "usman@company.com", role: "Recruiter", status: "Active", joined: "1 week ago" },
  { id: 3, name: "Fatima Khan", email: "fatima@example.com", role: "Candidate", status: "Pending", joined: "2 hours ago" },
  { id: 4, name: "Bilal Hassan", email: "bilal@company.com", role: "Recruiter", status: "Active", joined: "3 weeks ago" },
  { id: 5, name: "Ayesha Malik", email: "ayesha@example.com", role: "Candidate", status: "Suspended", joined: "1 month ago" },
];

const roleColor = { Candidate: "primary", Recruiter: "emerald", Admin: "purple" };
const statusColor = { Active: "success", Pending: "warning", Suspended: "danger" };

const Users = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Users</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Manage all platform users</p>
        </div>
        <div className="flex gap-2">
          <button className="p-2.5 rounded-xl bg-slate-100 dark:bg-dark-800 hover:bg-primary-50 dark:hover:bg-primary-500/10 text-slate-600 dark:text-slate-300">
            <FiSearch className="text-lg" />
          </button>
          <button className="p-2.5 rounded-xl bg-slate-100 dark:bg-dark-800 hover:bg-primary-50 dark:hover:bg-primary-500/10 text-slate-600 dark:text-slate-300">
            <FiFilter className="text-lg" />
          </button>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 dark:bg-dark-800">
              <tr className="text-left text-xs uppercase text-slate-400 dark:text-slate-500">
                <th className="p-4 font-semibold">User</th>
                <th className="p-4 font-semibold">Role</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold">Joined</th>
                <th className="p-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u, i) => (
                <motion.tr
                  key={u.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-t border-slate-100 dark:border-dark-700 hover:bg-slate-50 dark:hover:bg-dark-800/50"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={u.name} size="md" />
                      <div>
                        <p className="font-semibold text-slate-800 dark:text-slate-100">{u.name}</p>
                        <p className="text-xs text-slate-400">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4"><Badge color={roleColor[u.role]}>{u.role}</Badge></td>
                  <td className="p-4"><Badge color={statusColor[u.status]}>{u.status}</Badge></td>
                  <td className="p-4 text-xs text-slate-500 dark:text-slate-400">{u.joined}</td>
                  <td className="p-4 text-right">
                    <button className="p-2 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-dark-700">
                      <FiMoreVertical />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Users;