import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiUsers, FiSearch, FiMapPin } from "react-icons/fi";
import Avatar from "../../components/common/Avatar";
import Badge from "../../components/common/Badge";
import { apiRequest } from "../../utils/api";
import { rankCandidatesForJob } from "../../utils/matchingAlgorithm";

const Candidates = () => {
  const [search, setSearch] = useState("");
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([
      apiRequest("/api/users?role=candidate"),
      apiRequest("/api/jobs"),
    ])
      .then(([{ users }, { jobs }]) => {
        if (!active) return;
        const candidatesWithIds = users.map((candidate) => ({
          ...candidate,
          id: candidate._id,
          role: candidate.title || "Candidate",
        }));
        const primaryJob = jobs[0];
        setCandidates(
          primaryJob
            ? rankCandidatesForJob(candidatesWithIds, primaryJob).map(
                ({ candidate, match }) => ({ ...candidate, match: match.total })
              )
            : candidatesWithIds.map((candidate) => ({ ...candidate, match: 0 }))
        );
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

  const filtered = useMemo(() => {
    const query = search.toLowerCase();
    return candidates.filter(
      (candidate) =>
        !query ||
        candidate.name.toLowerCase().includes(query) ||
        candidate.role.toLowerCase().includes(query) ||
        candidate.skills?.some((skill) => skill.toLowerCase().includes(query))
    );
  }, [candidates, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
            Candidates
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            AI-ranked candidates matching your job requirements
          </p>
        </div>
      </div>

      <div className="glass-card p-4">
        <div className="relative">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, role, or skill..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-dark-800 
                       border border-slate-200 dark:border-dark-700 outline-none text-sm
                       focus:border-primary-400 focus:ring-2 focus:ring-primary-100
                       dark:focus:border-primary-500 dark:focus:ring-primary-500/20
                       text-slate-800 dark:text-slate-100"
          />
        </div>
      </div>

      {error && <div className="glass-card p-4 text-sm text-red-600">{error}</div>}
      {loading ? (
        <div className="glass-card p-12 text-center">Loading candidates...</div>
      ) : filtered.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-dark-800 flex items-center justify-center mx-auto mb-4">
            <FiUsers className="text-slate-400 text-2xl" />
          </div>
          <p className="font-semibold text-slate-800 dark:text-slate-100">
            No candidates found
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Try a different search
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((candidate, index) => (
            <Link
              key={candidate.id}
              to={`/candidates/${candidate.id}`}
              className="block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="glass-card h-full p-5 hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              <div className="flex items-start gap-3 mb-4">
                <Avatar name={candidate.name} size="lg" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-slate-800 dark:text-slate-100 truncate">
                    {candidate.name}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
                    {candidate.role}
                  </p>
                  <p className="text-xs text-slate-400 truncate mt-0.5">
                    {candidate.email}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-primary-600">
                    {candidate.match}%
                  </div>
                  <p className="text-[10px] text-slate-400">Match</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-3">
                {(candidate.skills || []).slice(0, 5).map((skill) => (
                  <Badge key={skill} color="primary">
                    {skill}
                  </Badge>
                ))}
                {candidate.skills?.length > 5 && (
                  <Badge color="primary">+{candidate.skills.length - 5}</Badge>
                )}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-dark-700 text-xs">
                <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <FiMapPin className="text-xs" />
                  {candidate.location || "Location not provided"}
                </span>
                <span className="font-semibold text-primary-600 dark:text-primary-400">
                  View Profile
                </span>
              </div>
            </motion.div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Candidates;