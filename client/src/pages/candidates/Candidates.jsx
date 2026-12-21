import { motion } from "framer-motion";
import { FiUsers, FiSearch, FiFilter } from "react-icons/fi";
import Avatar from "../../components/common/Avatar";
import Badge from "../../components/common/Badge";

const candidates = [
  {
    id: 1,
    name: "Sarah Ahmed",
    role: "React Developer",
    email: "sarah@example.com",
    match: 96,
    skills: ["React", "Node.js", "TypeScript"],
    location: "Karachi, PK",
    color: "emerald",
  },
  {
    id: 2,
    name: "Usman Tariq",
    role: "ML Engineer",
    email: "usman@example.com",
    match: 93,
    skills: ["Python", "TensorFlow", "AWS"],
    location: "Lahore, PK",
    color: "primary",
  },
  {
    id: 3,
    name: "Fatima Khan",
    role: "UI/UX Designer",
    email: "fatima@example.com",
    match: 91,
    skills: ["Figma", "Tailwind", "Prototyping"],
    location: "Islamabad, PK",
    color: "purple",
  },
  {
    id: 4,
    name: "Bilal Hassan",
    role: "DevOps Engineer",
    email: "bilal@example.com",
    match: 87,
    skills: ["Docker", "Kubernetes", "CI/CD"],
    location: "Remote",
    color: "amber",
  },
  {
    id: 5,
    name: "Ayesha Malik",
    role: "Backend Developer",
    email: "ayesha@example.com",
    match: 89,
    skills: ["Node.js", "PostgreSQL", "Redis"],
    location: "Karachi, PK",
    color: "emerald",
  },
  {
    id: 6,
    name: "Hassan Raza",
    role: "Mobile Developer",
    email: "hassan@example.com",
    match: 84,
    skills: ["Flutter", "Firebase", "Dart"],
    location: "Lahore, PK",
    color: "primary",
  },
];

const Candidates = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Candidates</h1>
          <p className="text-slate-500 mt-1">
            AI-ranked candidates matching your job requirements
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2.5 rounded-xl bg-slate-100 hover:bg-primary-50 text-slate-600 hover:text-primary-600 transition-all">
            <FiSearch className="text-lg" />
          </button>
          <button className="p-2.5 rounded-xl bg-slate-100 hover:bg-primary-50 text-slate-600 hover:text-primary-600 transition-all">
            <FiFilter className="text-lg" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {candidates.map((candidate, index) => (
          <motion.div
            key={candidate.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            className="glass-card p-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-start gap-3 mb-4">
              <Avatar name={candidate.name} size="lg" />
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-slate-800 truncate">
                  {candidate.name}
                </h3>
                <p className="text-sm text-slate-500 truncate">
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
              {candidate.skills.map((skill) => (
                <Badge key={skill} color={candidate.color}>
                  {skill}
                </Badge>
              ))}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
              <span className="text-slate-500">{candidate.location}</span>
              <span className="font-semibold text-primary-600 hover:text-primary-700">
                View Profile →
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Candidates;