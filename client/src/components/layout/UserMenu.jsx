import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiUser,
  FiSettings,
  FiLogOut,
  FiChevronDown,
  FiShield,
} from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { ROLE_META } from "../../utils/roleConfig";
import Avatar from "../common/Avatar";

const UserMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const meta = ROLE_META[user?.role];

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = () => {
    setIsOpen(false);
    logout();
    navigate("/login");
  };

  const handleNavigate = (path) => {
    setIsOpen(false);
    navigate(path);
  };

  return (
    <div ref={wrapperRef} className="relative">
      {/* Trigger button */}
      <button
        onClick={() => setIsOpen((p) => !p)}
        className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-dark-700
                   hover:bg-slate-50 dark:hover:bg-dark-800 rounded-r-xl py-1.5 pr-2
                   transition-colors"
      >
        <Avatar name={user?.name || "User"} size="md" />
        <div className="hidden md:block text-left">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-tight">
            {user?.name}
          </p>
          <p className={`text-xs font-medium capitalize ${meta?.textColor}`}>
            {user?.role}
          </p>
        </div>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-slate-400"
        >
          <FiChevronDown />
        </motion.span>
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-dark-800 
                       border border-slate-200 dark:border-dark-700 rounded-xl shadow-xl 
                       overflow-hidden z-50"
          >
            {/* Header */}
            <div className="p-4 border-b border-slate-100 dark:border-dark-700">
              <div className="flex items-center gap-3">
                <Avatar name={user?.name || "User"} size="lg" />
                <div className="min-w-0">
                  <p className="font-semibold text-slate-800 dark:text-slate-100 truncate">
                    {user?.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {user?.email}
                  </p>
                </div>
              </div>

              {/* Role badge */}
              <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg 
                              text-xs font-semibold bg-primary-50 dark:bg-primary-500/10 
                              text-primary-600 dark:text-primary-300">
                <FiShield className="text-xs" />
                {meta?.label}
              </div>
            </div>

            {/* Menu items */}
            <div className="p-2">
              <MenuItem
                icon={FiUser}
                label="My Profile"
                onClick={() => handleNavigate("/profile")}
              />
              <MenuItem
                icon={FiSettings}
                label="Settings"
                onClick={() => handleNavigate("/settings")}
              />
            </div>

            {/* Logout */}
            <div className="p-2 border-t border-slate-100 dark:border-dark-700">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg 
                           text-sm font-medium text-red-600 dark:text-red-400
                           hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
              >
                <FiLogOut className="text-lg" />
                Logout
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ─── Reusable menu item ───
const MenuItem = ({ icon: Icon, label, onClick }) => (
  <button
    onClick={onClick}
    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg 
               text-sm font-medium text-slate-700 dark:text-slate-200
               hover:bg-slate-100 dark:hover:bg-dark-700 transition-colors"
  >
    <Icon className="text-lg text-slate-500 dark:text-slate-400" />
    {label}
  </button>
);

export default UserMenu;