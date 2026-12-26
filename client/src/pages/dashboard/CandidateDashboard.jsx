import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiBriefcase,
  FiTarget,
  FiSend,
  FiMapPin,
  FiClock,
} from "react-icons/fi";
import WelcomeBanner from "../../components/dashboard/WelcomeBanner";
import StatCard from "../../components/dashboard/StatCard";
import LineChart from "../../components/dashboard/LineChart";
import Badge from "../../components/common/Badge";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../utils/api";
import { rankJobsForCandidate } from "../../utils/matchingAlgorithm";

const statusColor = {
  Interview: "success",
  "Under Review": "warning",
  Rejected: "danger",
  Hired: "success",
};

const lastSixMonths = (records) => {
  const now = new Date();
  const points = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - 5 + index, 1);
    return { label: date.toLocaleString("en", { month: "short" }), year: date.getFullYear(), month: date.getMonth(), value: 0 };
  });
  records.forEach((record) => {
    const date = new Date(record.createdAt);
    const point = points.find((item) => item.year === date.getFullYear() && item.month === date.getMonth());
    if (point) point.value += 1;
  });
  return points.map(({ label, value }) => ({ label, value }));
};

const CandidateDashboard = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([apiRequest("/api/jobs"), apiRequest("/api/applications/my")])
      .then(([{ jobs: jobRecords }, { applications: applicationRecords }]) => {
        if (!active) return;
        setJobs(jobRecords);
        setApplications(applicationRecords);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    const refreshApplications = () =>
      apiRequest("/api/applications/my")
        .then(({ applications: results }) => {
          if (active) {
            setApplications(results);
            setError("");
          }
        })
        .catch((requestError) => {
          if (active) setError(requestError.message);
        });
    const intervalId = window.setInterval(refreshApplications, 30000);
    window.addEventListener("focus", refreshApplications);
    return () => {
      active = false;
      window.clearInterval(intervalId);
      window.removeEventListener("focus", refreshApplications);
    };
  }, []);

  const recommendations = useMemo(
    () => rankJobsForCandidate(jobs, user || {}).slice(0, 3),
    [jobs, user]
  );
  const activeApplications = applications.filter(
    (application) => !["Hired", "Rejected"].includes(application.status)
  ).length;
  const averageMatch = recommendations.length
    ? Math.round(
        recommendations.reduce((sum, item) => sum + item.match.total, 0) /
          recommendations.length
      )
    : 0;
  const profileFields = [
    user?.name,
    user?.title,
    user?.location,
    user?.skills?.length,
    user?.education,
    user?.experience,
    user?.bio,
  ];
  const profileStrength = Math.round(
    (profileFields.filter(Boolean).length / profileFields.length) * 100
  );
  const stats = [
    { title: "Available Jobs", value: jobs.length.toLocaleString(), change: 0, icon: FiBriefcase, color: "primary" },
    { title: "Active Applications", value: activeApplications.toLocaleString(), change: 0, icon: FiSend, color: "emerald" },
    { title: "Avg Match Score", value: `${averageMatch}%`, change: 0, icon: FiTarget, color: "purple" },
    { title: "Profile Strength", value: `${profileStrength}%`, change: 0, icon: FiClock, color: "amber" },
  ];
  const recentApplications = applications.slice(0, 3);

  return (
    <div className="space-y-6">
      <WelcomeBanner subtitle="Your jobs and application activity, loaded from your account." />
      {error && <div className="glass-card p-4 text-sm text-red-600">{error}</div>}
      {loading && <div className="text-sm text-slate-500">Loading your records...</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={stat.title} {...stat} delay={index * 0.1} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Recommended Jobs</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Ranked from your saved profile skills</p>
            </div>
            <Link to="/jobs" className="text-sm font-semibold text-primary-600">View All</Link>
          </div>
          <div className="space-y-3">
            {recommendations.map(({ job, match }, index) => (
              <motion.div key={job._id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.06 }}>
                <Link to={`/jobs/${job._id}`} className="block p-4 rounded-xl bg-slate-50 dark:bg-dark-800 hover:bg-primary-50 dark:hover:bg-primary-500/10">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-slate-800 dark:text-slate-100">{job.title}</h3>
                      <p className="text-sm text-slate-500">{job.company}</p>
                      <div className="flex gap-3 mt-2 text-xs text-slate-400">
                        <span className="flex items-center gap-1"><FiMapPin />{job.location}</span>
                        <span>{job.salary || "Negotiable"}</span>
                      </div>
                    </div>
                    <Badge color="primary">{match.total}% Match</Badge>
                  </div>
                </Link>
              </motion.div>
            ))}
            {!loading && recommendations.length === 0 && (
              <p className="text-sm text-slate-500">No active jobs are available yet.</p>
            )}
          </div>
        </div>

        <div className="glass-card p-6">
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">Recent Applications</h2>
          <div className="space-y-3">
            {recentApplications.map((application) => (
              <div key={application._id} className="p-3 rounded-xl bg-slate-50 dark:bg-dark-800">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-semibold text-sm text-slate-800 dark:text-slate-100">{application.job?.title || "Job removed"}</p>
                  <Badge color={statusColor[application.status] || "primary"}>{application.status}</Badge>
                </div>
                <p className="text-xs text-slate-500 mt-1">{application.job?.company}</p>
                <p className="text-xs text-slate-400 mt-1">{new Date(application.createdAt).toLocaleDateString()}</p>
                {application.status === "Interview" && application.interviewAt && (
                  <div className="mt-2 rounded-lg bg-primary-50 dark:bg-primary-500/10 p-2">
                    <p className="text-xs font-semibold text-primary-700 dark:text-primary-300">
                      Interview: {new Date(application.interviewAt).toLocaleString()}
                    </p>
                    {application.interviewDetails && (
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 break-words">
                        {application.interviewDetails}
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}
            {!loading && recentApplications.length === 0 && (
              <p className="text-sm text-slate-500">You have not applied to any jobs.</p>
            )}
          </div>
        </div>
      </div>

      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Application Activity</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Applications created over the last six months</p>
          </div>
          <span className="flex items-center gap-1 text-primary-600"><FiClock />{applications.length} total</span>
        </div>
        <LineChart data={lastSixMonths(applications)} height={180} />
      </div>
    </div>
  );
};

export default CandidateDashboard;
