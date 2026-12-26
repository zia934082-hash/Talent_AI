import { useCallback, useEffect, useMemo, useState } from "react";
import { apiRequest } from "../../utils/api";

const useUsers = () => {
  const [allUsers, setAllUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [refreshKey, setRefreshKey] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    apiRequest("/api/users")
      .then(({ users: results }) => {
        if (active) {
          setAllUsers(
            results.map((user) => ({
              ...user,
              id: user._id,
              role: user.role[0].toUpperCase() + user.role.slice(1),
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
  }, [refreshKey]);

  const users = useMemo(() => {
    return allUsers.filter((u) => {
      const matchesSearch =
        !search ||
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase());

      const matchesRole =
        roleFilter === "all" ||
        u.role.toLowerCase() === roleFilter.toLowerCase();

      const matchesStatus =
        statusFilter === "all" ||
        u.status.toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [allUsers, search, roleFilter, statusFilter]);

  const stats = useMemo(() => {
    const total = allUsers.length;
    const active = allUsers.filter((u) => u.status === "Active").length;
    const candidates = allUsers.filter((u) => u.role === "Candidate").length;
    const recruiters = allUsers.filter((u) => u.role === "Recruiter").length;
    return { total, active, candidates, recruiters };
  }, [allUsers]);

  const deleteUser = async (id) => {
    await apiRequest(`/api/users/${id}`, { method: "DELETE" });
    setRefreshKey((k) => k + 1);
    return true;
  };

  const updateUser = async (id, data) => {
    const { user: updated } = await apiRequest(`/api/users/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
    setRefreshKey((k) => k + 1);
    return updated;
  };

  const refresh = useCallback(() => setRefreshKey((k) => k + 1), []);

  return {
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
  };
};

export default useUsers;