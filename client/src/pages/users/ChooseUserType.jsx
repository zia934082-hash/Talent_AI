import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiUser,
  FiBriefcase,
  FiArrowLeft,
  FiArrowRight,
  FiUsers,
} from "react-icons/fi";

const ChooseUserType = () => {
  const navigate = useNavigate();

  const options = [
    {
      role: "Candidate",
      title: "Add Candidate",
      description:
        "Create an account for a job seeker — they can browse jobs, apply, and get AI-matched.",
      icon: FiUser,
      color: "from-primary-500 to-primary-600",
      text: "text-primary-600 dark:text-primary-400",
      path: "/users/add",
    },
    {
      role: "Recruiter",
      title: "Add Recruiter",
      description:
        "Create an account for a hiring manager — they can post jobs and review candidates.",
      icon: FiBriefcase,
      color: "from-emerald-500 to-emerald-600",
      text: "text-emerald-600 dark:text-emerald-400",
      path: "/recruiters/add",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="max-w-3xl mx-auto space-y-6"
    >
      <button
        onClick={() => navigate("/users")}
        className="flex items-center gap-2 text-sm font-medium text-slate-500 
                   dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 
                   transition-colors group"
      >
        <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
        Back to Users
      </button>

      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 
                        flex items-center justify-center mx-auto mb-4 shadow-glow">
          <FiUsers className="text-white text-2xl" />
        </div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
          What type of user do you want to add?
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Choose a role to open the correct form
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
        {options.map((opt, i) => {
          const Icon = opt.icon;
          return (
            <motion.button
              key={opt.role}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.1 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(opt.path)}
              className="glass-card p-6 text-left hover:shadow-xl transition-all 
                         duration-300 group cursor-pointer"
            >
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${opt.color} 
                            flex items-center justify-center mb-4 shadow-glow`}
              >
                <Icon className="text-white text-2xl" />
              </div>

              <h2 className={`text-xl font-bold ${opt.text} mb-2`}>
                {opt.title}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                {opt.description}
              </p>

              <div
                className={`inline-flex items-center gap-2 text-sm font-semibold ${opt.text}`}
              >
                Continue
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
};

export default ChooseUserType;