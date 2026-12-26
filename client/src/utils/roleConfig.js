export const ROLES = {
  CANDIDATE: "candidate",
  RECRUITER: "recruiter",
  ADMIN: "admin",
};

export const ROLE_META = {
  [ROLES.CANDIDATE]: {
    label: "Candidate",
    description: "Find jobs matched to your skills using AI",
    color: "from-primary-500 to-primary-600",
    bgColor: "bg-primary-50",
    textColor: "text-primary-600",
    borderColor: "border-primary-200",
    redirectTo: "/dashboard",
  },
  [ROLES.RECRUITER]: {
    label: "Recruiter",
    description: "Post jobs and find top AI-matched talent",
    color: "from-emerald-500 to-emerald-600",
    bgColor: "bg-emerald-50",
    textColor: "text-emerald-600",
    borderColor: "border-emerald-200",
    redirectTo: "/dashboard",
  },
  [ROLES.ADMIN]: {
    label: "Admin",
    description: "Manage platform, users, and analytics",
    color: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-50",
    textColor: "text-purple-600",
    borderColor: "border-purple-200",
    redirectTo: "/dashboard",
  },
};

export const ROLE_MENUS = {
  [ROLES.CANDIDATE]: [
    { name: "Dashboard", path: "/dashboard", icon: "FiHome" },
    { name: "Browse Jobs", path: "/jobs", icon: "FiBriefcase" },
    { name: "My Applications", path: "/applications", icon: "FiSend" },
    { name: "AI Matching", path: "/matching", icon: "FiTarget" },
    { name: "Messages", path: "/messages", icon: "FiMessageSquare" },
    { name: "Settings", path: "/settings", icon: "FiSettings" },
  ],

  [ROLES.RECRUITER]: [
    { name: "Dashboard", path: "/dashboard", icon: "FiHome" },
    { name: "My Jobs", path: "/jobs", icon: "FiBriefcase" },
    { name: "Candidates", path: "/candidates", icon: "FiUsers" },
    { name: "AI Matching", path: "/matching", icon: "FiTarget" },
    { name: "Analytics", path: "/analytics", icon: "FiBarChart2" },
    { name: "Messages", path: "/messages", icon: "FiMessageSquare" },
    { name: "Settings", path: "/settings", icon: "FiSettings" },
  ],

  [ROLES.ADMIN]: [
    { name: "Dashboard", path: "/dashboard", icon: "FiHome" },
    { name: "Users", path: "/users", icon: "FiUsers" },
    { name: "Recruiters", path: "/recruiters", icon: "FiUserCheck" },
    { name: "All Jobs", path: "/jobs", icon: "FiBriefcase" },
    { name: "Candidates", path: "/candidates", icon: "FiUserCheck" },
    { name: "AI Matching", path: "/matching", icon: "FiTarget" }, 
    { name: "Analytics", path: "/analytics", icon: "FiBarChart2" },
    { name: "System Health", path: "/system", icon: "FiServer" },
    { name: "Settings", path: "/settings", icon: "FiSettings" },
  ],
};

export const ROLE_PERMISSIONS = {
  [ROLES.CANDIDATE]: [
    "/dashboard",
    "/jobs",
    "/applications",
    "/matching",
    "/messages",
    "/settings",
    "/profile",
  ],
  [ROLES.RECRUITER]: [
    "/dashboard",
    "/jobs",
    "/jobs/add",
    "/jobs/:id/edit",
    "/candidates",
    "/matching",
    "/analytics",
    "/messages",
    "/settings",
    "/profile",
  ],
  [ROLES.ADMIN]: [
    "/dashboard",
    "/users",
    "/users/choose-type",
    "/users/add",
    "/users/:id",
    "/users/:id/edit",
    "/recruiters",
    "/recruiters/add",
    "/recruiters/:id",
    "/recruiters/:id/edit",
    "/jobs",
    "/jobs/add",
    "/jobs/:id/edit",
    "/candidates",
    "/matching", 
    "/analytics",
    "/system",
    "/settings",
    "/profile",
  ],
};