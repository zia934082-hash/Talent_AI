import { motion } from "framer-motion";
import { FiSend, FiClock, FiCheckCircle, FiXCircle } from "react-icons/fi";
import Badge from "../../components/common/Badge";

const applications = [
  { id: 1, job: "Senior React Developer", company: "TechCorp Inc.", status: "Interview", date: "Tomorrow 10:00 AM", match: 95 },
  { id: 2, job: "Frontend Engineer", company: "DataFlow AI", status: "Under Review", date: "Applied 2 days ago", match: 88 },
  { id: 3, job: "UI/UX Designer", company: "Creative Studio", status: "Rejected", date: "Applied 1 week ago", match: 82 },
  { id: 4, job: "Backend Developer", company: "FinTech Solutions", status: "Interview", date: "Friday 2:00 PM", match: 91 },
  { id: 5, job: "Mobile Developer", company: "AppWorks", status: "Under Review", date: "Applied 3 days ago", match: 79 },
];

const statusColor = { Interview: "success", "Under Review": "warning", Rejected: "danger" };
const statusIcon = { Interview: FiCheckCircle, "Under Review": FiClock, Rejected: FiXCircle };

const Applications = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">My Applications</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Track all your job applications</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6">
          <p className="text-3xl font-bold text-slate-800 dark:text-slate-100">5</p>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Total Applications</p>
        </div>
        <div className="glass-card p-6">
          <p className="text-3xl font-bold text-emerald-600">2</p>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Interviews</p>
        </div>
        <div className="glass-card p-6">
          <p className="text-3xl font-bold text-amber-600">2</p>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Pending Review</p>
        </div>
      </div>

      <div className="space-y-3">
        {applications.map((app, i) => {
          const Icon = statusIcon[app.status];
          return (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="glass-card p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:shadow-xl transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 text-white flex items-center justify-center flex-shrink-0">
                <FiSend className="text-lg" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-slate-800 dark:text-slate-100">{app.job}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{app.company}</p>
                <p className="text-xs text-slate-400 mt-1">{app.date}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-lg font-bold text-primary-600">{app.match}%</p>
                  <p className="text-[10px] text-slate-400">match</p>
                </div>
                <Badge color={statusColor[app.status]}>
                  <Icon className="mr-1 text-xs" />
                  {app.status}
                </Badge>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Applications;