import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Bell, CheckCheck, FileCheck2, Bot, Briefcase, User, Trash2 } from "lucide-react";
import {
  getStoredNotifications,
  setStoredNotifications,
  DATA_UPDATED_EVENT
} from "../../utils/storage";

const notifIcons = {
  success: <FileCheck2 className="h-4 w-4 text-emerald-600" />,
  info: <Bot className="h-4 w-4 text-blue-600" />,
  warning: <Briefcase className="h-4 w-4 text-amber-600" />
};

export const NotificationDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState(() => getStoredNotifications());
  const dropdownRef = useRef(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const syncNotifications = () => setNotifications(getStoredNotifications());
    window.addEventListener(DATA_UPDATED_EVENT, syncNotifications);
    window.addEventListener("storage", syncNotifications);
    return () => {
      window.removeEventListener(DATA_UPDATED_EVENT, syncNotifications);
      window.removeEventListener("storage", syncNotifications);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const markAllAsRead = () => {
    const updated = notifications.map((n) => ({ ...n, read: true }));
    setNotifications(updated);
    setStoredNotifications(updated);
  };

  const clearNotifications = () => {
    setNotifications([]);
    setStoredNotifications([]);
  };

  const markSingleRead = (id) => {
    const updated = notifications.map((n) => (n.id === id ? { ...n, read: true } : n));
    setNotifications(updated);
    setStoredNotifications(updated);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-50 hover:text-gray-900"
        title="Notifications"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-semibold text-white">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-xl border border-gray-200 bg-white p-1 shadow-lg z-50 animate-in fade-in slide-in-from-top-1">
          <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
            <div className="flex items-center gap-2">
              <h4 className="text-xs font-semibold text-gray-900">
                Notifications
              </h4>
              {unreadCount > 0 && (
                <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-blue-700 border border-blue-200">
                  {unreadCount} unread
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllAsRead}
                  className="flex items-center gap-1 text-[11px] font-medium text-blue-600 hover:text-blue-700"
                  title="Mark all as read"
                >
                  <CheckCheck className="h-3.5 w-3.5" />
                  Mark read
                </button>
              )}
              {notifications.length > 0 && (
                <button
                  type="button"
                  onClick={clearNotifications}
                  className="text-gray-400 hover:text-red-600 p-1 rounded-md"
                  title="Clear all"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-gray-100 p-1">
            {notifications.length === 0 ? (
              <div className="py-8 text-center text-xs text-gray-400">
                No notifications right now.
              </div>
            ) : (
              notifications.map((notif) => (
                <Link
                  key={notif.id}
                  to={notif.link || "/dashboard"}
                  onClick={() => {
                    markSingleRead(notif.id);
                    setIsOpen(false);
                  }}
                  className={`flex items-start gap-3 p-3 rounded-lg transition hover:bg-gray-50 ${
                    !notif.read ? "bg-blue-50/40" : ""
                  }`}
                >
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gray-50 border border-gray-200">
                    {notifIcons[notif.type] || <User className="h-4 w-4 text-gray-500" />}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className={`text-xs ${!notif.read ? "font-semibold text-gray-900" : "font-normal text-gray-700"}`}>
                      {notif.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-gray-500 line-clamp-2">
                      {notif.message}
                    </p>
                    <span className="mt-1 block text-[10px] text-gray-400">
                      {notif.timestamp}
                    </span>
                  </div>

                  {!notif.read && (
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-blue-600 shrink-0" />
                  )}
                </Link>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationDropdown;
