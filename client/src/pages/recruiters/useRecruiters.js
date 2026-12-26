import { useEffect, useMemo, useState } from "react";
import { apiRequest } from "../../utils/api";

const useRecruiters = () => {
  const [allRecruiters, setAllRecruiters] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [refreshKey, setRefreshKey] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    apiRequest("/api/users?role=recruiter")
      .then(({ users }) => {
        if (active) {
          setAllRecruiters(users.map((user) => ({ ...user, id: user._id })));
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

  const recruiters = useMemo(
    () =>
      allRecruiters.filter((recruiter) => {
        const query = search.toLowerCase();
        const matchesSearch =
          !query ||
          recruiter.name.toLowerCase().includes(query) ||
          recruiter.email.toLowerCase().includes(query) ||
          recruiter.company.toLowerCase().includes(query);
        const matchesStatus =
          statusFilter === "all" || recruiter.status === statusFilter;
        return matchesSearch && matchesStatus;
      }),
    [allRecruiters, search, statusFilter]
  );

  const stats = useMemo(
    () => ({
      total: allRecruiters.length,
      verified: allRecruiters.filter((r) => r.status === "Verified").length,
      pending: allRecruiters.filter((r) => r.status === "Pending").length,
      totalHires: allRecruiters.reduce((sum, recruiter) => sum + recruiter.hires, 0),
    }),
    [allRecruiters]
  );

  const refresh = () => setRefreshKey((key) => key + 1);
  return {
    recruiters,
    stats,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    loading,
    error,
    refresh,
  };
};

export default useRecruiters;
