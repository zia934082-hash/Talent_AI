import { FiSearch, FiBell, FiChevronDown, FiPlus } from "react-icons/fi";
import { motion } from "framer-motion";
import Avatar from "../common/Avatar";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Search */}
        <div className="relative w-full max-w-md">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
          <input
            type="text"
            placeholder="Search jobs, candidates, skills..."
            className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-slate-100 border border-transparent 
                       focus:bg-white focus:border-primary-300 focus:ring-2 focus:ring-primary-100
                       outline-none transition-all duration-300 text-sm"
          />
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4 ml-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r 
                       from-primary-500 to-primary-600 text-white text-sm font-semibold
                       shadow-glow hover:shadow-lg transition-all duration-300"
          >
            <FiPlus className="text-lg" />
            <span className="hidden sm:inline">Post Job</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative p-2.5 rounded-xl bg-slate-100 hover:bg-primary-50 
                       text-slate-600 hover:text-primary-600 transition-all duration-300"
          >
            <FiBell className="text-xl" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          </motion.button>

          <div className="flex items-center gap-3 pl-4 border-l border-slate-200 cursor-pointer group">
            <Avatar name="Ali Khan" size="md" />
            <div className="hidden md:block">
              <p className="text-sm font-semibold text-slate-800 group-hover:text-primary-600 transition-colors">
                Ali Khan
              </p>
              <p className="text-xs text-slate-400">HR Manager</p>
            </div>
            <FiChevronDown className="text-slate-400 group-hover:text-primary-600 transition-colors" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;