import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiEdit3,
  FiUser,
  FiMail,
  FiBriefcase,
  FiMapPin,
  FiCalendar,
  FiShield,
  FiCreditCard,
  FiPhone,
  FiAward,
  FiBookOpen,
  FiGlobe,
  FiDollarSign,
  FiSend,
} from "react-icons/fi";
import Avatar from "../../components/common/Avatar";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import { apiRequest } from "../../utils/api";

const roleColor = { Candidate: "primary", Recruiter: "emerald", Admin: "purple" };
const statusColor = { Active: "success", Pending: "warning", Suspended: "danger" };

const ViewUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    apiRequest(`/api/users/${id}`)
      .then(({ user: result }) => {
        if (active) {
          setUser({
            ...result,
            id: result._id,
            role: result.role[0].toUpperCase() + result.role.slice(1),
            joined: new Date(result.createdAt).toLocaleDateString(),
          });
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
  }, [id]);

  if (loading) {
    return <div className="glass-card p-12 text-center">Loading user...</div>;
  }

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center">
        <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-dark-800 flex items-center justify-center mx-auto mb-4">
          <FiUser className="text-slate-400 text-2xl" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">
          User not found
        </h2>
        <p className="text-slate-500 dark:text-slate-400 mb-6">
          {error || "This user may have been deleted or the ID is invalid."}
        </p>
        <Link to="/users">
          <Button icon={<FiArrowLeft />}>Back to Users</Button>
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      <button
        onClick={() => navigate("/users")}
        className="flex items-center gap-2 text-sm font-medium text-slate-500 
                   dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 
                   transition-colors group"
      >
        <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
        Back to Users
      </button>

      <div className="glass-card overflow-hidden">
        <div className="h-32 bg-gradient-to-br from-primary-500 via-primary-600 to-purple-600 relative">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        </div>

        <div className="p-6 -mt-16 relative">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 mb-6">
            <div className="ring-4 ring-white dark:ring-dark-800 rounded-full">
              <Avatar name={user.name} size="xl" />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                {user.name}
              </h1>
              <p className="text-slate-500 dark:text-slate-400">
                {user.title || user.role}
              </p>
            </div>
            <div className="flex gap-2">
              <Link to={`/users/${user.id}/edit`}>
                <Button variant="secondary" icon={<FiEdit3 />}>
                  Edit
                </Button>
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Badge color={roleColor[user.role]}>{user.role}</Badge>
            <Badge color={statusColor[user.status]}>{user.status}</Badge>
            {user.experience && (
              <Badge color="info">{user.experience} yrs exp</Badge>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-6">
              <FiUser className="text-primary-600 text-xl" />
              <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                Personal Information
              </h2>
            </div>

            <div className="space-y-3">
              <InfoRow icon={FiUser} label="Full Name" value={user.name} />
              <InfoRow icon={FiMail} label="Email" value={user.email} />
              <InfoRow icon={FiPhone} label="Phone" value={user.phone || "—"} />
              <InfoRow icon={FiCreditCard} label="CNIC" value={user.cnic || "—"} />
              <InfoRow icon={FiMapPin} label="Location" value={user.location || "—"} />
              <InfoRow icon={FiCalendar} label="Joined" value={user.joined} />
              <InfoRow icon={FiShield} label="Role" value={user.role} />
            </div>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-6">
              <FiBriefcase className="text-primary-600 text-xl" />
              <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                Professional Information
              </h2>
            </div>

            <div className="space-y-3">
              <InfoRow
                icon={FiBriefcase}
                label="Job Title"
                value={user.title || "—"}
              />
              <InfoRow
                icon={FiAward}
                label="Experience"
                value={user.experience ? `${user.experience} years` : "—"}
              />
              <InfoRow
                icon={FiBookOpen}
                label="Education"
                value={user.education || "—"}
              />
              <InfoRow
                icon={FiDollarSign}
                label="Expected Salary"
                value={
                  user.expectedSalary
                    ? `${user.expectedSalary} (${user.salaryPeriod || "monthly"})`
                    : "—"
                }
              />
              <InfoRow
                icon={FiGlobe}
                label="Portfolio"
                value={user.portfolioUrl || "—"}
                isLink={!!user.portfolioUrl}
              />
            </div>

            {user.skills && user.skills.length > 0 && (
              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-dark-700">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
                  Skills
                </p>
                <div className="flex flex-wrap gap-2">
                  {user.skills.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1.5 rounded-lg text-sm font-semibold 
                                 bg-primary-50 dark:bg-primary-500/10 
                                 text-primary-600 dark:text-primary-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {user.bio && (
            <div className="glass-card p-6">
              <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">
                About
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {user.bio}
              </p>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6">
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">
              Account Activity
            </h2>
            <div className="space-y-3">
              <StatRow label="Profile Views" value={128} />
              <StatRow
                label={user.role === "Recruiter" ? "Jobs Posted" : "Jobs Applied"}
                value={user.role === "Recruiter" ? 12 : 24}
              />
              <StatRow
                label={user.role === "Recruiter" ? "Total Hires" : "Interviews"}
                value={user.role === "Recruiter" ? 4 : 6}
              />
            </div>
          </div>

          <div className="glass-card p-6">
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">
              Quick Actions
            </h2>
            <div className="space-y-2">
              <Link to={`/users/${user.id}/edit`} className="block">
                <Button
                  variant="secondary"
                  icon={<FiEdit3 />}
                  className="w-full"
                >
                  Edit Profile
                </Button>
              </Link>
              <Button
                variant="secondary"
                icon={<FiSend />}
                className="w-full"
                onClick={() => navigate("/messages")}
              >
                Send Message
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const InfoRow = ({ icon: Icon, label, value, isLink }) => (
  <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-dark-800">
    <Icon className="text-slate-400 text-lg mt-0.5 flex-shrink-0" />
    <div className="flex-1 min-w-0">
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
        {label}
      </p>
      {isLink && value && value !== "—" ? (
        <a
          href={value}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline mt-0.5 break-all"
        >
          {value}
        </a>
      ) : (
        <p className="text-sm font-medium text-slate-800 dark:text-slate-100 mt-0.5 break-words">
          {value}
        </p>
      )}
    </div>
  </div>
);

const StatRow = ({ label, value }) => (
  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-dark-800">
    <span className="text-sm text-slate-600 dark:text-slate-400">{label}</span>
    <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
      {value}
    </span>
  </div>
);

export default ViewUser;