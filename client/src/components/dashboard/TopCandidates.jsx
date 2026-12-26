import { useEffect, useState } from "react";
import { FiAward } from "react-icons/fi";
import { motion } from "framer-motion";
import Avatar from "../common/Avatar";
import Badge from "../common/Badge";
import { apiRequest } from "../../utils/api";
import { rankCandidatesForJob } from "../../utils/matchingAlgorithm";

const TopCandidates = () => {
  const [candidates, setCandidates] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([
      apiRequest("/api/users?role=candidate"),
      apiRequest("/api/jobs"),
    ])
      .then(([{ users }, { jobs }]) => {
        if (!active) return;
        const records = users.map((user) => ({ ...user, id: user._id }));
        const ranked = jobs[0]
          ? rankCandidatesForJob(records, jobs[0]).slice(0, 4)
          : records.slice(0, 4).map((candidate) => ({
              candidate,
              match: { total: 0 },
            }));
        setCandidates(ranked);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-2 mb-6">
        <FiAward className="text-accent-500 text-xl" />
        <div>
          <h2 className="text-lg font-bold text-slate-800">Top Candidates</h2>
          <p className="text-sm text-slate-500">Ranked against recent jobs</p>
        </div>
      </div>
      <div className="space-y-3">
        {candidates.map(({ candidate, match }, index) => (
          <motion.div
            key={candidate.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-all duration-300"
          >
            <Avatar name={candidate.name} size="lg" />
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-slate-800 truncate">
                {candidate.name}
              </h3>
              <p className="text-sm text-slate-500 truncate">
                {candidate.title || "Candidate"}
              </p>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {(candidate.skills || []).slice(0, 3).map((skill) => (
                  <Badge key={skill} color="primary">{skill}</Badge>
                ))}
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary-600">
                {match.total}%
              </div>
              <p className="text-xs text-slate-400">Match</p>
            </div>
          </motion.div>
        ))}
        {error && <p className="text-sm text-red-600">{error}</p>}
        {!error && candidates.length === 0 && (
          <p className="text-sm text-slate-500">No candidates have registered yet.</p>
        )}
      </div>
    </div>
  );
};

export default TopCandidates;
