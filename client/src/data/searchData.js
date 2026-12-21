// Mock data used by the global search bar.
// Replace with real API calls later.
export const SEARCH_INDEX = [
  // ─── Pages ───
  { type: "page", title: "Dashboard", subtitle: "Overview & stats", path: "/dashboard" },
  { type: "page", title: "Jobs", subtitle: "Browse all job postings", path: "/jobs" },
  { type: "page", title: "Candidates", subtitle: "AI-ranked candidates", path: "/candidates" },
  { type: "page", title: "AI Matching", subtitle: "Smart matching engine", path: "/matching" },
  { type: "page", title: "Analytics", subtitle: "Hiring analytics", path: "/analytics" },
  { type: "page", title: "Messages", subtitle: "Chat with users", path: "/messages" },
  { type: "page", title: "Settings", subtitle: "Account preferences", path: "/settings" },
  { type: "page", title: "Profile", subtitle: "Your profile info", path: "/profile" },

  // ─── Jobs ───
  { type: "job", title: "Senior React Developer", subtitle: "TechCorp Inc. · Remote", path: "/jobs" },
  { type: "job", title: "ML Engineer", subtitle: "DataFlow AI · Karachi", path: "/jobs" },
  { type: "job", title: "UI/UX Designer", subtitle: "Creative Studio · Lahore", path: "/jobs" },
  { type: "job", title: "DevOps Engineer", subtitle: "CloudNine · Remote", path: "/jobs" },

  // ─── Candidates ───
  { type: "candidate", title: "Sarah Ahmed", subtitle: "React Developer · 96% match", path: "/candidates" },
  { type: "candidate", title: "Usman Tariq", subtitle: "ML Engineer · 93% match", path: "/candidates" },
  { type: "candidate", title: "Fatima Khan", subtitle: "UI/UX Designer · 91% match", path: "/candidates" },
  { type: "candidate", title: "Bilal Hassan", subtitle: "DevOps Engineer · 87% match", path: "/candidates" },
];