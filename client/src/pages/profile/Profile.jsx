import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiUser,
  FiMail,
  FiBriefcase,
  FiEdit3,
  FiSave,
  FiX,
  FiMapPin,
  FiCalendar,
  FiAward,
} from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { ROLE_META } from "../../utils/roleConfig";
import InputField from "../../components/auth/InputField";
import Button from "../../components/common/Button";
import Avatar from "../../components/common/Avatar";
import Badge from "../../components/common/Badge";

const Profile = () => {
  const { user } = useAuth();
  const meta = ROLE_META[user?.role];
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    title: user?.title || meta?.label || "",
    location: "Karachi, Pakistan",
    bio:
      user?.role === "candidate"
        ? "Passionate frontend developer with 3+ years of React experience. Love building clean UIs."
        : user?.role === "recruiter"
        ? "Hiring manager focused on connecting top talent with great companies."
        : "Platform administrator ensuring smooth operations.",
  });

  const handleSave = () => {
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-6 max-w-5xl mx-auto"
    >
      {/* ─── Header ─── */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
          My Profile
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Manage your personal information and preferences
        </p>
      </div>

      {/* ─── Profile Hero Card ─── */}
      <div className="glass-card overflow-hidden">
        {/* Banner */}
        <div className={`h-32 bg-gradient-to-br ${meta.color} relative`}>
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        </div>

        {/* Avatar + Info */}
        <div className="p-6 -mt-16 relative">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4">
            <div className="ring-4 ring-white dark:ring-dark-800 rounded-full">
              <Avatar name={form.name} size="xl" />
            </div>

            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                {form.name}
              </h2>
              <p className="text-slate-500 dark:text-slate-400">
                {form.title}
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <Badge color="primary">{meta?.label}</Badge>
                <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                  <FiMapPin className="text-xs" /> {form.location}
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                  <FiCalendar className="text-xs" /> Joined Jan 2025
                </span>
              </div>
            </div>

            {/* Edit / Save buttons */}
            <div className="flex gap-2">
              {!editing ? (
                <Button
                  variant="secondary"
                  icon={<FiEdit3 />}
                  onClick={() => setEditing(true)}
                >
                  Edit Profile
                </Button>
              ) : (
                <>
                  <Button
                    variant="ghost"
                    icon={<FiX />}
                    onClick={() => setEditing(false)}
                  >
                    Cancel
                  </Button>
                  <Button icon={<FiSave />} onClick={handleSave}>
                    Save
                  </Button>
                </>
              )}
            </div>
          </div>

          {saved && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 
                         border border-emerald-200 dark:border-emerald-500/30 
                         text-sm text-emerald-700 dark:text-emerald-300 font-medium"
            >
              ✓ Profile saved successfully!
            </motion.div>
          )}
        </div>
      </div>

      {/* ─── Info Grid ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personal Info */}
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center gap-2 mb-6">
            <FiUser className="text-primary-600 text-xl" />
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
              Personal Information
            </h3>
          </div>

          {editing ? (
            <div className="space-y-4">
              <InputField
                label="Full Name"
                icon={FiUser}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <InputField
                label="Email"
                type="email"
                icon={FiMail}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <InputField
                label="Job Title"
                icon={FiBriefcase}
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
              <InputField
                label="Location"
                icon={FiMapPin}
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
              />

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Bio
                </label>
                <textarea
                  rows={4}
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 
                             focus:border-primary-400 focus:ring-2 focus:ring-primary-100 
                             outline-none text-sm transition-all resize-none
                             dark:bg-dark-800 dark:border-dark-700 dark:text-slate-100
                             dark:focus:border-primary-500 dark:focus:ring-primary-500/20"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <InfoRow icon={FiUser} label="Full Name" value={form.name} />
              <InfoRow icon={FiMail} label="Email" value={form.email} />
              <InfoRow icon={FiBriefcase} label="Job Title" value={form.title} />
              <InfoRow icon={FiMapPin} label="Location" value={form.location} />
              <div className="pt-3 border-t border-slate-100 dark:border-dark-700">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                  Bio
                </p>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {form.bio}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Achievements */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <FiAward className="text-amber-500 text-xl" />
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                Achievements
              </h3>
            </div>
            <div className="space-y-3">
              {[
                { label: "Profile Complete", desc: "100%", color: "success" },
                { label: "Verified Email", desc: "Verified", color: "primary" },
                { label: "Top Performer", desc: "This month", color: "purple" },
              ].map((a) => (
                <div
                  key={a.label}
                  className="flex items-center justify-between p-3 rounded-xl 
                             bg-slate-50 dark:bg-dark-800"
                >
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                    {a.label}
                  </span>
                  <Badge color={a.color}>{a.desc}</Badge>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">
              Activity
            </h3>
            <div className="space-y-3">
              {[
                { label: "Jobs Applied", value: "24" },
                { label: "Interviews", value: "6" },
                { label: "Offers", value: "2" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="flex items-center justify-between p-3 rounded-xl 
                             bg-slate-50 dark:bg-dark-800"
                >
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    {s.label}
                  </span>
                  <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                    {s.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ─── Reusable info row ───
const InfoRow = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-dark-800">
    <Icon className="text-slate-400 text-lg mt-0.5 flex-shrink-0" />
    <div className="flex-1 min-w-0">
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
        {label}
      </p>
      <p className="text-sm font-medium text-slate-800 dark:text-slate-100 mt-0.5 break-words">
        {value}
      </p>
    </div>
  </div>
);

export default Profile;