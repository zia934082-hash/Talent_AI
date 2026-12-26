import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../utils/api";

const preferences = [
  { key: "jobMatches", title: "Job Match Alerts", description: "Get notified when jobs match your profile" },
  { key: "applicationUpdates", title: "Application Updates", description: "Status changes on your applications" },
  { key: "messages", title: "Messages", description: "New messages from other users" },
  { key: "weeklyReports", title: "Weekly Reports", description: "Weekly summary of your platform activity" },
];

const NotificationsTab = () => {
  const { user, updateSessionUser } = useAuth();
  const [values, setValues] = useState(
    () => preferences.reduce((result, item) => {
      result[item.key] = user?.notifications?.[item.key] ?? item.key !== "weeklyReports";
      return result;
    }, {})
  );
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const save = async () => {
    setSaving(true);
    setSaved(false);
    setError("");
    try {
      const { user: updatedUser } = await apiRequest(`/api/users/${user._id}`, {
        method: "PUT",
        body: JSON.stringify({ notifications: values }),
      });
      updateSessionUser(updatedUser);
      setSaved(true);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="font-bold text-slate-800 dark:text-slate-100 text-lg mb-4">
        Notification Preferences
      </h3>
      {preferences.map((item) => (
        <div
          key={item.key}
          className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-dark-800 hover:bg-slate-100 dark:hover:bg-dark-700 transition-colors"
        >
          <div>
            <p className="font-semibold text-slate-800 dark:text-slate-100 text-sm">
              {item.title}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {item.description}
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={values[item.key]}
              onChange={(event) =>
                setValues((current) => ({
                  ...current,
                  [item.key]: event.target.checked,
                }))
              }
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-300 dark:bg-dark-700 peer-checked:bg-primary-600 rounded-full transition-all after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5" />
          </label>
        </div>
      ))}
      {error && <p className="text-sm text-red-600">{error}</p>}
      {saved && <p className="text-sm text-emerald-600">Preferences saved.</p>}
      <button
        type="button"
        onClick={save}
        disabled={saving}
        className="px-5 py-2.5 rounded-xl bg-primary-600 text-white font-semibold disabled:opacity-50"
      >
        {saving ? "Saving..." : "Save Preferences"}
      </button>
    </div>
  );
};

export default NotificationsTab;
