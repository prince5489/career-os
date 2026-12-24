import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FileCheck2,
  Bot,
  FileText,
  Briefcase,
  User,
  Settings,
  LogOut,
  Sparkles,
  X,
  Globe
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useToast } from "../../contexts/ToastContext";

const navItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "AI Interview", path: "/interview", icon: Bot, badge: "AI" },
  { name: "Resume Review", path: "/resume-review", icon: FileCheck2 },
  { name: "Resume Builder", path: "/resume-builder", icon: FileText },
  { name: "Job Tracker", path: "/jobs", icon: Briefcase },
  { name: "Profile", path: "/profile", icon: User },
  { name: "Settings", path: "/settings", icon: Settings }
];

export const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const { toastInfo } = useToast();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toastInfo("Logged out successfully");
    navigate("/login");
  };

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-gray-900/30 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={`no-print fixed top-0 bottom-0 left-0 z-40 flex w-64 flex-col border-r border-gray-200 bg-white transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between px-5 border-b border-gray-200">
          <NavLink
            to="/"
            onClick={onClose}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white shadow-xs">
              <Bot className="h-4.5 w-4.5" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold tracking-tight text-gray-900 leading-tight">
                Career<span className="text-blue-600">OS</span>
              </span>
              <span className="text-[10px] font-medium text-gray-500 leading-none">
                AI Mock Interview
              </span>
            </div>
          </NavLink>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Workspace Mode Badge */}
        <div className="mx-4 my-3 rounded-lg border border-blue-100 bg-blue-50/70 px-3 py-2 flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5 text-blue-700 font-medium">
            <Sparkles className="h-3.5 w-3.5 text-blue-600" />
            <span>AI Practice Suite</span>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Ready
          </span>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 space-y-1 px-3 py-2 overflow-y-auto">
          <div className="px-3 pb-1.5 pt-1 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
            Navigation
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-blue-50 text-blue-700 font-semibold border border-blue-100/80"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`
                }
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.name}</span>
                </div>

                {item.badge && (
                  <span className="rounded-md bg-blue-100 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}

          <div className="pt-4 px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
            Public
          </div>

          <NavLink
            to="/"
            onClick={onClose}
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
          >
            <Globe className="h-4 w-4 shrink-0 text-gray-400" />
            <span>Landing Page</span>
          </NavLink>
        </nav>

        {/* User Profile Card & Sign Out */}
        <div className="border-t border-gray-200 p-3.5">
          <div className="mb-2.5 flex items-center gap-2.5 rounded-lg p-2 hover:bg-gray-50 transition-colors">
            <img
              src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"}
              alt={user?.name || "User"}
              className="h-8 w-8 rounded-full object-cover border border-gray-200"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-gray-900">
                {user?.name || "Prince Gupta"}
              </p>
              <p className="truncate text-[11px] text-gray-500">
                {user?.role || "Flutter Developer"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 py-1.5 text-xs font-medium text-gray-600 transition hover:bg-red-50 hover:text-red-600 hover:border-red-200"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
