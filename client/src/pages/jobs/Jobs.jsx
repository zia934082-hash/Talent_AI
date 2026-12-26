import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiBriefcase,
  FiSearch,
  FiPlus,
  FiMapPin,
  FiClock,
  FiMoreVertical,
  FiEye,
  FiEdit3,
  FiTrash2,
  FiX,
  FiAlertTriangle,
  FiDollarSign,
  FiCheckCircle,
} from "react-icons/fi";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import { apiRequest } from "../../utils/api";

const statusColor = {
  Active: "success",
  Closing: "warning",
  Closed: "danger",
};

const typeColor = {
  "Full-time": "primary",
  "Part-time": "amber",
  Contract: "purple",
  Internship: "info",
};

const Jobs = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [allJobs, setAllJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openMenuId, setOpenMenuId] = useState(null);
  const menuRef = useRef(null);

  const [jobToDelete, setJobToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    apiRequest("/api/jobs")
      .then(({ jobs: results }) => {
        if (active) {
          setAllJobs(
            results.map((job) => ({
              ...job,
              id: job._id,
              postedBy: job.postedBy?.name || "Recruiter",
              postedAt: new Date(job.createdAt).toLocaleDateString(),
            }))
          );
          setError("");
        }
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
  }, [location.key]);

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const jobs = allJobs.filter((j) => {
    const matchesSearch =
      !search ||
      j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.company.toLowerCase().includes(search.toLowerCase()) ||
      j.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));

    const matchesStatus = statusFilter === "all" || j.status === statusFilter;
    const matchesType = typeFilter === "all" || j.type === typeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  const stats = {
    total: allJobs.length,
    active: allJobs.filter((j) => j.status === "Active").length,
    closing: allJobs.filter((j) => j.status === "Closing").length,
    remote: allJobs.filter((j) => j.location === "Remote").length,
  };

  const handleDelete = async () => {
    if (!jobToDelete) return;
    setDeleting(true);
    try {
      await apiRequest(`/api/jobs/${jobToDelete.id}`, { method: "DELETE" });
      setAllJobs((current) => current.filter((job) => job.id !== jobToDelete.id));
      setJobToDelete(null);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
            Jobs
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Browse and manage all job postings
          </p>
        </div>
        <Button icon={<FiPlus />} onClick={() => navigate("/jobs/add")}>
          Post New Job
        </Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatMini label="Total Jobs" value={stats.total} icon={FiBriefcase} color="primary" />
        <StatMini label="Active" value={stats.active} icon={FiCheckCircle} color="emerald" />
        <StatMini label="Closing Soon" value={stats.closing} icon={FiClock} color="amber" />
        <StatMini label="Remote" value={stats.remote} icon={FiMapPin} color="purple" />
      </div>

      <div className="glass-card p-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title, company, or skill..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-dark-800 
                         border border-slate-200 dark:border-dark-700 outline-none text-sm
                         focus:border-primary-400 focus:ring-2 focus:ring-primary-100
                         dark:focus:border-primary-500 dark:focus:ring-primary-500/20
                         text-slate-800 dark:text-slate-100"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-dark-800 
                       border border-slate-200 dark:border-dark-700 outline-none text-sm
                       text-slate-800 dark:text-slate-100 min-w-[140px]"
          >
            <option value="all">All Status</option>
            <option value="Active">Active</option>
            <option value="Closing">Closing</option>
            <option value="Closed">Closed</option>
          </select>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-dark-800 
                       border border-slate-200 dark:border-dark-700 outline-none text-sm
                       text-slate-800 dark:text-slate-100 min-w-[140px]"
          >
            <option value="all">All Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="glass-card p-4 text-sm text-red-600 dark:text-red-400">
          {error}
        </div>
      )}

      {loading ? (
        <div className="glass-card p-12 text-center text-sm text-slate-500">
          Loading jobs...
        </div>
      ) : jobs.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-dark-800 flex items-center justify-center mx-auto mb-4">
            <FiBriefcase className="text-slate-400 text-2xl" />
          </div>
          <p className="font-semibold text-slate-800 dark:text-slate-100">
            No jobs found
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Try adjusting your search or filters
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {jobs.map((job, i) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="glass-card p-5 hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center flex-shrink-0">
                    <FiBriefcase className="text-white text-xl" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-slate-800 dark:text-slate-100 truncate">
                      {job.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
                      {job.company}
                    </p>
                  </div>
                </div>

                <div
                  className="relative flex-shrink-0"
                  ref={openMenuId === job.id ? menuRef : null}
                >
                  <button
                    onClick={() =>
                      setOpenMenuId(openMenuId === job.id ? null : job.id)
                    }
                    className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 
                               dark:hover:bg-dark-700 transition-colors"
                  >
                    <FiMoreVertical />
                  </button>

                  <AnimatePresence>
                    {openMenuId === job.id && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -5 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -5 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-full mt-1 w-40 bg-white 
                                   dark:bg-dark-800 border border-slate-200 
                                   dark:border-dark-700 rounded-xl shadow-xl 
                                   overflow-hidden z-20"
                      >
                        <MenuItem
                          icon={FiEye}
                          label="View"
                          onClick={() => {
                            setOpenMenuId(null);
                            navigate(`/jobs/${job.id}`);
                          }}
                        />
                        <MenuItem
                          icon={FiEdit3}
                          label="Edit"
                          onClick={() => {
                            setOpenMenuId(null);
                            navigate(`/jobs/${job.id}/edit`);
                          }}
                        />
                        <MenuItem
                          icon={FiTrash2}
                          label="Delete"
                          danger
                          onClick={() => {
                            setOpenMenuId(null);
                            setJobToDelete(job);
                          }}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge color={statusColor[job.status]}>{job.status}</Badge>
                <Badge color={typeColor[job.type]}>{job.type}</Badge>
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mb-3">
                <span className="flex items-center gap-1">
                  <FiMapPin /> {job.location}
                </span>
                <span className="flex items-center gap-1">
                  <FiClock /> {job.postedAt}
                </span>
              </div>

              {job.skills.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {job.skills.slice(0, 4).map((s) => (
                    <span
                      key={s}
                      className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 
                                 dark:bg-dark-700 text-slate-600 dark:text-slate-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-dark-700">
                <span className="flex items-center gap-1 text-sm font-semibold text-slate-700 dark:text-slate-300">
                  <FiDollarSign className="text-xs" />
                  {job.salary || "Negotiable"}
                </span>
                <div className="flex items-center gap-2">
                  <div className="w-12 h-1.5 bg-slate-200 dark:bg-dark-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"
                      style={{ width: `${job.match}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-primary-600 dark:text-primary-400">
                    {job.match}%
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {jobToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !deleting && setJobToDelete(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md bg-white dark:bg-dark-800 rounded-2xl 
                         shadow-2xl p-6"
            >
              <button
                onClick={() => !deleting && setJobToDelete(null)}
                className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 
                           hover:bg-slate-100 dark:hover:bg-dark-700"
              >
                <FiX />
              </button>

              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-500/20 
                                flex items-center justify-center mb-4">
                  <FiAlertTriangle className="text-red-600 dark:text-red-400 text-2xl" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-1">
                  Delete Job?
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                  Are you sure you want to delete{" "}
                  <strong className="text-slate-800 dark:text-slate-100">
                    {jobToDelete.title}
                  </strong>
                  ? This action cannot be undone.
                </p>
                <div className="flex gap-3 w-full">
                  <Button
                    variant="secondary"
                    className="flex-1"
                    onClick={() => setJobToDelete(null)}
                    disabled={deleting}
                  >
                    Cancel
                  </Button>
                  <Button
                    className="flex-1 !bg-red-500 !from-red-500 !to-red-600 hover:!from-red-600 hover:!to-red-700"
                    onClick={handleDelete}
                    disabled={deleting}
                    icon={<FiTrash2 />}
                  >
                    {deleting ? "Deleting..." : "Delete"}
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const StatMini = ({ label, value, icon: Icon, color }) => {
  const colorMap = {
    primary: "from-primary-500 to-primary-600",
    emerald: "from-emerald-500 to-emerald-600",
    purple: "from-purple-500 to-purple-600",
    amber: "from-amber-500 to-amber-600",
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-5"
    >
      <div className="flex items-center gap-3">
        <div
          className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colorMap[color]} 
                      flex items-center justify-center flex-shrink-0`}
        >
          <Icon className="text-white text-lg" />
        </div>
        <div>
          <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">
            {value}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
        </div>
      </div>
    </motion.div>
  );
};

const MenuItem = ({ icon: Icon, label, onClick, danger = false }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium 
                transition-colors text-left
                ${
                  danger
                    ? "text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10"
                    : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-dark-700"
                }`}
  >
    <Icon className="text-base" />
    {label}
  </button>
);

export default Jobs;