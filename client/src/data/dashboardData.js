import {
  FiBriefcase,
  FiTarget,
  FiSend,
  FiBookmark,
  FiUsers,
  FiTrendingUp,
  FiCheckCircle,
  FiActivity,
  FiServer,
  FiDatabase,
  FiShield,
} from "react-icons/fi";

// ═══════════════ CANDIDATE DATA ═══════════════
export const CANDIDATE_STATS = [
  { title: "Recommended Jobs", value: "24", change: 15.0, icon: FiBriefcase, color: "primary" },
  { title: "Active Applications", value: "8", change: 12.5, icon: FiSend, color: "emerald" },
  { title: "Avg Match Score", value: "89%", change: 4.3, icon: FiTarget, color: "purple" },
  { title: "Saved Jobs", value: "12", change: 8.0, icon: FiBookmark, color: "amber" },
];

export const RECOMMENDED_JOBS = [
  {
    id: 1,
    title: "Senior React Developer",
    company: "TechCorp Inc.",
    location: "Remote",
    salary: "$80k - $120k",
    match: 95,
    posted: "2h ago",
  },
  {
    id: 2,
    title: "Frontend Engineer",
    company: "DataFlow AI",
    location: "Karachi, PK",
    salary: "$65k - $95k",
    match: 88,
    posted: "1d ago",
  },
  {
    id: 3,
    title: "UI/UX Designer",
    company: "Creative Studio",
    location: "Lahore, PK",
    salary: "$40k - $60k",
    match: 82,
    posted: "3d ago",
  },
];

export const RECENT_APPLICATIONS = [
  {
    id: 1,
    job: "Senior React Developer",
    company: "TechCorp Inc.",
    status: "Interview",
    stage: "Technical Round · Tomorrow 10:00 AM",
  },
  {
    id: 2,
    job: "Frontend Engineer",
    company: "DataFlow AI",
    status: "Under Review",
    stage: "Screening · Applied 2 days ago",
  },
  {
    id: 3,
    job: "UI/UX Designer",
    company: "Creative Studio",
    status: "Rejected",
    stage: "Not Selected · Applied 1 week ago",
  },
];

// ═══════════════ RECRUITER DATA ═══════════════
export const RECRUITER_STATS = [
  { title: "Active Jobs", value: "128", change: 12.5, icon: FiBriefcase, color: "primary" },
  { title: "Total Candidates", value: "2,847", change: 8.3, icon: FiUsers, color: "emerald" },
  { title: "AI Match Rate", value: "94%", change: 4.2, icon: FiTrendingUp, color: "purple" },
  { title: "Hires This Month", value: "42", change: -2.1, icon: FiCheckCircle, color: "amber" },
];

// ═══════════════ ADMIN DATA ═══════════════
export const ADMIN_STATS = [
  { title: "Total Users", value: "12,847", change: 18.2, icon: FiUsers, color: "primary" },
  { title: "Active Jobs", value: "3,521", change: 9.4, icon: FiBriefcase, color: "emerald" },
  { title: "Platform Revenue", value: "$128k", change: 22.7, icon: FiTrendingUp, color: "purple" },
  { title: "AI Matches Today", value: "1,204", change: 5.1, icon: FiActivity, color: "amber" },
];

export const SYSTEM_HEALTH = [
  { name: "API Server", status: "Operational", uptime: "99.98%", icon: FiServer },
  { name: "Database", status: "Operational", uptime: "99.95%", icon: FiDatabase },
  { name: "AI Matching Engine", status: "Operational", uptime: "99.87%", icon: FiActivity },
  { name: "Authentication", status: "Operational", uptime: "100%", icon: FiShield },
];

export const RECENT_USERS = [
  { name: "Sarah Ahmed", role: "Candidate", email: "sarah@example.com", joined: "2m ago", status: "Active" },
  { name: "Usman Tariq", role: "Recruiter", email: "usman@company.com", joined: "15m ago", status: "Active" },
  { name: "Fatima Khan", role: "Candidate", email: "fatima@example.com", joined: "1h ago", status: "Pending" },
  { name: "Bilal Hassan", role: "Recruiter", email: "bilal@company.com", joined: "2h ago", status: "Active" },
  { name: "Ayesha Malik", role: "Candidate", email: "ayesha@example.com", joined: "3h ago", status: "Suspended" },
];