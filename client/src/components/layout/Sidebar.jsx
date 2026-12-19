import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiHome,
  FiBriefcase,
  FiUsers,
  FiTarget,
  FiBarChart2,
  FiMessageSquare,
  FiSettings,
  FiChevronLeft,
  FiChevronRight,
  FiZap,
} from "react-icons/fi";
import { useSidebar } from "../../context/SidebarContext";

const menuItems = [
  { name: "Dashboard", path: "/", icon: FiHome },
  { name: "Jobs", path: "/jobs", icon: FiBriefcase },
  { name: "Candidates", path: "/candidates", icon: FiUsers },
  { name: "AI Matching", path: "/matching", icon: FiTarget },
  { name: "Analytics", path: "/analytics", icon: FiBarChart2 },
  { name: "Messages", path: "/messages", icon: FiMessageSquare },
  { name: "Settings", path: "/settings", icon: FiSettings },
];

const Sidebar = () => {
  const { isCollapsed, toggleSidebar } = useSidebar();

  return (
    <aside
      className={`fixed left-0 top-0 h-screen z-40 bg-white border-r border-slate-200 
                  transition-all duration-300 ease-in-out flex flex-col
                  ${isCollapsed ? "w-20" : "w-64"}`}
    >
      {/* Logo */}
      <div className="p-5 flex items-center justify-between border-b border-slate-100">
        <AnimatePresence mode="wait">
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex items-center gap-2"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-glow">
                <FiZap className="text-white text-lg" />
              </div>
              <div>
                <h1 className="font-bold text-lg text-slate-800 leading-tight">
                  Talent<span className="text-primary-600">AI</span>
                </h1>
                <p className="text-[10px] text-slate-400 font-medium tracking-wider">
                  SMART HIRING
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {isCollapsed && (
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-glow mx-auto">
            <FiZap className="text-white text-lg" />
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `sidebar-link group ${
                  isActive ? "sidebar-link-active" : ""
                } ${isCollapsed ? "justify-center px-3" : ""}`
              }
            >
              <Icon className="text-xl flex-shrink-0" />
              {!isCollapsed && (
                <span className="text-sm truncate">{item.name}</span>
              )}
              {isCollapsed && (
                <span className="absolute left-full ml-3 px-3 py-1.5 bg-slate-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap transition-opacity duration-200 z-50">
                  {item.name}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Collapse Button */}
      <div className="p-3 border-t border-slate-100">
        <button
          onClick={toggleSidebar}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl 
                     bg-slate-100 hover:bg-primary-50 text-slate-600 hover:text-primary-600
                     transition-all duration-300 font-medium text-sm"
        >
          {isCollapsed ? (
            <FiChevronRight className="text-lg" />
          ) : (
            <>
              <FiChevronLeft className="text-lg" />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;