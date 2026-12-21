import { Link } from "react-router-dom";
import { FiShieldOff, FiArrowLeft } from "react-icons/fi";
import { motion } from "framer-motion";
import Button from "../../components/common/Button";
import Logo from "../../components/common/Logo";

const Unauthorized = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <Logo size="lg" />
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
            Talent<span className="text-primary-600 dark:text-primary-400">AI</span>
          </h2>
        </div>

        <div className="w-20 h-20 rounded-full bg-red-100 dark:bg-red-500/20 mx-auto flex items-center justify-center mb-6">
          <FiShieldOff className="text-red-600 dark:text-red-400 text-4xl" />
        </div>

        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2">
          Access Denied
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mb-8">
          You don't have permission to view this page with your current role.
        </p>

        <Link to="/dashboard">
          <Button icon={<FiArrowLeft />}>Back to Dashboard</Button>
        </Link>
      </motion.div>
    </div>
  );
};

export default Unauthorized;