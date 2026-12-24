import { useState } from "react";
import {
  Briefcase,
  Plus,
  Search,
  MapPin,
  DollarSign,
  Calendar,
  Edit2,
  Trash2,
  ExternalLink
} from "lucide-react";
import {
  getStoredJobs,
  setStoredJobs,
  addNotificationItem
} from "../utils/storage";
import { useToast } from "../contexts/ToastContext";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import JobModal from "../components/jobs/JobModal";

const columns = [
  { id: "Wishlist", title: "Wishlist", color: "text-gray-600" },
  { id: "Applied", title: "Applied", color: "text-blue-700" },
  { id: "Interview", title: "Interviewing", color: "text-indigo-700" },
  { id: "Offer", title: "Offers", color: "text-emerald-700" },
  { id: "Rejected", title: "Rejected", color: "text-red-700" }
];

export const Jobs = () => {
  const [jobs, setJobs] = useState(() => getStoredJobs());
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [draggedJobId, setDraggedJobId] = useState(null);
  const [dragOverCol, setDragOverCol] = useState(null);

  const { toastSuccess, toastInfo } = useToast();

  const handleSaveJob = (jobData) => {
    let updated;
    if (jobData.id) {
      updated = jobs.map((j) => (j.id === jobData.id ? jobData : j));
      toastSuccess(`Updated opportunity at ${jobData.company}`);
    } else {
      const newJob = { ...jobData, id: `job_${Date.now()}` };
      updated = [newJob, ...jobs];
      toastSuccess(`Added new application for ${jobData.company}`);
      addNotificationItem({
        title: "Job Application Tracked",
        message: `Added ${jobData.role} at ${jobData.company} (${jobData.status}).`,
        type: jobData.status === "Offer" ? "success" : "info",
        link: "/jobs"
      });
    }
    setJobs(updated);
    setStoredJobs(updated);
  };

  const handleDeleteJob = (jobId) => {
    const updated = jobs.filter((j) => j.id !== jobId);
    setJobs(updated);
    setStoredJobs(updated);
    toastInfo("Job opportunity removed.");
  };

  const handleStatusChange = (jobId, newStatus) => {
    const target = jobs.find((j) => j.id === jobId);
    if (!target || target.status === newStatus) return;
    const updated = jobs.map((j) => (j.id === jobId ? { ...j, status: newStatus } : j));
    setJobs(updated);
    setStoredJobs(updated);
    toastSuccess(`Moved application to ${newStatus}`);
    if (newStatus === "Interview" || newStatus === "Offer") {
      addNotificationItem({
        title: newStatus === "Offer" ? "Offer Received!" : "Interview Stage",
        message: `${target.company} (${target.role}) moved to ${newStatus}.`,
        type: newStatus === "Offer" ? "success" : "warning",
        link: "/jobs"
      });
    }
  };

  const handleDragStart = (e, jobId) => {
    setDraggedJobId(jobId);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", jobId);
  };

  const handleDragOverColumn = (e, colId) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (dragOverCol !== colId) setDragOverCol(colId);
  };

  const handleDropOnColumn = (e, colId) => {
    e.preventDefault();
    const jobId = e.dataTransfer.getData("text/plain") || draggedJobId;
    setDragOverCol(null);
    setDraggedJobId(null);
    if (jobId) {
      handleStatusChange(jobId, colId);
    }
  };

  const openAddModal = () => {
    setEditingJob(null);
    setModalOpen(true);
  };

  const openEditModal = (job) => {
    setEditingJob(job);
    setModalOpen(true);
  };

  const q = searchQuery.toLowerCase().trim();
  const filteredJobs = jobs.filter((job) => {
    const matchSearch =
      !q ||
      job.company.toLowerCase().includes(q) ||
      job.role.toLowerCase().includes(q) ||
      job.location?.toLowerCase().includes(q);
    const matchStatus = statusFilter === "ALL" || job.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalCount = jobs.length;
  const interviewCount = jobs.filter((j) => j.status === "Interview").length;
  const offerCount = jobs.filter((j) => j.status === "Offer").length;
  const appliedCount = jobs.filter((j) => j.status === "Applied").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center border-b border-gray-200 pb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-600">
            <Briefcase className="h-4 w-4" />
            <span>Application Tracking</span>
          </div>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-[#1E3A8A] sm:text-2xl">
            Job Pipeline Kanban
          </h1>
          <p className="mt-0.5 text-xs sm:text-sm text-gray-500">
            Track your job hunt progress from initial wishlist to final formal offer.
          </p>
        </div>

        <Button variant="primary" size="md" onClick={openAddModal} icon={Plus}>
          Add Job Opportunity
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-2xs">
          <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Total Tracked</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {totalCount}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-2xs">
          <p className="text-xs text-blue-700 font-medium uppercase tracking-wider">Applied</p>
          <p className="text-2xl font-bold text-blue-600 mt-1">
            {appliedCount}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-2xs">
          <p className="text-xs text-indigo-700 font-medium uppercase tracking-wider">In Interview</p>
          <p className="text-2xl font-bold text-indigo-600 mt-1">
            {interviewCount}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-2xs">
          <p className="text-xs text-emerald-700 font-medium uppercase tracking-wider">Offers Received</p>
          <p className="text-2xl font-bold text-emerald-600 mt-1">
            {offerCount}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="w-full sm:w-80">
          <Input
            placeholder="Search company, role, or city..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={Search}
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {["ALL", "Wishlist", "Applied", "Interview", "Offer", "Rejected"].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                statusFilter === status
                  ? "bg-blue-600 text-white shadow-2xs font-semibold"
                  : "bg-white text-gray-600 hover:text-gray-900 border border-gray-200"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-5 items-start">
        {columns.map((col) => {
          const colJobs = filteredJobs.filter((j) => j.status === col.id);
          return (
            <div
              key={col.id}
              onDragOver={(e) => handleDragOverColumn(e, col.id)}
              onDragLeave={() => setDragOverCol((prev) => (prev === col.id ? null : prev))}
              onDrop={(e) => handleDropOnColumn(e, col.id)}
              className={`flex flex-col rounded-xl border p-3 min-h-[460px] transition-colors ${
                dragOverCol === col.id
                  ? "border-blue-500 bg-blue-50/50"
                  : "border-gray-200 bg-gray-50/70"
              }`}
            >
              <div className="mb-2.5 flex items-center justify-between px-1">
                <span className={`text-xs font-bold uppercase tracking-wider ${col.color}`}>
                  {col.title}
                </span>
                <span className="flex h-5 items-center justify-center rounded bg-white px-1.5 text-[11px] font-mono font-medium text-gray-600 border border-gray-200">
                  {colJobs.length}
                </span>
              </div>

              <div className="space-y-2.5 flex-1">
                {colJobs.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-gray-200 p-6 text-center text-xs text-gray-400">
                    No jobs
                  </div>
                ) : (
                  colJobs.map((job) => (
                    <div
                      key={job.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, job.id)}
                      onDragEnd={() => {
                        setDraggedJobId(null);
                        setDragOverCol(null);
                      }}
                      className={`group cursor-grab active:cursor-grabbing rounded-lg border border-gray-200 bg-white p-3.5 shadow-2xs transition hover:border-gray-300 space-y-2 ${
                        draggedJobId === job.id ? "opacity-50" : ""
                      }`}
                    >
                      <div className="flex items-start justify-between gap-1">
                        <div className="min-w-0">
                          <h4 className="text-xs font-semibold text-gray-900 line-clamp-1">
                            {job.role}
                          </h4>
                          <p className="text-[11px] font-medium text-blue-600 mt-0.5 truncate">
                            {job.company}
                          </p>
                        </div>

                        <div className="flex items-center gap-0.5 shrink-0 opacity-70 group-hover:opacity-100">
                          {job.url && (
                            <a
                              href={job.url.startsWith("http") ? job.url : `https://${job.url}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded p-1 text-gray-400 hover:text-blue-600"
                              title="Open job link"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => openEditModal(job)}
                            className="rounded p-1 text-gray-400 hover:text-blue-600"
                            title="Edit job"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteJob(job.id)}
                            className="rounded p-1 text-gray-400 hover:text-red-600"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="space-y-0.5 text-[10px] text-gray-500 font-medium">
                        {job.location && (
                          <div className="flex items-center gap-1.5 truncate">
                            <MapPin className="w-3 h-3 text-gray-400 shrink-0" />
                            <span className="truncate">{job.location}</span>
                          </div>
                        )}
                        {job.salary && (
                          <div className="flex items-center gap-1.5 truncate text-emerald-700 font-medium">
                            <DollarSign className="w-3 h-3 shrink-0" />
                            <span className="truncate">{job.salary}</span>
                          </div>
                        )}
                        {job.appliedDate && (
                          <div className="flex items-center gap-1.5 font-mono text-gray-400">
                            <Calendar className="w-3 h-3 text-gray-400 shrink-0" />
                            <span>{job.appliedDate}</span>
                          </div>
                        )}
                      </div>

                      {job.notes && (
                        <p className="text-[10px] text-gray-600 line-clamp-2 bg-gray-50 p-2 rounded border border-gray-100">
                          {job.notes}
                        </p>
                      )}

                      <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                        <span className="text-[9px] text-gray-400 uppercase font-semibold tracking-wider">
                          Move:
                        </span>
                        <select
                          value={job.status}
                          onChange={(e) => handleStatusChange(job.id, e.target.value)}
                          className="text-[10px] font-medium bg-white text-gray-700 border border-gray-200 rounded px-1.5 py-0.5 outline-none cursor-pointer"
                        >
                          {columns.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      <JobModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        jobToEdit={editingJob}
        onSave={handleSaveJob}
      />
    </div>
  );
};

export default Jobs;
