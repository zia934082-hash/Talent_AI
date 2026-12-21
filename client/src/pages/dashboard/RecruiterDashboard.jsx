import { motion } from "framer-motion";
import { FiPlus } from "react-icons/fi";
import WelcomeBanner from "../../components/dashboard/WelcomeBanner";
import StatCard from "../../components/dashboard/StatCard";
import RecentJobs from "../../components/dashboard/RecentJobs";
import TopCandidates from "../../components/dashboard/TopCandidates";
import MatchingChart from "../../components/dashboard/MatchingChart";
import Button from "../../components/common/Button";
import { RECRUITER_STATS } from "../../data/dashboardData";

const RecruiterDashboard = () => (
  <div className="space-y-6">
    <WelcomeBanner subtitle="Here's what's happening with your hiring pipeline today." />

    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
    >
      <div>
        <h3 className="font-bold text-slate-800">Ready to hire?</h3>
        <p className="text-sm text-slate-500">
          Post a new job and let AI rank the best candidates for you.
        </p>
      </div>
      <Button icon={<FiPlus />}>Post New Job</Button>
    </motion.div>

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {RECRUITER_STATS.map((stat, i) => (
        <StatCard key={stat.title} {...stat} delay={i * 0.1} />
      ))}
    </div>

    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <div className="xl:col-span-2">
        <RecentJobs />
      </div>
      <MatchingChart />
    </div>

    <TopCandidates />
  </div>
);

export default RecruiterDashboard;