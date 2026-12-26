import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiBriefcase,
  FiSearch,
  FiCheckCircle,
  FiClock,
  FiUserPlus,
  FiMoreVertical,
  FiStar,
  FiAward,
  FiEye,
  FiEdit3,
  FiTrash2,
  FiX,
  FiAlertTriangle,
} from "react-icons/fi";
import Avatar from "../../components/common/Avatar";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import { apiRequest } from "../../utils/api";

const statusColor = {
  Verified: "success",
  Pending: "warning",
  Suspended: "danger",
};

const Recruiters = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [allRecruiters, setAllRecruiters] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openMenuId, setOpenMenuId] = useState(null);
  const menuRef = useRef(null);

  const [recruiterToDelete, setRecruiterToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    apiRequest("/api/users?role=recruiter")
      .then(({ users }) => {
        if (active) {
          setAllRecruiters(
            users.map((user) => ({
              ...user,
              id: user._id,
              jobsPosted: user.jobsPosted || 0,
              joined: new Date(user.createdAt).toLocaleDateString(),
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
  }, [location.key, refreshKey]);

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const recruiters = allRecruiters.filter((r) => {
    const matchesSearch =
      !search ||
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.email.toLowerCase().includes(search.toLowerCase()) ||
      r.company.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      r.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: allRecruiters.length,
    verified: allRecruiters.filter((r) => r.status === "Verified").length,
    pending: allRecruiters.filter((r) => r.status === "Pending").length,
    totalHires: allRecruiters.reduce((s, r) => s + (r.hires || 0), 0),
  };

  const updateRecruiterStatus = async (id, status) => {
    try {
      await apiRequest(`/api/users/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setRefreshKey((key) => key + 1);
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  const handleDelete = async () => {
    if (!recruiterToDelete) return;
    setDeleting(true);
    try {
      await apiRequest(`/api/users/${recruiterToDelete.id}`, { method: "DELETE" });
      setRefreshKey((key) => key + 1);
      setRecruiterToDelete(null);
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
            Recruiters
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Manage recruiter accounts and verifications
          </p>
        </div>
        <Button
          icon={<FiUserPlus />}
          onClick={() => navigate("/recruiters/add")}
        >
          Add Recruiter
        </Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatMini label="Total Recruiters" value={stats.total} icon={FiBriefcase} color="emerald" />
        <StatMini label="Verified" value={stats.verified} icon={FiCheckCircle} color="primary" />
        <StatMini label="Pending" value={stats.pending} icon={FiClock} color="amber" />
        <StatMini label="Total Hires" value={stats.totalHires} icon={FiAward} color="purple" />
      </div>

      <div className="glass-card p-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, or company..."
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
            <option value="Verified">Verified</option>
            <option value="Pending">Pending</option>
            <option value="Suspended">Suspended</option>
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
          Loading recruiters...
        </div>
      ) : recruiters.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-dark-800 flex items-center justify-center mx-auto mb-4">
            <FiBriefcase className="text-slate-400 text-2xl" />
          </div>
          <p className="font-semibold text-slate-800 dark:text-slate-100">
            No recruiters found
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Try adjusting your search or filters
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {recruiters.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="glass-card p-5 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer"
              role="link"
              tabIndex={0}
              aria-label={`View ${r.name}'s recruiter profile`}
              onClick={(event) => {
                if (!event.target.closest("button")) {
                  navigate(`/recruiters/${r.id}`);
                }
              }}
              onKeyDown={(event) => {
                if (
                  (event.key === "Enter" || event.key === " ") &&
                  event.target === event.currentTarget
                ) {
                  event.preventDefault();
                  navigate(`/recruiters/${r.id}`);
                }
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3 min-w-0">
                  <Avatar name={r.name} size="lg" />
                  <div className="min-w-0">
                    <h3 className="font-bold text-slate-800 dark:text-slate-100 truncate">
                      {r.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {r.email}
                    </p>
                  </div>
                </div>

                <div
                  className="relative flex-shrink-0"
                  ref={openMenuId === r.id ? menuRef : null}
                >
                  <button
                    onClick={() =>
                      setOpenMenuId(openMenuId === r.id ? null : r.id)
                    }
                    className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 
                               dark:hover:bg-dark-700 transition-colors"
                  >
                    <FiMoreVertical />
                  </button>

                  <AnimatePresence>
                    {openMenuId === r.id && (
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
                            navigate(`/recruiters/${r.id}`);
                          }}
                        />
                        <MenuItem
                          icon={FiEdit3}
                          label="Edit"
                          onClick={() => {
                            setOpenMenuId(null);
                            navigate(`/recruiters/${r.id}/edit`);
                          }}
                        />
                        <MenuItem
                          icon={FiTrash2}
                          label="Delete"
                          danger
                          onClick={() => {
                            setOpenMenuId(null);
                            setRecruiterToDelete(r);
                          }}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <FiBriefcase className="text-slate-400 text-sm" />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  {r.company}
                </span>
                <Badge color={statusColor[r.status]}>{r.status}</Badge>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-4">
                <Metric label="Jobs" value={r.jobsPosted || 0} />
                <Metric label="Hires" value={r.hires || 0} />
                <Metric
                  label="Rating"
                  value={
                    r.rating > 0 ? (
                      <span className="flex items-center gap-1 justify-center">
                        <FiStar className="text-amber-400 text-xs" />
                        {r.rating}
                      </span>
                    ) : (
                      "—"
                    )
                  }
                />
              </div>

              <div className="text-xs text-slate-400 mb-3">
                {r.location} · Joined {r.joined}
              </div>

              <div className="flex gap-2 pt-3 border-t border-slate-100 dark:border-dark-700">
                {r.status === "Pending" ? (
                  <>
                    <Button
                      size="sm"
                      className="flex-1"
                      onClick={() => updateRecruiterStatus(r.id, "Verified")}
                    >
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="flex-1"
                      onClick={() => setRecruiterToDelete(r)}
                    >
                      Reject
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="flex-1"
                      onClick={() => navigate(`/recruiters/${r.id}`)}
                    >
                      View Profile
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => updateRecruiterStatus(r.id, "Suspended")}
                    >
                      Suspend
                    </Button>
                  </>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {recruiterToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !deleting && setRecruiterToDelete(null)}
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
                onClick={() => !deleting && setRecruiterToDelete(null)}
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
                  Delete Recruiter?
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                  Are you sure you want to delete{" "}
                  <strong className="text-slate-800 dark:text-slate-100">
                    {recruiterToDelete.name}
                  </strong>
                  ? This action cannot be undone.
                </p>

                <div className="flex gap-3 w-full">
                  <Button
                    variant="secondary"
                    className="flex-1"
                    onClick={() => setRecruiterToDelete(null)}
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

const Metric = ({ label, value }) => (
  <div className="p-2 rounded-lg bg-slate-50 dark:bg-dark-800 text-center">
    <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{value}</p>
    <p className="text-[10px] text-slate-400 mt-0.5">{label}</p>
  </div>
);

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

export default Recruiters;