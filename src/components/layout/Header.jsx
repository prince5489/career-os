import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Menu,
  Search,
  Moon,
  Sun,
  User,
  Settings,
  LogOut,
  ChevronDown,
  Sparkles
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useTheme } from "../../contexts/ThemeContext";
import { useToast } from "../../contexts/ToastContext";
import NotificationDropdown from "./NotificationDropdown";

export const Header = ({ onMenuClick, onSearchClick }) => {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { toastInfo } = useToast();
  const navigate = useNavigate();

  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const userMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    toastInfo("Logged out successfully");
    navigate("/login");
  };

  return (
    <header className="no-print sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6 shadow-xs">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900 lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={onSearchClick}
          className="flex items-center gap-2.5 rounded-lg border border-gray-200 bg-gray-50 px-3.5 py-1.5 text-xs text-gray-500 transition hover:border-gray-300 hover:bg-white w-48 sm:w-72 text-left"
        >
          <Search className="h-4 w-4 text-gray-400 shrink-0" />
          <span className="truncate">Search (Cmd + K)</span>
          <kbd className="ml-auto hidden rounded border border-gray-200 bg-white px-1.5 py-0.5 text-[10px] font-mono text-gray-500 sm:inline-block shadow-2xs">
            ⌘K
          </kbd>
        </button>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <Link
          to="/"
          className="hidden md:flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700 hover:bg-blue-100 transition"
        >
          <Sparkles className="h-3.5 w-3.5 text-blue-600" />
          <span>Landing Page</span>
        </Link>

        <button
          type="button"
          onClick={toggleTheme}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-50 hover:text-gray-900"
          title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDark ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4 text-gray-500" />}
        </button>

        <NotificationDropdown />

        <div className="relative" ref={userMenuRef}>
          <button
            type="button"
            onClick={() => setUserDropdownOpen(!userDropdownOpen)}
            className="flex items-center gap-2.5 rounded-lg p-1.5 text-left transition hover:bg-gray-50 border border-transparent hover:border-gray-200"
          >
            <img
              src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"}
              alt={user?.name || "User Avatar"}
              className="h-8 w-8 rounded-full object-cover border border-gray-200"
            />
            <div className="hidden text-left md:block">
              <p className="text-xs font-semibold text-gray-900 leading-tight">
                {user?.name || "Prince Gupta"}
              </p>
              <p className="text-[11px] text-gray-500 leading-tight">
                {user?.role || "Flutter Developer"}
              </p>
            </div>
            <ChevronDown className="hidden h-3.5 w-3.5 text-gray-400 md:block" />
          </button>

          {userDropdownOpen && (
            <div className="absolute right-0 mt-2 w-56 rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg z-50 animate-in fade-in slide-in-from-top-1">
              <div className="border-b border-gray-100 px-3 py-2.5">
                <p className="text-xs font-semibold text-gray-900">
                  {user?.name}
                </p>
                <p className="truncate text-[11px] text-gray-500">
                  {user?.email}
                </p>
              </div>

              <div className="py-1">
                <Link
                  to="/profile"
                  onClick={() => setUserDropdownOpen(false)}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition"
                >
                  <User className="h-4 w-4 text-gray-400" />
                  My Profile
                </Link>

                <Link
                  to="/settings"
                  onClick={() => setUserDropdownOpen(false)}
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition"
                >
                  <Settings className="h-4 w-4 text-gray-400" />
                  Account Settings
                </Link>
              </div>

              <div className="border-t border-gray-100 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setUserDropdownOpen(false);
                    handleLogout();
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 transition"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
