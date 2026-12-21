import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiHome,
  FiBriefcase,
  FiUsers,
  FiUserCheck,
  FiTarget,
  FiBarChart2,
  FiMessageSquare,
  FiSettings,
  FiSend,
  FiServer,
  FiChevronLeft,
  FiChevronRight,
  FiLogOut,
} from "react-icons/fi";
import { useSidebar } from "../../context/SidebarContext";
import { useAuth } from "../../context/AuthContext";
import { ROLE_MENUS } from "../../utils/roleConfig";
import Logo from "../common/Logo";

// ⭐ Icon map — resolve icon string names to actual components
const ICON_MAP = {
  FiHome,
  FiBriefcase,
  FiUsers,
  FiUserCheck,
  FiTarget,
  FiBarChart2,
  FiMessageSquare,
  FiSettings,
  FiSend,
  FiServer,
};

const Sidebar = () => {
  const { isCollapsed, toggleSidebar } = useSidebar();
  const { user, logout } = useAuth();

  // ⭐ Get menu for the logged-in role
  const menuItems = ROLE_MENUS[user?.role] || [];

  return (
    <aside
      className={`fixed left-0 top-0 h-screen z-40 bg-white border-r border-slate-200 
                  transition-all duration-300 ease-in-out flex flex-col
                  dark:bg-dark-900 dark:border-dark-700
                  ${isCollapsed ? "w-20" : "w-64"}`}
    >
      {/* ═══════════════ TOP: Logo + Collapse ═══════════════ */}
      <div className="p-5 flex items-center justify-between border-b border-slate-100 dark:border-dark-700">
        <AnimatePresence mode="wait">
          {!isCollapsed ? (
            <motion.div
              key="expanded"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex items-center justify-between w-full"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Logo size="md" />
                <div className="min-w-0">
                  <h1 className="font-bold text-lg text-slate-800 dark:text-slate-100 leading-tight truncate">
                    Talent
                    <span className="text-primary-600 dark:text-primary-400">AI</span>
                  </h1>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium tracking-wider">
                    SMART HIRING
                  </p>
                </div>
              </div>

              <motion.button
                onClick={toggleSidebar}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                title="Collapse sidebar"
                className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 
                           hover:bg-primary-50 dark:hover:bg-primary-500/10 
                           dark:hover:text-primary-300 transition-colors flex-shrink-0"
              >
                <FiChevronLeft className="text-lg" />
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="collapsed"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="flex flex-col items-center gap-2 w-full"
            >
              <Logo size="md" />
              <motion.button
                onClick={toggleSidebar}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                title="Expand sidebar"
                className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 
                           hover:bg-primary-50 dark:hover:bg-primary-500/10 
                           dark:hover:text-primary-300 transition-colors"
              >
                <FiChevronRight className="text-lg" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══════════════ NAVIGATION (role-specific) ═══════════════ */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = ICON_MAP[item.icon] || FiHome;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/dashboard"}
              className={({ isActive }) =>
                `sidebar-link group relative ${
                  isActive ? "sidebar-link-active" : ""
                } ${isCollapsed ? "justify-center px-3" : ""}`
              }
            >
              <Icon className="text-xl flex-shrink-0" />
              {!isCollapsed && <span className="text-sm truncate">{item.name}</span>}

              {isCollapsed && (
                <span
                  className="absolute left-full ml-3 px-3 py-1.5 bg-slate-800 dark:bg-dark-700 
                             text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 
                             pointer-events-none whitespace-nowrap transition-opacity 
                             duration-200 z-50 shadow-lg"
                >
                  {item.name}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* ═══════════════ FOOTER: Logout ═══════════════ */}
      <div className="p-3 border-t border-slate-100 dark:border-dark-700">
        <motion.button
          onClick={logout}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          title="Logout"
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl 
                     bg-red-50 hover:bg-red-100 text-red-600
                     dark:bg-red-500/10 dark:hover:bg-red-500/20 dark:text-red-400
                     transition-all duration-300 font-medium text-sm"
        >
          <FiLogOut className="text-lg flex-shrink-0" />
          {!isCollapsed && <span>Logout</span>}
        </motion.button>
      </div>
    </aside>
  );
};

export default Sidebar;