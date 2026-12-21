import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiUser,
  FiBell,
  FiLock,
  FiGlobe,
  FiMail,
  FiSave,
} from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import InputField from "../../components/auth/InputField";
import Button from "../../components/common/Button";
import Avatar from "../../components/common/Avatar";

const tabs = [
  { id: "profile", label: "Profile", icon: FiUser },
  { id: "notifications", label: "Notifications", icon: FiBell },
  { id: "security", label: "Security", icon: FiLock },
  { id: "preferences", label: "Preferences", icon: FiGlobe },
];

const Settings = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("profile");
  const [saved, setSaved] = useState(false);

  const [profile, setProfile] = useState({
    name: user?.name || "",
    email: user?.email || "",
    title: user?.title || "",
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Settings</h1>
        <p className="text-slate-500 mt-1">
          Manage your account preferences and configuration
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar tabs */}
        <div className="glass-card p-3 h-fit">
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium
                              transition-all duration-300
                              ${
                                isActive
                                  ? "bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-glow"
                                  : "text-slate-600 hover:bg-primary-50 hover:text-primary-600"
                              }`}
                >
                  <Icon className="text-lg" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3 glass-card p-6">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === "profile" && (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Avatar name={profile.name || "User"} size="xl" />
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg">
                      {profile.name}
                    </h3>
                    <p className="text-sm text-slate-500 capitalize">
                      {user?.role} Account
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InputField
                    label="Full Name"
                    icon={FiUser}
                    value={profile.name}
                    onChange={(e) =>
                      setProfile({ ...profile, name: e.target.value })
                    }
                  />
                  <InputField
                    label="Email"
                    type="email"
                    icon={FiMail}
                    value={profile.email}
                    onChange={(e) =>
                      setProfile({ ...profile, email: e.target.value })
                    }
                  />
                </div>

                <InputField
                  label="Job Title"
                  value={profile.title}
                  onChange={(e) =>
                    setProfile({ ...profile, title: e.target.value })
                  }
                />

                <div className="flex items-center gap-3">
                  <Button icon={<FiSave />} onClick={handleSave}>
                    Save Changes
                  </Button>
                  {saved && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-sm text-emerald-600 font-semibold"
                    >
                      ✓ Changes saved successfully
                    </motion.span>
                  )}
                </div>
              </div>
            )}

            {activeTab === "notifications" && (
              <div className="space-y-4">
                <h3 className="font-bold text-slate-800 text-lg mb-4">
                  Notification Preferences
                </h3>
                {[
                  {
                    title: "Job Match Alerts",
                    desc: "Get notified when AI finds matching jobs for you",
                  },
                  {
                    title: "Application Updates",
                    desc: "Status changes on your applications",
                  },
                  {
                    title: "Recruiter Messages",
                    desc: "New messages from recruiters and candidates",
                  },
                  {
                    title: "Weekly Reports",
                    desc: "Weekly summary of your hiring activity",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center justify-between p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
                  >
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-300 peer-checked:bg-primary-600 rounded-full transition-all after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5" />
                    </label>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "security" && (
              <div className="space-y-5">
                <h3 className="font-bold text-slate-800 text-lg mb-4">
                  Security Settings
                </h3>
                <InputField
                  label="Current Password"
                  type="password"
                  icon={FiLock}
                  placeholder="Enter current password"
                />
                <InputField
                  label="New Password"
                  type="password"
                  icon={FiLock}
                  placeholder="Enter new password"
                />
                <InputField
                  label="Confirm New Password"
                  type="password"
                  icon={FiLock}
                  placeholder="Re-enter new password"
                />
                <Button icon={<FiSave />}>Update Password</Button>
              </div>
            )}

            {activeTab === "preferences" && (
              <div className="space-y-5">
                <h3 className="font-bold text-slate-800 text-lg mb-4">
                  Language & Region
                </h3>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Language
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-primary-400 outline-none text-sm">
                    <option>English</option>
                    <option>Urdu</option>
                    <option>Arabic</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Time Zone
                  </label>
                  <select className="w-full px-4 py-3 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-primary-400 outline-none text-sm">
                    <option>Asia/Karachi (GMT+5)</option>
                    <option>Asia/Dubai (GMT+4)</option>
                    <option>UTC (GMT+0)</option>
                  </select>
                </div>
                <Button icon={<FiSave />}>Save Preferences</Button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Settings;