import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiUsers,
  FiBriefcase,
  FiTrendingUp,
  FiActivity,
  FiServer,
  FiDatabase,
  FiShield,
  FiCheckCircle,
  FiArrowRight,
  FiUserPlus,
  FiSend,
  FiMapPin,
  FiExternalLink,
} from "react-icons/fi";
import WelcomeBanner from "../../components/dashboard/WelcomeBanner";
import StatCard from "../../components/dashboard/StatCard";
import BarChart from "../../components/dashboard/BarChart";
import LineChart from "../../components/dashboard/LineChart";
import ActivityFeed from "../../components/dashboard/ActivityFeed";
import Badge from "../../components/common/Badge";
import { apiRequest } from "../../utils/api";

const roleColor = {
  candidate: "primary",
  recruiter: "emerald",
  admin: "purple",
};

const statusColor = {
  Active: "success",
  Pending: "warning",
  Suspended: "danger",
  Verified: "success",
};

const monthCounts = (records) => {
  const now = new Date();
  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - 5 + index, 1);
    return {
      label: date.toLocaleString("en", { month: "short" }),
      year: date.getFullYear(),
      month: date.getMonth(),
      value: 0,
    };
  });
  records.forEach((record) => {
    const created = new Date(record.createdAt);
    const point = months.find(
      (item) => item.year === created.getFullYear() && item.month === created.getMonth()
    );
    if (point) point.value += 1;
  });
  return months.map(({ label, value }) => ({ label, value }));
};

