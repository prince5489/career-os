import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  FileCheck2,
  Bot,
  Briefcase,
  FileText,
  User,
  Settings,
  ArrowRight,
  X
} from "lucide-react";
import { getStoredJobs, getStoredResumeData, getStoredInterviewHistory } from "../../utils/storage";

export const GlobalSearchModal = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const itemRefs = useRef([]);
  const navigate = useNavigate();

  const handleModalClose = useCallback(() => {
    setQuery("");
    setSelectedIndex(0);
    onClose();
  }, [onClose]);

  const handleSelect = useCallback(
    (path) => {
      setQuery("");
      setSelectedIndex(0);
      onClose();
      navigate(path);
    },
    [navigate, onClose]
  );

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const allResults = useMemo(() => {
    if (!isOpen) return [];
    const jobs = getStoredJobs();
    const resume = getStoredResumeData();
    const interviews = getStoredInterviewHistory();
    const q = query.trim().toLowerCase();

    const navMatches = [
      { title: "Dashboard Overview", path: "/dashboard", icon: ArrowRight, category: "Navigation" },
      { title: "AI Mock Interview Simulator", path: "/interview", icon: Bot, category: "Navigation" },
      { title: "AI Resume Reviewer & ATS", path: "/resume-review", icon: FileCheck2, category: "Navigation" },
      { title: "Resume Builder Wizard", path: "/resume-builder", icon: FileText, category: "Navigation" },
      { title: "Job Tracker Kanban", path: "/jobs", icon: Briefcase, category: "Navigation" },
      { title: "My Profile", path: "/profile", icon: User, category: "Navigation" },
      { title: "Account Settings", path: "/settings", icon: Settings, category: "Navigation" }
    ].filter((item) => !q || item.title.toLowerCase().includes(q));

    const jobMatches = jobs
      .filter((j) => !q || j.company.toLowerCase().includes(q) || j.role.toLowerCase().includes(q))
      .map((j) => ({
        title: `${j.role} at ${j.company}`,
        subtitle: `Status: ${j.status} • ${j.location}`,
        path: "/jobs",
        icon: Briefcase,
        category: "Jobs"
      }));

    const interviewMatches = interviews
      .filter((intItem) => !q || intItem.role.toLowerCase().includes(q) || intItem.type.toLowerCase().includes(q))
      .map((intItem) => ({
        title: `${intItem.role} Simulation`,
        subtitle: `Score: ${intItem.overallScore}% • ${intItem.type} (${intItem.difficulty})`,
        path: "/interview",
        icon: Bot,
        category: "Interview History"
      }));

    const resumeSkillMatches = (resume.skills || [])
      .filter((s) => !q || s.toLowerCase().includes(q))
      .slice(0, 4)
      .map((s) => ({
        title: `Skill: ${s}`,
        subtitle: "Found in active Resume profile",
        path: "/resume-builder",
        icon: FileText,
        category: "Resume Skills"
      }));

    return [
      ...navMatches.slice(0, q ? 3 : 5),
      ...jobMatches.slice(0, 3),
      ...interviewMatches.slice(0, 2),
      ...resumeSkillMatches
    ];
  }, [isOpen, query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        handleModalClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          allResults.length ? (prev + 1) % allResults.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          allResults.length ? (prev - 1 + allResults.length) % allResults.length : 0
        );
      } else if (e.key === "Enter" && allResults.length > 0) {
        e.preventDefault();
        const target = allResults[selectedIndex] || allResults[0];
        if (target) handleSelect(target.path);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, allResults, selectedIndex, handleModalClose, handleSelect]);

  useEffect(() => {
    itemRefs.current[selectedIndex]?.scrollIntoView({ block: "nearest" });
  }, [selectedIndex]);

  if (!isOpen) return null;

  const activeIdx = Math.min(selectedIndex, Math.max(0, allResults.length - 1));

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 sm:pt-24">
      <div
        onClick={handleModalClose}
        className="fixed inset-0 bg-gray-900/30 backdrop-blur-xs transition-opacity"
      />

      <div className="relative z-10 w-full max-w-2xl transform overflow-hidden rounded-xl border border-gray-200 bg-white p-1 shadow-2xl transition-all">
        <div className="flex items-center border-b border-gray-100 px-4 py-3">
          <Search className="h-4.5 w-4.5 text-gray-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Search interview simulator, resume, jobs, skills, or pages..."
            className="w-full bg-transparent px-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedIndex(0);
              }}
              className="rounded-md p-1 text-gray-400 hover:text-gray-600"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <kbd className="hidden rounded border border-gray-200 bg-gray-50 px-1.5 py-0.5 text-[10px] font-mono text-gray-500 sm:inline-block">
            ESC
          </kbd>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {allResults.length === 0 ? (
            <div className="py-12 text-center text-sm text-gray-500">
              No results found for "{query}".
            </div>
          ) : (
            <div className="space-y-1">
              {allResults.map((item, idx) => {
                const Icon = item.icon;
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={`${item.category}-${item.title}-${idx}`}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    type="button"
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={() => handleSelect(item.path)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left transition group ${
                      isSelected ? "bg-blue-50/80" : "hover:bg-blue-50/60"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                          isSelected
                            ? "bg-blue-100 text-blue-700"
                            : "bg-gray-100 text-gray-600 group-hover:bg-blue-100 group-hover:text-blue-700"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p
                          className={`truncate text-xs font-semibold ${
                            isSelected ? "text-blue-700" : "text-gray-900 group-hover:text-blue-700"
                          }`}
                        >
                          {item.title}
                        </p>
                        {item.subtitle && (
                          <p className="truncate text-[11px] text-gray-500">
                            {item.subtitle}
                          </p>
                        )}
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded px-2 py-0.5 text-[10px] font-medium ${
                        isSelected
                          ? "bg-blue-100/70 text-blue-800"
                          : "bg-gray-100 text-gray-600 group-hover:bg-blue-100/70 group-hover:text-blue-800"
                      }`}
                    >
                      {item.category}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-gray-100 bg-gray-50 px-4 py-2 text-[11px] text-gray-500">
          <span>Search CareerOS</span>
          <div className="flex items-center gap-1.5">
            <span>Use</span>
            <kbd className="rounded border border-gray-200 bg-white px-1 text-gray-600">↑</kbd>
            <kbd className="rounded border border-gray-200 bg-white px-1 text-gray-600">↓</kbd>
            <span>to navigate,</span>
            <kbd className="rounded border border-gray-200 bg-white px-1 text-gray-600">↵</kbd>
            <span>to open</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlobalSearchModal;
