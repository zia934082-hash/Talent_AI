import { FiAward } from "react-icons/fi";
import { motion } from "framer-motion";
import Avatar from "../common/Avatar";
import Badge from "../common/Badge";

const candidates = [
  {
    id: 1,
    name: "Sarah Ahmed",
    role: "React Developer",
    match: 96,
    skills: ["React", "Node.js", "TypeScript"],
    color: "emerald",
  },
  {
    id: 2,
    name: "Usman Tariq",
    role: "ML Engineer",
    match: 93,
    skills: ["Python", "TensorFlow", "AWS"],
    color: "primary",
  },
  {
    id: 3,
    name: "Fatima Khan",
    role: "UI/UX Designer",
    match: 91,
    skills: ["Figma", "Tailwind", "Prototyping"],
    color: "purple",
  },
  {
    id: 4,
    name: "Bilal Hassan",
    role: "DevOps Engineer",
    match: 87,
    skills: ["Docker", "Kubernetes", "CI/CD"],
    color: "amber",
  },
];

const TopCandidates = () => {
  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <FiAward className="text-accent-500 text-xl" />
          <div>
            <h2 className="text-lg font-bold text-slate-800">Top Candidates</h2>
            <p className="text-sm text-slate-500">AI-ranked for your jobs</p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {candidates.map((candidate, index) => (
          <motion.div
            key={candidate.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 
                       transition-all duration-300 cursor-pointer"
          >
            <Avatar name={candidate.name} size="lg" />
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-slate-800 truncate">
                {candidate.name}
              </h3>
              <p className="text-sm text-slate-500 truncate">{candidate.role}</p>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {candidate.skills.map((skill) => (
                  <Badge key={skill} color={candidate.color}>
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary-600">
                {candidate.match}%
              </div>
              <p className="text-xs text-slate-400">Match</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TopCandidates;