const safeMapLink = (value) => {
  if (!value) return "";
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
};

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [databaseReady, setDatabaseReady] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([
      apiRequest("/api/users"),
      apiRequest("/api/jobs"),
      apiRequest("/api/applications"),
      apiRequest("/api/health"),
    ])
      .then(([userResult, jobResult, applicationResult]) => {
        if (!active) return;
        setUsers(userResult.users);
        setJobs(jobResult.jobs);
        setApplications(applicationResult.applications);
        setDatabaseReady(true);
      })
      .catch((requestError) => {
        if (active) {
          setDatabaseReady(false);
          setError(requestError.message);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const stats = [
    { title: "Total Users", value: users.length.toLocaleString(), change: 0, icon: FiUsers, color: "primary" },
    { title: "Active Jobs", value: jobs.filter((job) => job.status === "Active").length.toLocaleString(), change: 0, icon: FiBriefcase, color: "emerald" },
    { title: "Applications", value: applications.length.toLocaleString(), change: 0, icon: FiTrendingUp, color: "purple" },
    { title: "Pending Recruiters", value: users.filter((user) => user.role === "recruiter" && user.status === "Pending").length.toLocaleString(), change: 0, icon: FiActivity, color: "amber" },
  ];

  const jobTypeData = useMemo(() => {
    const types = ["Full-time", "Part-time", "Contract", "Internship"];
    return types.map((label) => ({
      label,
      value: jobs.filter((job) => job.type === label).length,
    }));
  }, [jobs]);

  const recentUsers = users.slice(0, 5);
  const companyLocations = useMemo(() => {
    const locations = new Map();
    users
      .filter((user) => user.role === "recruiter" && user.company)
      .forEach((recruiter) => {
        const key = recruiter.company.trim().toLowerCase();
        const address =
          recruiter.companyLocation?.trim() || recruiter.location?.trim() || "";
        const savedMapLink = safeMapLink(recruiter.mapUrl);
        const previous = locations.get(key);
        if (!previous) {
          locations.set(key, {
            company: recruiter.company.trim(),
            address,
            mapLink:
              savedMapLink ||
              (address
                ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
                : ""),
          });
        } else if (!previous.address && address) {
          previous.address = address;
          previous.mapLink =
            savedMapLink ||
            `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
        } else if (!previous.mapLink && savedMapLink) {
          previous.mapLink = savedMapLink;
        }
      });
    return [...locations.values()];
  }, [users]);

  const activity = useMemo(() => {
    const userEvents = users.slice(0, 3).map((user) => ({
      icon: FiUserPlus,
      title: "User registered",
      description: `${user.name} joined as ${user.role}`,
      time: new Date(user.createdAt).toLocaleString(),
    }));
    const jobEvents = jobs.slice(0, 3).map((job) => ({
      icon: FiBriefcase,
      title: "Job posted",
      description: `${job.title} · ${job.company}`,
      time: new Date(job.createdAt).toLocaleString(),
    }));
    const applicationEvents = applications.slice(0, 3).map((application) => ({
      icon: FiSend,
      title: "Job application",
      description: `${application.candidate?.name || "Candidate"} applied to ${application.job?.title || "a job"}`,
      time: new Date(application.createdAt).toLocaleString(),
    }));
    return [...userEvents, ...jobEvents, ...applicationEvents]
      .sort((a, b) => new Date(b.time) - new Date(a.time))
      .slice(0, 4)
      .map((item) => ({
        ...item,
        bgColor: "bg-primary-50 dark:bg-primary-500/10",
        textColor: "text-primary-600 dark:text-primary-400",
      }));
  }, [users, jobs, applications]);

  return (
    <div className="space-y-6">
      <WelcomeBanner subtitle="Platform overview — live users, jobs, and applications." />
      {error && <div className="glass-card p-4 text-sm text-red-600">{error}</div>}
      {loading && <div className="text-sm text-slate-500">Loading database records...</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={stat.title} {...stat} delay={index * 0.1} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 glass-card p-6">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
              Jobs by Type
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Counts from MongoDB job records
            </p>
          </div>
          <BarChart data={jobTypeData} height={220} color="from-emerald-500 to-emerald-600" />
        </div>
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                System Health
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                API and database connection
              </p>
            </div>
            <Badge color={databaseReady ? "success" : "danger"}>
              {databaseReady ? "Connected" : "Unavailable"}
            </Badge>
          </div>
          {[
            { name: "API Server", icon: FiServer },
            { name: "MongoDB", icon: FiDatabase },
            { name: "Authentication", icon: FiShield },
          ].map(({ name, icon: Icon }) => (
            <div key={name} className="flex items-center gap-3 p-3 mb-2 rounded-xl bg-slate-50 dark:bg-dark-800">
              <Icon className={databaseReady ? "text-emerald-500" : "text-red-500"} />
              <span className="flex-1 text-sm font-medium">{name}</span>
              <FiCheckCircle className={databaseReady ? "text-emerald-500" : "text-slate-400"} />
            </div>
          ))}
        </div>
      </div>

      <section className="glass-card p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
              Company locations
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Map previews use saved recruiter profile addresses; they are not live GPS.
            </p>
          </div>
          <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
            {companyLocations.length} companies
          </span>
        </div>

        {companyLocations.length === 0 ? (
          <p className="rounded-xl bg-slate-50 dark:bg-dark-800 p-5 text-sm text-slate-500 dark:text-slate-400">
            Company locations will appear here when recruiters add them to their profiles.
          </p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {companyLocations.map((location) => (
              <article
                key={location.company.toLowerCase()}
                className="overflow-hidden rounded-xl border border-slate-100 dark:border-dark-700"
              >
                {location.address ? (
                  <iframe
                    title={`${location.company} map`}
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(location.address)}&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-52 border-0"
                  />
                ) : (
                  <div className="h-52 flex flex-col items-center justify-center gap-2 bg-slate-50 dark:bg-dark-800 text-slate-400">
                    <FiMapPin className="text-3xl" />
                    <span className="text-sm">Address not provided</span>
                  </div>
                )}
                <div className="flex items-start justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-slate-800 dark:text-slate-100">
                      {location.company}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      {location.address || "No company address saved"}
                    </p>
                  </div>
                  {location.mapLink && (
                    <a
                      href={location.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:underline flex-shrink-0"
                    >
                      Open map <FiExternalLink />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Recent Users</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Newest MongoDB accounts</p>
            </div>
            <Link to="/users" className="flex items-center gap-1 text-sm font-semibold text-primary-600">
              Manage All <FiArrowRight />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase text-slate-400 border-b border-slate-200 dark:border-dark-700">
                  <th className="pb-3">User</th><th className="pb-3">Role</th><th className="pb-3">Created</th><th className="pb-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentUsers.map((user) => (
                  <motion.tr key={user._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-slate-100 dark:border-dark-700">
                    <td className="py-3"><p className="font-semibold">{user.name}</p><p className="text-xs text-slate-400">{user.email}</p></td>
                    <td className="py-3"><Badge color={roleColor[user.role]}>{user.role}</Badge></td>
                    <td className="py-3 text-xs text-slate-500">{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td className="py-3 text-right"><Badge color={statusColor[user.status]}>{user.status}</Badge></td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
            {!loading && recentUsers.length === 0 && (
              <p className="py-6 text-center text-sm text-slate-500">No accounts have been registered.</p>
            )}
          </div>
        </div>
        <div className="glass-card p-6">
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-5">Recent Activity</h2>
          {activity.length ? <ActivityFeed items={activity} /> : <p className="text-sm text-slate-500">No activity recorded yet.</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 glass-card p-6">
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">User Sign-ups</h2>
          <LineChart data={monthCounts(users)} height={180} color="#8b5cf6" />
        </div>
        <div className="glass-card p-5 border-l-4 border-amber-400">
          <h3 className="font-semibold text-sm">Pending Approvals</h3>
          <p className="text-sm text-slate-500 mt-2">
            {users.filter((user) => user.status === "Pending").length} candidate and recruiter accounts waiting for review.
          </p>
          <Link to="/users" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-600">
            Review users <FiArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
