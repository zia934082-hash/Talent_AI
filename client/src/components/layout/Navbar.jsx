import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiBell } from "react-icons/fi";
import SearchBar from "./SearchBar";
import UserMenu from "./UserMenu";
import ThemeToggle from "../common/ThemeToggle";
import { useNotifications } from "../../context/NotificationContext";

const MotionLink = motion.create(Link);

const Navbar = () => {
  const { unreadCount } = useNotifications();
  return (
    <header
      className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200
                 dark:bg-dark-900/80 dark:border-dark-700"
    >
      <div className="flex items-center justify-between px-6 py-4">
        {/* Search  now works */}
        <SearchBar />

        <div className="flex items-center gap-3 ml-6">
          {/* Theme toggle */}
          <ThemeToggle />

          {/* Notifications */}
          <MotionLink
            to="/notifications"
            aria-label={
              unreadCount
                ? `Notifications, ${unreadCount} unread`
                : "Notifications"
            }
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative p-2.5 rounded-xl bg-slate-100 hover:bg-primary-50 
                       text-slate-600 hover:text-primary-600 transition-all duration-300
                       dark:bg-dark-800 dark:hover:bg-primary-500/10 dark:text-slate-300
                       dark:hover:text-primary-300"
          >
            <FiBell className="text-xl" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            )}
          </MotionLink>

          {/* User menu ⭐ now opens a dropdown with Profile, Settings, Logout */}
          <UserMenu />
        </div>
      </div>
    </header>
  );
};

export default Navbar;