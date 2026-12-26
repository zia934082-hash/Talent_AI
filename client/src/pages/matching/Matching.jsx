import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  FiTarget,
  FiZap,
  FiTrendingUp,
  FiBriefcase,
  FiUser,
  FiChevronDown,
} from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { ROLES } from "../../utils/roleConfig";
import {
  rankCandidatesForJob,
  rankJobsForCandidate,
  getMatchQuality,
} from "../../utils/matchingAlgorithm";
import { apiRequest } from "../../utils/api";
import Avatar from "../../components/common/Avatar";
import Badge from "../../components/common/Badge";
import MatchScoreBadge from "../../components/matching/MatchScoreBadge";
import MatchBreakdown from "../../components/matching/MatchBreakdown";

const Matching = () => {
  const { user } = useAuth();
  const role = user?.role || ROLES.CANDIDATE;

  const [jobs, setJobs] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState("");
  const [selectedCandidateId, setSelectedCandidateId] = useState(null);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const requests = [apiRequest("/api/jobs")];
    if (role !== ROLES.CANDIDATE) {
      requests.push(apiRequest("/api/users?role=candidate"));
    }

    Promise.all(requests)
      .then(([jobResult, candidateResult]) => {
        if (!active) return;
        const jobRecords = jobResult.jobs.map((job) => ({ ...job, id: job._id }));
        setJobs(jobRecords);
        setSelectedJobId((current) => current || jobRecords[0]?.id || "");
        setCandidates(
          (candidateResult?.users || []).map((candidate) => ({
            ...candidate,
            id: candidate._id,
          }))
        );
        setError("");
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
  }, [role]);

  const allCandidates = useMemo(
    () => candidates.filter((candidate) => candidate.skills?.length > 0),
    [candidates]
  );

  const selectedJob = jobs.find((job) => job.id === selectedJobId);

  // Rank candidates for the selected job
  const rankedCandidates = useMemo(() => {
    if (!selectedJob) return [];
    return rankCandidatesForJob(allCandidates, selectedJob).slice(0, 8);
  }, [selectedJob, allCandidates]);

  // Rank jobs for the current logged-in candidate
  const rankedJobs = useMemo(() => {
    if (role !== ROLES.CANDIDATE || !user?.skills?.length) return [];
    return rankJobsForCandidate(jobs, user).slice(0, 6);
  }, [role, user, jobs]);

  // Stats
  const stats = useMemo(() => {
    const matches = rankedCandidates.map((r) => r.match.total);
    const perfect = matches.filter((m) => m >= 90).length;
    const strong = matches.filter((m) => m >= 75 && m < 90).length;
    const good = matches.filter((m) => m >= 60 && m < 75).length;
    const avg = matches.length
      ? Math.round(matches.reduce((s, m) => s + m, 0) / matches.length)
      : 0;
    return { total: matches.length, perfect, strong, good, avg };
  }, [rankedCandidates]);

  // ═══════════════ CANDIDATE VIEW ═══════════════
  if (role === ROLES.CANDIDATE) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
            AI Matching
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Jobs ranked by how well they match your skills and profile
          </p>
        </div>

        {error && <div className="glass-card p-4 text-sm text-red-600">{error}</div>}
        {loading && <div className="glass-card p-8 text-center">Loading matches...</div>}

        {!user?.skills?.length ? (
          <div className="glass-card p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-amber-100 dark:bg-amber-500/20 flex items-center justify-center mx-auto mb-4">
              <FiUser className="text-amber-600 dark:text-amber-400 text-2xl" />
            </div>
            <h3 className="font-bold text-slate-800 dark:text-slate-100 text-lg mb-2">
              Add your skills to get AI matches
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Update your profile with skills, experience, and education to see personalized matches.
            </p>
          </div>
        ) : rankedJobs.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <p className="text-slate-500 dark:text-slate-400">No matching jobs found.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {rankedJobs.map(({ job, match }, i) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="glass-card p-5 hover:shadow-xl transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center flex-shrink-0">
                    <FiBriefcase className="text-white text-xl" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-bold text-slate-800 dark:text-slate-100 truncate">
                        {job.title}
                      </h3>
                      <Badge color="primary">{job.type}</Badge>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {job.company} · {job.location}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {job.skills?.map((s) => (
                        <span
                          key={s}
                          className="text-xs px-2 py-0.5 rounded-md bg-slate-100 dark:bg-dark-700 text-slate-600 dark:text-slate-300"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <MatchScoreBadge score={match.total} size="lg" showLabel={false} />
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {getMatchQuality(match.total).label}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() =>
                    selectedCandidateId === job.id
                      ? setSelectedCandidateId(null)
                      : setSelectedCandidateId(job.id)
                  }
                  className="mt-4 flex items-center gap-1 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 group"
                >
                  {selectedCandidateId === job.id ? "Hide" : "See"} breakdown
                  <FiChevronDown
                    className={`transition-transform ${
                      selectedCandidateId === job.id ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {selectedCandidateId === job.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    className="mt-4 pt-4 border-t border-slate-100 dark:border-dark-700 overflow-hidden"
                  >
                    <MatchBreakdown match={match} />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // ═══════════════ RECRUITER / ADMIN VIEW ═══════════════
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
          AI Matching
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Candidates ranked by fit for each job — powered by our AI engine
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatMini label="Total Candidates" value={stats.total} icon={FiUser} color="primary" />
        <StatMini label="Excellent (90%+)" value={stats.perfect} icon={FiZap} color="emerald" />
        <StatMini label="Strong (75-89%)" value={stats.strong} icon={FiTrendingUp} color="purple" />
        <StatMini label="Avg Match Score" value={`${stats.avg}%`} icon={FiTarget} color="amber" />
      </div>

      <div className="glass-card p-5">
        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
          Select a job to see top matches
        </label>
        <select
          value={selectedJobId}
          onChange={(e) => setSelectedJobId(e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-dark-800 
                     border-2 border-slate-200 dark:border-dark-700 outline-none text-sm
                     text-slate-800 dark:text-slate-100
                     focus:border-primary-400 focus:ring-2 focus:ring-primary-100"
        >
          {jobs.map((job) => (
            <option key={job.id} value={job.id}>
              {job.title} · {job.company}
            </option>
          ))}
        </select>
      </div>

      {error && <div className="glass-card p-4 text-sm text-red-600">{error}</div>}
      {loading && <div className="glass-card p-8 text-center">Loading matches...</div>}

      {selectedJob && (
        <div className="glass-card p-5">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center flex-shrink-0">
              <FiBriefcase className="text-white text-lg" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-slate-800 dark:text-slate-100">
                {selectedJob.title}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {selectedJob.company} · {selectedJob.location}
              </p>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {selectedJob.skills?.map((s) => (
                  <span
                    key={s}
                    className="text-xs px-2 py-0.5 rounded-md bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-sm">
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-dark-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">Experience</p>
              <p className="font-bold text-slate-800 dark:text-slate-100">
                {selectedJob.requiredExperience || 2}+ years
              </p>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-dark-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">Education</p>
              <p className="font-bold text-slate-800 dark:text-slate-100">
                {selectedJob.requiredEducation || "Any"}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-dark-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">Salary</p>
              <p className="font-bold text-slate-800 dark:text-slate-100">
                {selectedJob.salary || "Negotiable"}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {rankedCandidates.map(({ candidate, match }, i) => (
          <motion.div
            key={candidate.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="glass-card p-5 hover:shadow-xl transition-all"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <Avatar name={candidate.name} size="lg" />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="font-bold text-slate-800 dark:text-slate-100 truncate">
                    {candidate.name}
                  </h3>
                  <span className="text-xs text-slate-400">
                    #{i + 1}
                  </span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {candidate.title} · {candidate.location}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {candidate.skills?.slice(0, 4).map((s) => (
                    <span
                      key={s}
                      className="text-xs px-2 py-0.5 rounded-md bg-slate-100 dark:bg-dark-700 text-slate-600 dark:text-slate-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-right flex-shrink-0">
                <MatchScoreBadge score={match.total} size="lg" showLabel={false} />
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {getMatchQuality(match.total).label}
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowBreakdown(showBreakdown === candidate.id ? null : candidate.id)}
              className="mt-4 flex items-center gap-1 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 group"
            >
              {showBreakdown === candidate.id ? "Hide" : "See"} breakdown
              <FiChevronDown
                className={`transition-transform ${
                  showBreakdown === candidate.id ? "rotate-180" : ""
                }`}
              />
            </button>

            {showBreakdown === candidate.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                className="mt-4 pt-4 border-t border-slate-100 dark:border-dark-700 overflow-hidden"
              >
                <MatchBreakdown match={match} />
              </motion.div>
            )}
          </motion.div>
        ))}

        {rankedCandidates.length === 0 && (
          <div className="glass-card p-12 text-center">
            <p className="text-slate-500 dark:text-slate-400">
              No candidates with skills found. Add skills to candidate profiles.
            </p>
          </div>
        )}
      </div>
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

export default Matching;