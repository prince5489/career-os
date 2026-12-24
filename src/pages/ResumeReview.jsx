import { useState, useRef } from "react";
import {
  FileCheck2,
  UploadCloud,
  FileText,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  CheckSquare,
  Square,
  Copy,
  Check
} from "lucide-react";
import { exampleResumeText } from "../data/initialData";
import { analyzeResumeLocally, formatResumeDataAsText } from "../utils/mockAI";
import {
  getStoredResumeData,
  getStoredResumeReview,
  setStoredResumeReview,
  getStoredResumeChecklist,
  setStoredResumeChecklist,
  addNotificationItem
} from "../utils/storage";
import { useToast } from "../contexts/ToastContext";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import ScoreCard from "../components/common/ScoreCard";
import Badge from "../components/common/Badge";

export const ResumeReview = () => {
  const [inputMode, setInputMode] = useState("file");
  const [file, setFile] = useState(null);
  const [resumeText, setResumeText] = useState("");
  const [jobRole, setJobRole] = useState("Flutter Developer");
  const [isDragging, setIsDragging] = useState(false);
  const [result, setResult] = useState(() => getStoredResumeReview());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [checklist, setChecklist] = useState(() => getStoredResumeChecklist());
  const [copied, setCopied] = useState(false);

  const fileInputRef = useRef(null);
  const { toastSuccess, toastError, toastInfo } = useToast();

  const handleProcessFile = (selectedFile) => {
    if (!selectedFile) return;
    setError("");

    if (selectedFile.type === "application/pdf" || selectedFile.name.endsWith(".pdf")) {
      setFile(selectedFile);
      setInputMode("file");
      toastInfo(`Loaded PDF: ${selectedFile.name}`);
      return;
    }

    if (
      selectedFile.type.startsWith("text/") ||
      selectedFile.name.endsWith(".txt") ||
      selectedFile.name.endsWith(".md")
    ) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setResumeText(e.target?.result || "");
        setInputMode("text");
        setFile(null);
        toastSuccess(`Loaded text file: ${selectedFile.name}`);
      };
      reader.onerror = () => {
        setError("Failed to read text file.");
      };
      reader.readAsText(selectedFile);
      return;
    }

    setError("Please upload a PDF or text (.txt, .md) file.");
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files?.[0]) {
      handleProcessFile(e.dataTransfer.files[0]);
    }
  };

  const handleLoadExample = () => {
    setResumeText(exampleResumeText);
    setInputMode("text");
    setJobRole("Flutter Developer");
    setError("");
    toastSuccess("Loaded example Flutter Developer resume!");
  };

  const handleLoadSavedResume = () => {
    const saved = getStoredResumeData();
    const formatted = formatResumeDataAsText(saved);
    if (!formatted) {
      toastError("No saved resume data found in Resume Builder.");
      return;
    }
    setResumeText(formatted);
    setInputMode("text");
    setJobRole(saved?.personalInfo?.jobTitle || "Flutter Developer");
    setError("");
    toastSuccess("Loaded your saved resume from Resume Builder!");
  };

  const extractReadablePdfText = async (pdfFile) => {
    try {
      const buffer = await pdfFile.arrayBuffer();
      const raw = new TextDecoder("latin1").decode(buffer);
      const matches = raw.match(/\(([^()]{3,})\)/g) || [];
      const cleaned = matches
        .map((s) => s.slice(1, -1).replace(/\\[nrt]/g, " "))
        .filter((s) => /[a-zA-Z]{2,}/.test(s))
        .join(" ");
      return cleaned.trim();
    } catch {
      return "";
    }
  };

  const persistResult = (data) => {
    const enriched = {
      ...data,
      analyzed_at: data.analyzed_at || new Date().toISOString(),
      job_role: jobRole.trim() || "Software Engineer"
    };
    setResult(enriched);
    setStoredResumeReview(enriched);
    addNotificationItem({
      title: "Resume Analysis Complete",
      message: `Scored ${enriched.overall_score}/100 (${enriched.ats_compatibility} ATS Match) for ${enriched.job_role}.`,
      type: "success",
      link: "/resume-review"
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (inputMode === "file" && !file) {
      setError("Please drop or upload your resume PDF file.");
      toastError("Please select a resume file first.");
      return;
    }

    if (inputMode === "text" && !resumeText.trim()) {
      setError("Please enter or paste your resume text.");
      toastError("Resume text cannot be empty.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const apiUrl = import.meta.env.VITE_REVIEW_API_URL?.trim().replace(/\/+$/, "");
      if (!apiUrl) {
        setError("Resume review is unavailable. Configure VITE_REVIEW_API_URL and restart the app.");
        return;
      }
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000);

      let response;
      try {
        if (inputMode === "file" && file) {
          const formData = new FormData();
          formData.append("file", file);
          if (jobRole.trim()) {
            formData.append("job_role", jobRole.trim());
          }

          response = await fetch(
            `${apiUrl}/review/pdf`,
            {
              method: "POST",
              body: formData,
              signal: controller.signal
            }
          );
        } else {
          response = await fetch(
            `${apiUrl}/review/text`,
            {
              method: "POST",
              headers: {
                Accept: "application/json",
                "Content-Type": "application/json"
              },
              body: JSON.stringify({
                resume_text: resumeText,
                job_role: jobRole || ""
              }),
              signal: controller.signal
            }
          );
        }
      } finally {
        clearTimeout(timeoutId);
      }

      const data = await response.json();

      if (!response.ok) {
        const errorMsg =
          typeof data?.detail === "string"
            ? data.detail
            : data?.detail?.[0]?.msg || "Failed to review resume.";
        throw new Error(errorMsg);
      }

      persistResult({ ...data, source: "cloud" });
      toastSuccess("Resume analysis complete!");
    } catch (err) {
      console.warn("Cloud reviewer unavailable, switching to local ATS engine:", err);

      let textForFallback = resumeText;
      if (inputMode === "file" && file) {
        const extracted = await extractReadablePdfText(file);
        if (extracted.length >= 60) {
          textForFallback = extracted;
        } else {
          textForFallback = formatResumeDataAsText(getStoredResumeData());
          toastInfo(
            "Cloud API unreachable; analyzed your saved Resume Builder profile locally. Paste text for custom PDFs."
          );
        }
      }

      await new Promise((res) => setTimeout(res, 450));
      const localResult = analyzeResumeLocally(
        textForFallback,
        jobRole.trim() || "Software Engineer"
      );
      persistResult(localResult);
      toastSuccess("Analysis complete using built-in ATS Engine!");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setResumeText("");
    setFile(null);
    setJobRole("Flutter Developer");
    setResult(null);
    setError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const toggleChecklistItem = (key) => {
    setChecklist((prev) => {
      const updated = { ...prev, [key]: !prev[key] };
      setStoredResumeChecklist(updated);
      return updated;
    });
  };

  const handleCopyFeedback = () => {
    if (!result) return;
    const summary = `Resume Overall Score: ${result.overall_score}/100\nATS: ${result.ats_compatibility}\n\nStrengths:\n${result.strengths.map(s => `• ${s}`).join("\n")}\n\nWeaknesses:\n${result.weaknesses.map(w => `• ${w}`).join("\n")}\n\nSuggestions:\n${result.suggestions.map(sg => `• ${sg}`).join("\n")}`;
    navigator.clipboard.writeText(summary);
    setCopied(true);
    toastSuccess("Review feedback copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center border-b border-gray-200 pb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-600">
            <Sparkles className="h-4 w-4" />
            <span>AI Resume Optimization & Diagnostics</span>
          </div>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-[#1E3A8A] sm:text-2xl">
            AI Resume Reviewer & ATS Analyzer
          </h1>
          <p className="mt-0.5 text-xs sm:text-sm text-gray-500">
            Get instant ATS scores, identify strengths, weaknesses, and extract role-specific keywords.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="lightBlue"
            size="sm"
            onClick={handleLoadSavedResume}
            icon={FileText}
          >
            Use Saved Resume
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleLoadExample}
            icon={Sparkles}
          >
            Load Example Resume
          </Button>
          {result && (
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyFeedback}
              icon={copied ? Check : Copy}
            >
              {copied ? "Copied" : "Copy Feedback"}
            </Button>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Column: Input Form & Upload */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-2xs">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-gray-700">
                Input Resume Details
              </h2>

              <div className="flex rounded-lg bg-gray-100 p-1 text-xs border border-gray-200">
                <button
                  type="button"
                  onClick={() => setInputMode("file")}
                  className={`flex items-center gap-1.5 rounded-md px-3 py-1 font-medium transition cursor-pointer ${
                    inputMode === "file"
                      ? "bg-white text-blue-700 shadow-2xs font-semibold"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <UploadCloud className="h-3.5 w-3.5" />
                  Upload PDF
                </button>

                <button
                  type="button"
                  onClick={() => setInputMode("text")}
                  className={`flex items-center gap-1.5 rounded-md px-3 py-1 font-medium transition cursor-pointer ${
                    inputMode === "text"
                      ? "bg-white text-blue-700 shadow-2xs font-semibold"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" />
                  Paste Text
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                id="jobRole"
                label="Target Job Role"
                placeholder="e.g. Flutter Developer, Senior React Engineer"
                value={jobRole}
                onChange={(e) => setJobRole(e.target.value)}
                helperText="Optional: Tailors keyword and ATS matching to this specific job title."
              />

              {inputMode === "file" ? (
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-gray-700">
                    Resume Document (PDF / TXT)
                  </label>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.txt,.md"
                    onChange={(e) => e.target.files?.[0] && handleProcessFile(e.target.files[0])}
                    className="hidden"
                    id="resume-file-input"
                  />

                  {!file ? (
                    <div
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className={`group flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-7 text-center cursor-pointer transition-all ${
                        isDragging
                          ? "border-blue-500 bg-blue-50/60"
                          : "border-gray-200 bg-gray-50/50 hover:border-gray-300 hover:bg-gray-50"
                      }`}
                      style={{ minHeight: "240px" }}
                    >
                      <div className="mb-2.5 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-blue-600 border border-blue-100 transition group-hover:bg-blue-100">
                        <UploadCloud className="h-6 w-6" />
                      </div>

                      <p className="text-xs font-semibold text-gray-900">
                        {isDragging ? "Drop resume PDF here" : "Drag & drop resume PDF here"}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        or <span className="font-medium text-blue-600 underline">browse file</span> from computer
                      </p>

                      <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 text-[10px] text-gray-500 font-medium border border-gray-200">
                        <span>PDF, TXT, Markdown supported</span>
                      </div>
                    </div>
                  ) : (
                    <div
                      className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-gray-50/50 p-6"
                      style={{ minHeight: "240px" }}
                    >
                      <div className="w-full max-w-sm rounded-lg border border-gray-200 bg-white p-3.5 shadow-2xs">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600 font-bold text-sm border border-red-200">
                            📄
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-semibold text-gray-900">
                              {file.name}
                            </p>
                            <p className="text-[11px] text-gray-500 font-mono">
                              {(file.size / 1024).toFixed(1)} KB
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setFile(null)}
                            className="rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-red-600"
                          >
                            ✕
                          </button>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="mt-3 text-xs font-medium text-blue-600 hover:underline cursor-pointer"
                      >
                        Choose another file
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor="resume-text"
                      className="block text-xs font-medium text-gray-700"
                    >
                      Resume Content
                    </label>
                    <span className="text-xs text-gray-400 font-mono">
                      {resumeText.length} characters
                    </span>
                  </div>

                  <textarea
                    id="resume-text"
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    placeholder="Paste your full resume text here..."
                    rows={11}
                    className="w-full resize-none rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              )}

              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                  {error}
                </div>
              )}

              <div className="flex gap-2.5 pt-1">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  loading={loading}
                  className="flex-1 text-xs font-semibold"
                >
                  {loading ? "Analyzing Resume..." : "Analyze with AI"}
                </Button>

                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  disabled={loading}
                  onClick={handleClear}
                  icon={RotateCcw}
                  className="text-xs"
                >
                  Clear
                </Button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Column: AI Analysis Results */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-2xs">
            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-4">
              AI Analysis Diagnostics
            </h2>

            {!result && !loading && (
              <div className="flex min-h-[340px] flex-col items-center justify-center p-6 text-center">
                <div className="mb-3.5 flex h-13 w-13 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
                  <FileCheck2 className="h-6 w-6" />
                </div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Ready to Analyze
                </h3>
                <p className="mt-1 max-w-xs text-xs text-gray-500">
                  Upload a PDF resume or click "Load Example Resume" to run full ATS diagnostics and review.
                </p>
                <div className="mt-4">
                  <Button variant="secondary" size="sm" onClick={handleLoadExample}>
                    Try Example Resume
                  </Button>
                </div>
              </div>
            )}

            {loading && (
              <div className="flex min-h-[340px] flex-col items-center justify-center p-6 text-center space-y-3">
                <div className="h-9 w-9 animate-spin rounded-full border-3 border-gray-200 border-t-blue-600" />
                <h3 className="text-sm font-semibold text-gray-900">
                  Reviewing Resume...
                </h3>
                <p className="text-xs text-gray-500 max-w-xs">
                  Parsing sections, checking ATS compatibility, and generating suggestions...
                </p>
              </div>
            )}

            {result && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="flex flex-col items-center justify-center rounded-lg border border-gray-200 bg-white p-3.5 text-center">
                    <ScoreCard
                      score={result.overall_score}
                      maxScore={100}
                      title="Overall Quality"
                      size={110}
                      strokeWidth={9}
                    />
                  </div>

                  <div className="flex flex-col items-center justify-center rounded-lg border border-gray-200 bg-white p-3.5 text-center">
                    <span className="text-xs font-medium uppercase tracking-wider text-gray-500">
                      ATS Match Tier
                    </span>
                    <span
                      className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase ${
                        result.ats_compatibility?.toLowerCase() === "high"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : result.ats_compatibility?.toLowerCase() === "medium"
                          ? "bg-amber-50 text-amber-700 border border-amber-200"
                          : "bg-red-50 text-red-700 border border-red-200"
                      }`}
                    >
                      {result.ats_compatibility} Match
                    </span>
                    <p className="mt-2 text-[11px] text-gray-400">
                      Target: {result.job_role || jobRole || "Software Engineer"}
                    </p>
                    {result.source === "local" && (
                      <Badge variant="blue" size="xs" className="mt-1.5">
                        Local ATS Engine
                      </Badge>
                    )}
                  </div>
                </div>

                {(result.matched_keywords?.length > 0 || result.missing_keywords?.length > 0) && (
                  <div className="rounded-lg border border-gray-200 bg-gray-50/50 p-3.5 space-y-2.5 text-xs">
                    {result.matched_keywords?.length > 0 && (
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 mb-1.5">
                          Matched Keywords ({result.matched_keywords.length})
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {result.matched_keywords.slice(0, 12).map((kw) => (
                            <span
                              key={kw}
                              className="rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700"
                            >
                              {kw}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {result.missing_keywords?.length > 0 && (
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-amber-700 mb-1.5">
                          Suggested Keywords to Add
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {result.missing_keywords.slice(0, 8).map((kw) => (
                            <span
                              key={kw}
                              className="rounded border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-800"
                            >
                              + {kw}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Strengths */}
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold text-emerald-800 uppercase tracking-wider">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>Key Strengths</span>
                  </div>
                  <ul className="space-y-1.5">
                    {result.strengths?.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-emerald-900 leading-relaxed">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Weaknesses */}
                <div className="rounded-lg border border-red-200 bg-red-50/50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold text-red-800 uppercase tracking-wider">
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                    <span>Areas for Improvement</span>
                  </div>
                  <ul className="space-y-1.5">
                    {result.weaknesses?.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-red-900 leading-relaxed">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-red-600 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Suggestions */}
                <div className="rounded-lg border border-blue-200 bg-blue-50/50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold text-blue-900 uppercase tracking-wider">
                    <Lightbulb className="h-4 w-4 text-blue-600" />
                    <span>Actionable Recommendations</span>
                  </div>
                  <ul className="space-y-1.5">
                    {result.suggestions?.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-blue-950 leading-relaxed">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Checklist */}
                <div className="rounded-lg border border-gray-200 bg-gray-50/60 p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-2.5">
                    Resume Polish Checklist
                  </h4>
                  <div className="space-y-1.5 text-xs">
                    <div
                      onClick={() => toggleChecklistItem("quantifyMetrics")}
                      className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-gray-100"
                    >
                      {checklist.quantifyMetrics ? (
                        <CheckSquare className="h-4 w-4 text-blue-600 shrink-0" />
                      ) : (
                        <Square className="h-4 w-4 text-gray-400 shrink-0" />
                      )}
                      <span className={checklist.quantifyMetrics ? "line-through text-gray-400" : "text-gray-700"}>
                        Quantify accomplishments with numbers (%, $, latency).
                      </span>
                    </div>

                    <div
                      onClick={() => toggleChecklistItem("addKeywords")}
                      className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-gray-100"
                    >
                      {checklist.addKeywords ? (
                        <CheckSquare className="h-4 w-4 text-blue-600 shrink-0" />
                      ) : (
                        <Square className="h-4 w-4 text-gray-400 shrink-0" />
                      )}
                      <span className={checklist.addKeywords ? "line-through text-gray-400" : "text-gray-700"}>
                        Incorporate keywords from target {jobRole || "software engineering"} job descriptions.
                      </span>
                    </div>

                    <div
                      onClick={() => toggleChecklistItem("actionVerbs")}
                      className="flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-gray-100"
                    >
                      {checklist.actionVerbs ? (
                        <CheckSquare className="h-4 w-4 text-blue-600 shrink-0" />
                      ) : (
                        <Square className="h-4 w-4 text-gray-400 shrink-0" />
                      )}
                      <span className={checklist.actionVerbs ? "line-through text-gray-400" : "text-gray-700"}>
                        Begin each bullet point with strong active verbs (Architected, Deployed, Reduced).
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeReview;
