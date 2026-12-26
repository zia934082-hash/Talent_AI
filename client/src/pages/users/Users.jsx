import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiUsers,
  FiSearch,
  FiMoreVertical,
  FiUserPlus,
  FiUserCheck,
  FiBriefcase,
  FiCheckCircle,
  FiUserX,
  FiEdit3,
  FiTrash2,
  FiEye,
  FiX,
  FiAlertTriangle,
} from "react-icons/fi";
import Avatar from "../../components/common/Avatar";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import useUsers from "./useUsers";

const roleColor = { Candidate: "primary", Recruiter: "emerald", Admin: "purple" };
const statusColor = {
  Active: "success",
  Verified: "success",
  Pending: "warning",
  Suspended: "danger",
};

const Users = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    users,
    stats,
    loading,
    error,
    search,
    setSearch,
    roleFilter,
    setRoleFilter,
    statusFilter,
    setStatusFilter,
    deleteUser,
    updateUser,
    refresh,
  } = useUsers();

  useEffect(() => {
    refresh();
  }, [location.key, refresh]);

  const [openMenuId, setOpenMenuId] = useState(null);
  const menuRef = useRef(null);

  const [userToDelete, setUserToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [approvingUserId, setApprovingUserId] = useState(null);
  const [actionError, setActionError] = useState("");

  const handleApprove = async (user) => {
    setApprovingUserId(user.id);
    setActionError("");
    try {
      await updateUser(user.id, {
        status: user.role === "Recruiter" ? "Verified" : "Active",
      });
    } catch (error) {
      setActionError(error.message);
    } finally {
      setApprovingUserId(null);
    }
  };

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleDelete = async () => {
    if (!userToDelete) return;
    setDeleting(true);
    await deleteUser(userToDelete.id);
    setDeleting(false);
    setUserToDelete(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
            Users Management
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Manage all platform users — candidates, recruiters, and admins
          </p>
        </div>
        <Button
          icon={<FiUserPlus />}
          onClick={() => navigate("/users/choose-type")}
        >
          Add User
        </Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatMini label="Total Users" value={stats.total} icon={FiUsers} color="primary" />
        <StatMini label="Active" value={stats.active} icon={FiUserCheck} color="emerald" />
        <StatMini label="Candidates" value={stats.candidates} icon={FiUsers} color="purple" />
        <StatMini label="Recruiters" value={stats.recruiters} icon={FiBriefcase} color="amber" />
      </div>

      <div className="glass-card p-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or email..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-dark-800 
                         border border-slate-200 dark:border-dark-700 outline-none text-sm
                         focus:border-primary-400 focus:ring-2 focus:ring-primary-100
                         dark:focus:border-primary-500 dark:focus:ring-primary-500/20
                         text-slate-800 dark:text-slate-100"
            />
          </div>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-dark-800 
                       border border-slate-200 dark:border-dark-700 outline-none text-sm
                       text-slate-800 dark:text-slate-100 min-w-[140px]"
          >
            <option value="all">All Roles</option>
            <option value="Candidate">Candidates</option>
            <option value="Recruiter">Recruiters</option>
            <option value="Admin">Admins</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-dark-800 
                       border border-slate-200 dark:border-dark-700 outline-none text-sm
                       text-slate-800 dark:text-slate-100 min-w-[140px]"
          >
            <option value="all">All Status</option>
            <option value="Active">Active</option>
            <option value="Verified">Verified</option>
            <option value="Pending">Pending</option>
            <option value="Suspended">Suspended</option>
          </select>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        {actionError ? (
          <div className="p-4 text-sm text-red-600 dark:text-red-400">{actionError}</div>
        ) : error ? (
          <div className="p-6 text-sm text-red-600 dark:text-red-400">{error}</div>
        ) : loading ? (
          <div className="p-12 text-center text-sm text-slate-500">Loading users...</div>
        ) : users.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-dark-800 flex items-center justify-center mx-auto mb-4">
              <FiUserX className="text-slate-400 text-2xl" />
            </div>
            <p className="font-semibold text-slate-800 dark:text-slate-100">
              No users found
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 dark:bg-dark-800">
                <tr className="text-left text-xs uppercase text-slate-400 dark:text-slate-500">
                  <th className="p-4 font-semibold">User</th>
                  <th className="p-4 font-semibold">Role</th>
                  <th className="p-4 font-semibold hidden md:table-cell">Location</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold hidden sm:table-cell">Joined</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u, i) => (
                  <motion.tr
                    key={u.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="border-t border-slate-100 dark:border-dark-700 
                               hover:bg-slate-50 dark:hover:bg-dark-800/50 transition-colors"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <Avatar name={u.name} size="md" />
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-800 dark:text-slate-100 truncate">
                            {u.name}
                          </p>
                          <p className="text-xs text-slate-400 truncate">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge color={roleColor[u.role]}>{u.role}</Badge>
                    </td>
                    <td className="p-4 text-xs text-slate-500 dark:text-slate-400 hidden md:table-cell">
                      {u.location}
                    </td>
                    <td className="p-4">
                      <Badge color={statusColor[u.status]}>{u.status}</Badge>
                    </td>
                    <td className="p-4 text-xs text-slate-500 dark:text-slate-400 hidden sm:table-cell">
                      {u.joined}
                    </td>
                    <td className="p-4 text-right">
                      <div
                        className="relative inline-block"
                        ref={openMenuId === u.id ? menuRef : null}
                      >
                        <button
                          onClick={() =>
                            setOpenMenuId(openMenuId === u.id ? null : u.id)
                          }
                          className="p-2 rounded-lg text-slate-400 hover:bg-slate-100 
                                     dark:hover:bg-dark-700 transition-colors"
                        >
                          <FiMoreVertical />
                        </button>

                        <AnimatePresence>
                          {openMenuId === u.id && (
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
                                  navigate(`/users/${u.id}`);
                                }}
                              />
                              <MenuItem
                                icon={FiEdit3}
                                label="Edit"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  navigate(`/users/${u.id}/edit`);
                                }}
                              />
                              {u.status === "Pending" && (
                                <MenuItem
                                  icon={FiCheckCircle}
                                  label={
                                    approvingUserId === u.id
                                      ? "Approving..."
                                      : "Approve"
                                  }
                                  onClick={() => {
                                    setOpenMenuId(null);
                                    handleApprove(u);
                                  }}
                                />
                              )}
                              <MenuItem
                                icon={FiTrash2}
                                label="Delete"
                                danger
                                onClick={() => {
                                  setOpenMenuId(null);
                                  setUserToDelete(u);
                                }}
                              />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AnimatePresence>
        {userToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !deleting && setUserToDelete(null)}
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
                onClick={() => !deleting && setUserToDelete(null)}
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
                  Delete User?
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                  Are you sure you want to delete{" "}
                  <strong className="text-slate-800 dark:text-slate-100">
                    {userToDelete.name}
                  </strong>
                  ? This action cannot be undone.
                </p>

                <div className="flex gap-3 w-full">
                  <Button
                    variant="secondary"
                    className="flex-1"
                    onClick={() => setUserToDelete(null)}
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

export default Users;