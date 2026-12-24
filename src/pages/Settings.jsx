import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Settings as SettingsIcon,
  Moon,
  Sun,
  Lock,
  RotateCcw,
  LogOut,
  Save,
  Check,
  ShieldAlert
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";
import { useToast } from "../contexts/ToastContext";
import {
  resetAllDataToDefault,
  getStoredSettings,
  setStoredSettings
} from "../utils/storage";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Modal from "../components/common/Modal";

export const Settings = () => {
  const { user, updateProfile, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const { toastSuccess, toastError, toastInfo } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || "Prince Gupta");
  const [email, setEmail] = useState(user?.email || "prince.gupta@example.com");

  const [notifSettings, setNotifSettings] = useState(() => getStoredSettings());

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [showResetModal, setShowResetModal] = useState(false);

  const handleSaveAccount = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      toastError("Name and email cannot be empty.");
      return;
    }
    updateProfile({ name: name.trim(), email: email.trim() });
    toastSuccess("Account settings saved!");
  };

  const handleToggleNotif = (key, checked) => {
    setNotifSettings((prev) => {
      const updated = { ...prev, [key]: checked };
      setStoredSettings(updated);
      return updated;
    });
    toastInfo("Notification preference updated.");
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (!passwordForm.currentPassword) {
      toastError("Please enter your current password.");
      return;
    }
    if (!passwordForm.newPassword || passwordForm.newPassword.length < 6) {
      toastError("New password must be at least 6 characters.");
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toastError("New passwords do not match.");
      return;
    }
    toastSuccess("Password updated successfully!");
    setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
  };

  const handleResetData = () => {
    resetAllDataToDefault();
    setShowResetModal(false);
    toastSuccess("All local data reset to default demo dataset.");
    setTimeout(() => {
      window.location.reload();
    }, 500);
  };

  const handleLogout = () => {
    logout();
    toastInfo("Logged out successfully");
    navigate("/login");
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="border-b border-gray-200 pb-5">
        <div className="flex items-center gap-2 text-xs font-semibold text-blue-600">
          <SettingsIcon className="h-4 w-4" />
          <span>System Preferences</span>
        </div>
        <h1 className="mt-1 text-xl font-bold tracking-tight text-[#1E3A8A] sm:text-2xl">
          Account & App Settings
        </h1>
        <p className="mt-0.5 text-xs sm:text-sm text-gray-500">
          Configure appearance, notifications, authentication security, and application data.
        </p>
      </div>

      <div className="space-y-5">
        {/* Theme Mode */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-2xs space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700 border-b border-gray-100 pb-2">
            Appearance & Visual Theme
          </h3>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <div
              onClick={() => setTheme("light")}
              className={`flex cursor-pointer items-center justify-between rounded-lg border p-3.5 transition-colors ${
                theme === "light"
                  ? "border-blue-600 bg-blue-50/60 ring-1 ring-blue-600"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                  <Sun className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-900">
                    Clean Light (Recommended)
                  </p>
                  <p className="text-[11px] text-gray-500">
                    Professional white-and-blue SaaS aesthetic
                  </p>
                </div>
              </div>
              {theme === "light" && <Check className="h-4 w-4 text-blue-600" />}
            </div>

            <div
              onClick={() => setTheme("dark")}
              className={`flex cursor-pointer items-center justify-between rounded-lg border p-3.5 transition-colors ${
                theme === "dark"
                  ? "border-blue-600 bg-blue-50/60 ring-1 ring-blue-600"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-gray-700">
                  <Moon className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-900">
                    Dark Palette
                  </p>
                  <p className="text-[11px] text-gray-500">
                    Restrained low-light display mode
                  </p>
                </div>
              </div>
              {theme === "dark" && <Check className="h-4 w-4 text-blue-600" />}
            </div>
          </div>
        </div>

        {/* Account Details */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-2xs space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700 border-b border-gray-100 pb-2">
            Account Details
          </h3>

          <form onSubmit={handleSaveAccount} className="space-y-4">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <Input
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <Input
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="flex justify-end">
              <Button type="submit" variant="primary" size="sm" icon={Save}>
                Save Account Info
              </Button>
            </div>
          </form>
        </div>

        {/* Notification Preferences */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-2xs space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700 border-b border-gray-100 pb-2">
            Notification Preferences
          </h3>

          <div className="space-y-2.5">
            {[
              { id: "interviewReminders", label: "Interview Simulations", desc: "Tips and schedule reminders for mock interviews" },
              { id: "resumeReminders", label: "Resume ATS Updates", desc: "Alerts when keyword optimizations are recommended" },
              { id: "jobUpdates", label: "Job Tracker Pipeline", desc: "Follow-up reminders for active applications" }
            ].map((item) => (
              <label
                key={item.id}
                className="flex items-center justify-between p-3 rounded-lg bg-gray-50/60 border border-gray-200 hover:border-gray-300 cursor-pointer"
              >
                <div>
                  <p className="text-xs font-semibold text-gray-900">
                    {item.label}
                  </p>
                  <p className="text-[11px] text-gray-500">
                    {item.desc}
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={!!notifSettings[item.id]}
                  onChange={(e) => handleToggleNotif(item.id, e.target.checked)}
                  className="h-4 w-4 rounded accent-blue-600"
                />
              </label>
            ))}
          </div>
        </div>

        {/* Security / Password */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-2xs space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700 border-b border-gray-100 pb-2">
            Security & Credentials
          </h3>

          <form onSubmit={handlePasswordChange} className="space-y-4">
            <div className="grid gap-3.5 sm:grid-cols-3">
              <Input
                label="Current Password"
                type="password"
                placeholder="••••••••"
                value={passwordForm.currentPassword}
                onChange={(e) =>
                  setPasswordForm({ ...passwordForm, currentPassword: e.target.value })
                }
              />
              <Input
                label="New Password"
                type="password"
                placeholder="••••••••"
                value={passwordForm.newPassword}
                onChange={(e) =>
                  setPasswordForm({ ...passwordForm, newPassword: e.target.value })
                }
              />
              <Input
                label="Confirm Password"
                type="password"
                placeholder="••••••••"
                value={passwordForm.confirmPassword}
                onChange={(e) =>
                  setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })
                }
              />
            </div>

            <div className="flex justify-end">
              <Button type="submit" variant="primary" size="sm" icon={Lock}>
                Update Password
              </Button>
            </div>
          </form>
        </div>

        {/* Danger Zone */}
        <div className="rounded-xl border border-red-200 bg-red-50/40 p-5 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-red-800 border-b border-red-200/60 pb-2 flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-red-600" />
            <span>Danger Zone & Reset</span>
          </h3>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-gray-900">
                Reset Demo Dataset
              </p>
              <p className="text-[11px] text-gray-500">
                Restores original sample interviews, jobs, notifications, and profile details.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                variant="secondary"
                size="sm"
                onClick={handleLogout}
                icon={LogOut}
              >
                Sign Out
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => setShowResetModal(true)}
                icon={RotateCcw}
              >
                Reset All Local Data
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={showResetModal}
        onClose={() => setShowResetModal(false)}
        title="Reset All Local Data?"
        subtitle="This action will restore the initial sample dataset."
      >
        <div className="space-y-3.5 pt-1">
          <p className="text-xs text-gray-600 leading-relaxed">
            All custom mock interview results, newly created jobs, and customized resume fields stored in your browser's local storage will be reset to default.
          </p>

          <div className="flex justify-end gap-2.5 pt-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setShowResetModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={handleResetData}
            >
              Confirm Reset
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Settings;
