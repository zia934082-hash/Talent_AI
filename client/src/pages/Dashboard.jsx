import { FiBriefcase, FiUsers, FiTarget, FiTrendingUp } from "react-icons/fi";
import StatCard from "../components/dashboard/StatCard";
import RecentJobs from "../components/dashboard/RecentJobs";
import TopCandidates from "../components/dashboard/TopCandidates";
import MatchingChart from "../components/dashboard/MatchingChart";

const Dashboard = () => {
  const stats = [
    {
      title: "Active Jobs",
      value: "128",
      change: 12.5,
      icon: FiBriefcase,
      color: "primary",
    },
    {
      title: "Total Candidates",
      value: "2,847",
      change: 8.3,
      icon: FiUsers,
      color: "emerald",
    },
    {
      title: "AI Match Rate",
      value: "94%",
      change: 4.2,
      icon: FiTarget,
      color: "purple",
    },
    {
      title: "Hires This Month",
      value: "42",
      change: -2.1,
      icon: FiTrendingUp,
      color: "amber",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Welcome back, Ali! 👋
        </h1>
        <p className="text-slate-500 mt-1">
          Here's what's happening with your hiring pipeline today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={stat.title} {...stat} delay={index * 0.1} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <RecentJobs />
        </div>
        <MatchingChart />
      </div>

      {/* Candidates */}
      <TopCandidates />
    </div>
  );
};

export default Dashboard;