import { motion } from "framer-motion";
import { FiZap } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { ROLE_META } from "../../utils/roleConfig";

const WelcomeBanner = ({ subtitle }) => {
  const { user } = useAuth();
  const meta = ROLE_META[user?.role];

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br ${meta.color} text-white shadow-glow`}
    >
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />

      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-2">
          <FiZap className="text-lg opacity-90" />
          <span className="text-xs font-semibold tracking-wider uppercase text-white/80">
            {meta.label} Dashboard
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold">
          {greeting()}, {user?.name?.split(" ")[0] || "User"}! 
        </h1>
        <p className="text-white/90 mt-1.5 max-w-xl text-sm sm:text-base">
          {subtitle || meta.description}
        </p>
      </div>
    </motion.div>
  );
};

export default WelcomeBanner;