import {
  defaultUser,
  defaultResumeData,
  defaultJobs,
  defaultInterviewHistory,
  defaultNotifications
} from "../data/initialData";

const KEYS = {
  AUTH_USER: "ai_career_auth_user",
  LOGGED_OUT: "ai_career_logged_out",
  RESUME_DATA: "ai_career_resume_data",
  RESUME_REVIEW: "ai_career_resume_review",
  RESUME_CHECKLIST: "ai_career_resume_checklist",
  JOBS: "ai_career_jobs",
  INTERVIEW_HISTORY: "ai_career_interview_history",
  NOTIFICATIONS: "ai_career_notifications",
  THEME: "ai_career_theme",
  SETTINGS: "ai_career_settings"
};

export const DATA_UPDATED_EVENT = "careeros:data-updated";

const notifyDataUpdated = (key) => {
  try {
    window.dispatchEvent(new CustomEvent(DATA_UPDATED_EVENT, { detail: { key } }));
  } catch {
    // Ignore in non-browser environments
  }
};

export const getStorageItem = (key, fallback) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (err) {
    console.warn(`Error reading localStorage key "${key}":`, err);
    return fallback;
  }
};

export const setStorageItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn(`Error writing localStorage key "${key}":`, err);
  }
};

export const removeStorageItem = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (err) {
    console.warn(`Error removing localStorage key "${key}":`, err);
  }
};

const normalizeLegacyUser = (user) => {
  if (!user) return user;
  if (user.name === "Prince Kumar" || !user.name) {
    user.name = "Prince Gupta";
    if (user.email === "prince.kumar@example.com") user.email = "prince.gupta@example.com";
    if (user.github === "https://github.com/princekumar") user.github = "https://github.com/princegupta";
    if (user.linkedin === "https://linkedin.com/in/princekumar") user.linkedin = "https://linkedin.com/in/princegupta";
    if (user.portfolio === "https://princekumar.dev") user.portfolio = "https://princegupta.dev";
  }
  return user;
};

// Domain-specific storage helpers
export const getStoredAuthUser = () => {
  try {
    const sessionUser = sessionStorage.getItem(KEYS.AUTH_USER);
    if (sessionUser) {
      return normalizeLegacyUser(JSON.parse(sessionUser));
    }

    if (localStorage.getItem(KEYS.LOGGED_OUT) === "true") {
      return null;
    }

    const localRaw = localStorage.getItem(KEYS.AUTH_USER);
    if (localRaw) {
      const user = normalizeLegacyUser(JSON.parse(localRaw));
      setStorageItem(KEYS.AUTH_USER, user);
      return user;
    }

    // First-time visit: seed demo user so users can explore immediately
    return defaultUser;
  } catch (err) {
    console.warn("Error reading auth user:", err);
    return defaultUser;
  }
};

export const isAuthRemembered = () => {
  try {
    return !!localStorage.getItem(KEYS.AUTH_USER) || !sessionStorage.getItem(KEYS.AUTH_USER);
  } catch {
    return true;
  }
};

export const setStoredAuthUser = (user, rememberMe = true) => {
  try {
    localStorage.removeItem(KEYS.LOGGED_OUT);
    if (rememberMe) {
      setStorageItem(KEYS.AUTH_USER, user);
      sessionStorage.removeItem(KEYS.AUTH_USER);
    } else {
      sessionStorage.setItem(KEYS.AUTH_USER, JSON.stringify(user));
      localStorage.removeItem(KEYS.AUTH_USER);
    }
  } catch (err) {
    console.warn("Error saving auth user:", err);
  }
};

export const clearStoredAuthUser = () => {
  removeStorageItem(KEYS.AUTH_USER);
  try {
    sessionStorage.removeItem(KEYS.AUTH_USER);
    localStorage.setItem(KEYS.LOGGED_OUT, "true");
  } catch (err) {
    console.warn("Error clearing auth user:", err);
  }
};

