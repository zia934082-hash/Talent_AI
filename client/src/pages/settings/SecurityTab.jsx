import { useState } from "react";
import { FiLock, FiSave } from "react-icons/fi";
import InputField from "../../components/auth/InputField";
import Button from "../../components/common/Button";
import { apiRequest } from "../../utils/api";

const SecurityTab = () => {
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setMessage("");
    setError("");
  };

  const submit = async (event) => {
    event.preventDefault();
    if (form.newPassword !== form.confirmPassword) {
      setError("New password and confirmation do not match");
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");
    try {
      const result = await apiRequest("/api/auth/change-password", {
        method: "PATCH",
        body: JSON.stringify({
          currentPassword: form.currentPassword,
          newPassword: form.newPassword,
        }),
      });
      setMessage(result.message);
      setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      <h3 className="font-bold text-slate-800 dark:text-slate-100 text-lg mb-4">
        Security Settings
      </h3>
      <InputField
        label="Current Password"
        type="password"
        icon={FiLock}
        placeholder="Enter current password"
        value={form.currentPassword}
        onChange={(event) => updateField("currentPassword", event.target.value)}
      />
      <InputField
        label="New Password"
        type="password"
        icon={FiLock}
        placeholder="Enter new password"
        value={form.newPassword}
        onChange={(event) => updateField("newPassword", event.target.value)}
      />
      <InputField
        label="Confirm New Password"
        type="password"
        icon={FiLock}
        placeholder="Re-enter new password"
        value={form.confirmPassword}
        onChange={(event) => updateField("confirmPassword", event.target.value)}
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
      {message && <p className="text-sm text-emerald-600">{message}</p>}
      <Button type="submit" icon={<FiSave />} disabled={saving}>
        {saving ? "Updating..." : "Update Password"}
      </Button>
    </form>
  );
};

export default SecurityTab;