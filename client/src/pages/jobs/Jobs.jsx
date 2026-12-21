import { motion } from "framer-motion";
import { FiBriefcase, FiPlus, FiMapPin, FiClock } from "react-icons/fi";
import Button from "../../components/common/Button";
import Badge from "../../components/common/Badge";

const jobs = [
  {
    id: 1,
    title: "Senior React Developer",
    company: "TechCorp Inc.",
    location: "Remote",
    type: "Full-time",
    salary: "$80k - $120k",
    match: 95,
    posted: "2h ago",
    status: "Active",
  },
  {
    id: 2,
    title: "ML Engineer",
    company: "DataFlow AI",
    location: "Karachi, PK",
    type: "Full-time",
    salary: "$70k - $100k",
    match: 88,
    posted: "1d ago",
    status: "Active",
  },
  {
    id: 3,
    title: "UI/UX Designer",
    company: "Creative Studio",
    location: "Lahore, PK",
    type: "Contract",
    salary: "$40k - $60k",
    match: 92,
    posted: "3d ago",
    status: "Active",
  },
  {
    id: 4,
    title: "DevOps Engineer",
    company: "CloudNine",
    location: "Remote",
    type: "Full-time",
    salary: "$90k - $130k",
    match: 78,
    posted: "5d ago",
    status: "Closing",
  },
  {
    id: 5,
    title: "Backend Developer",
    company: "FinTech Solutions",
    location: "Islamabad, PK",
    type: "Full-time",
    salary: "$60k - $90k",
    match: 85,
    posted: "1w ago",
    status: "Active",
  },
  {
    id: 6,
    title: "Mobile Developer (Flutter)",
    company: "AppWorks",
    location: "Remote",
    type: "Contract",
    salary: "$50k - $75k",
    match: 82,
    posted: "1w ago",
    status: "Active",
  },
];

const Jobs = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Jobs</h1>
          <p className="text-slate-500 mt-1">
            Browse and manage all job postings
          </p>
        </div>
        <Button icon={<FiPlus />}>Post New Job</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {jobs.map((job, index) => (
          <motion.div
            key={job.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            className="glass-card p-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center flex-shrink-0">
                  <FiBriefcase className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">{job.title}</h3>
                  <p className="text-sm text-slate-500">{job.company}</p>
                </div>
              </div>
              <Badge color={job.status === "Active" ? "success" : "warning"}>
                {job.status}
              </Badge>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
              <span className="flex items-center gap-1">
                <FiMapPin /> {job.location}
              </span>
              <span className="flex items-center gap-1">
                <FiClock /> {job.posted}
              </span>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <Badge color="info">{job.type}</Badge>
                <span className="text-sm font-semibold text-slate-700">
                  {job.salary}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-12 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"
                    style={{ width: `${job.match}%` }}
                  />
                </div>
                <span className="text-sm font-bold text-primary-600">
                  {job.match}%
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Jobs;