export const getStoredResumeData = () => {
  const data = getStorageItem(KEYS.RESUME_DATA, defaultResumeData);
  if (data?.personalInfo?.fullName === "Prince Kumar") {
    data.personalInfo.fullName = "Prince Gupta";
    if (data.personalInfo.email === "prince.kumar@example.com") data.personalInfo.email = "prince.gupta@example.com";
    if (data.personalInfo.website === "https://princekumar.dev") data.personalInfo.website = "https://princegupta.dev";
    if (data.personalInfo.linkedin === "https://linkedin.com/in/princekumar") data.personalInfo.linkedin = "https://linkedin.com/in/princegupta";
    if (data.personalInfo.github === "https://github.com/princekumar") data.personalInfo.github = "https://github.com/princegupta";
    setStoredResumeData(data);
  }
  return data;
};
export const setStoredResumeData = (data) => {
  setStorageItem(KEYS.RESUME_DATA, data);
  notifyDataUpdated(KEYS.RESUME_DATA);
};

export const getStoredResumeReview = () =>
  getStorageItem(KEYS.RESUME_REVIEW, null);
export const setStoredResumeReview = (review) => {
  setStorageItem(KEYS.RESUME_REVIEW, review);
  notifyDataUpdated(KEYS.RESUME_REVIEW);
};

export const defaultResumeChecklist = {
  quantifyMetrics: false,
  addKeywords: false,
  formatSummary: true,
  actionVerbs: false,
  atsCheck: true
};

export const getStoredResumeChecklist = () =>
  getStorageItem(KEYS.RESUME_CHECKLIST, defaultResumeChecklist);
export const setStoredResumeChecklist = (checklist) => {
  setStorageItem(KEYS.RESUME_CHECKLIST, checklist);
};

export const getStoredJobs = () => getStorageItem(KEYS.JOBS, defaultJobs);
export const setStoredJobs = (jobs) => {
  setStorageItem(KEYS.JOBS, jobs);
  notifyDataUpdated(KEYS.JOBS);
};

export const getStoredInterviewHistory = () =>
  getStorageItem(KEYS.INTERVIEW_HISTORY, defaultInterviewHistory);
export const setStoredInterviewHistory = (history) => {
  setStorageItem(KEYS.INTERVIEW_HISTORY, history);
  notifyDataUpdated(KEYS.INTERVIEW_HISTORY);
};

export const addInterviewHistoryItem = (item) => {
  const history = getStoredInterviewHistory();
  const updated = [item, ...history];
  setStoredInterviewHistory(updated);
  return updated;
};

export const getStoredNotifications = () =>
  getStorageItem(KEYS.NOTIFICATIONS, defaultNotifications);
export const setStoredNotifications = (notifs) => {
  setStorageItem(KEYS.NOTIFICATIONS, notifs);
  notifyDataUpdated(KEYS.NOTIFICATIONS);
};

export const addNotificationItem = ({ title, message, type = "info", link = "/dashboard" }) => {
  const notifications = getStoredNotifications();
  const item = {
    id: `notif_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    title,
    message,
    timestamp: "Just now",
    read: false,
    type,
    link
  };
  const updated = [item, ...notifications].slice(0, 25);
  setStoredNotifications(updated);
  return updated;
};

export const defaultSettings = {
  interviewReminders: true,
  resumeReminders: true,
  jobUpdates: true
};

export const getStoredSettings = () =>
  getStorageItem(KEYS.SETTINGS, defaultSettings);
export const setStoredSettings = (settings) => {
  setStorageItem(KEYS.SETTINGS, settings);
  notifyDataUpdated(KEYS.SETTINGS);
};

export const getStoredTheme = () => getStorageItem(KEYS.THEME, "light");
export const setStoredTheme = (theme) => setStorageItem(KEYS.THEME, theme);

export const resetAllDataToDefault = () => {
  localStorage.removeItem(KEYS.LOGGED_OUT);
  setStoredAuthUser(defaultUser, true);
  setStoredResumeData(defaultResumeData);
  removeStorageItem(KEYS.RESUME_REVIEW);
  setStoredResumeChecklist(defaultResumeChecklist);
  setStoredJobs(defaultJobs);
  setStoredInterviewHistory(defaultInterviewHistory);
  setStoredNotifications(defaultNotifications);
  setStoredSettings(defaultSettings);
  setStoredTheme("light");
  notifyDataUpdated("reset");
};
