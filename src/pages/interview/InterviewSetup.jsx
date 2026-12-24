import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bot,
  Check,
  ArrowRight,
  Sparkles,
  History,
  Trash2,
  Eye
} from "lucide-react";
import Button from "../../components/common/Button";
import Badge from "../../components/common/Badge";
import { getStoredInterviewHistory, setStoredInterviewHistory } from "../../utils/storage";
import { useToast } from "../../contexts/ToastContext";

const jobRoles = [
  { id: "Flutter Developer", label: "Flutter Developer", desc: "Dart, GetX, BLoC, Architecture, Widgets, REST APIs", icon: "📱" },
  { id: "React Developer", label: "React Developer", desc: "React 19, Hooks, Virtual DOM, State, Performance", icon: "⚛️" },
  { id: "Backend Developer", label: "Backend Developer", desc: "Node.js, Databases, Caching, REST, Security", icon: "⚙️" },
  { id: "Full Stack Developer", label: "Full Stack Developer", desc: "End-to-end architecture, API design, DevOps", icon: "🌐" },
  { id: "Software Engineer", label: "Software Engineer", desc: "DSA, System Design, SOLID, Behavioral STAR", icon: "💻" }
];

const experienceLevels = [
  { id: "Fresher", label: "Fresher / Student" },
  { id: "0-1 Years", label: "0 - 1 Years" },
  { id: "1-3 Years", label: "1 - 3 Years" },
  { id: "3+ Years", label: "3+ Years (Senior)" }
];

const interviewTypes = [
  { id: "Technical", label: "Technical Deep-Dive", desc: "Coding principles, frameworks & architecture" },
  { id: "Behavioral", label: "Behavioral & STAR", desc: "Teamwork, conflict resolution & leadership" },
  { id: "Mixed", label: "Full Round (Mixed)", desc: "Technical concepts + situational questions" }
];

const difficulties = ["Easy", "Medium", "Hard"];
const questionCounts = [5, 10, 15];

export const InterviewSetup = () => {
  const [selectedRole, setSelectedRole] = useState("Flutter Developer");
  const [selectedExp, setSelectedExp] = useState("1-3 Years");
  const [selectedType, setSelectedType] = useState("Technical");
  const [selectedDifficulty, setSelectedDifficulty] = useState("Medium");
  const [questionCount, setQuestionCount] = useState(5);

  const navigate = useNavigate();
  const { toastInfo } = useToast();
  const [pastHistory, setPastHistory] = useState(() => getStoredInterviewHistory());

  const handleDeleteHistoryItem = (id) => {
    const updated = pastHistory.filter((item) => item.id !== id);
    setPastHistory(updated);
    setStoredInterviewHistory(updated);
    toastInfo("Interview history entry removed.");
  };

  const handleViewPastReport = (item) => {
    if (!item.report) return;
    navigate("/interview/result", {
      state: {
        report: item.report,
        config: {
          role: item.role,
          experience: item.experience,
          type: item.type,
          difficulty: item.difficulty,
          count: item.totalQuestions
        }
      }
    });
  };

  const handleStartInterview = () => {
    navigate("/interview/session", {
      state: {
        role: selectedRole,
        experience: selectedExp,
        type: selectedType,
        difficulty: selectedDifficulty,
        count: questionCount
      }
    });
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center border-b border-gray-200 pb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-600">
            <Bot className="h-4 w-4" />
            <span>AI Mock Interview Simulator</span>
          </div>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-[#1E3A8A] sm:text-2xl">
            Configure Interview Session
          </h1>
          <p className="mt-0.5 text-xs sm:text-sm text-gray-500">
            Select your target role, difficulty, and question depth to start interactive voice or text practice.
          </p>
        </div>

        {pastHistory.length > 0 && (
          <div className="rounded-lg border border-gray-200 bg-white px-3.5 py-1.5 text-xs shadow-2xs">
            <span className="text-gray-500">Past Average:</span>{" "}
            <span className="font-semibold text-blue-600">
              {Math.round(
                pastHistory.reduce((a, b) => a + b.overallScore, 0) /
                  pastHistory.length
              )}
              % ({pastHistory.length} completed)
            </span>
          </div>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Config Controls */}
        <div className="lg:col-span-8 space-y-5">
          {/* Step 1: Select Job Role */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-2xs">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-2 mb-3">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-blue-600 text-[11px] font-bold border border-blue-200">
                1
              </span>
              Target Job Role
            </label>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {jobRoles.map((role) => (
                <div
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3.5 transition-all ${
                    selectedRole === role.id
                      ? "border-blue-600 bg-blue-50/60 ring-1 ring-blue-600"
                      : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50/50"
                  }`}
                >
                  <span className="text-2xl">{role.icon}</span>
                  <div className="min-w-0 flex-1">
                    <p className={`text-xs font-semibold ${selectedRole === role.id ? "text-blue-900" : "text-gray-900"}`}>
                      {role.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-gray-500 line-clamp-2">
                      {role.desc}
                    </p>
                  </div>
                  {selectedRole === role.id && (
                    <Check className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Step 2: Experience & Focus */}
          <div className="grid gap-5 sm:grid-cols-2">
            {/* Experience Level */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-2xs">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-2 mb-3">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-blue-600 text-[11px] font-bold border border-blue-200">
                  2
                </span>
                Experience Level
              </label>

              <div className="space-y-2">
                {experienceLevels.map((exp) => (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => setSelectedExp(exp.id)}
                    className={`flex w-full items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors ${
                      selectedExp === exp.id
                        ? "border-blue-600 bg-blue-50/60 font-semibold text-blue-900"
                        : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <span>{exp.label}</span>
                    {selectedExp === exp.id && <Check className="h-4 w-4 text-blue-600" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Interview Type */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-2xs">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-2 mb-3">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-blue-600 text-[11px] font-bold border border-blue-200">
                  3
                </span>
                Interview Focus
              </label>

              <div className="space-y-2">
                {interviewTypes.map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setSelectedType(type.id)}
                    className={`flex w-full flex-col rounded-lg border p-3 text-left transition-colors ${
                      selectedType === type.id
                        ? "border-blue-600 bg-blue-50/60"
                        : "border-gray-200 bg-white hover:bg-gray-50"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className={`text-xs font-semibold ${selectedType === type.id ? "text-blue-900" : "text-gray-900"}`}>
                        {type.label}
                      </span>
                      {selectedType === type.id && <Check className="h-3.5 w-3.5 text-blue-600" />}
                    </div>
                    <span className="text-[11px] text-gray-500 mt-0.5">
                      {type.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Step 3: Difficulty & Question Count */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-2xs">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-gray-700 block mb-2">
                  Difficulty Rating
                </label>
                <div className="flex rounded-lg bg-gray-100 p-1 border border-gray-200">
                  {difficulties.map((diff) => (
                    <button
                      key={diff}
                      type="button"
                      onClick={() => setSelectedDifficulty(diff)}
                      className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-colors ${
                        selectedDifficulty === diff
                          ? "bg-white text-blue-700 shadow-2xs font-semibold"
                          : "text-gray-600 hover:text-gray-900"
                      }`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-gray-700 block mb-2">
                  Question Count
                </label>
                <div className="flex rounded-lg bg-gray-100 p-1 border border-gray-200">
                  {questionCounts.map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => setQuestionCount(cnt)}
                      className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-colors ${
                        questionCount === cnt
                          ? "bg-white text-blue-700 shadow-2xs font-semibold"
                          : "text-gray-600 hover:text-gray-900"
                      }`}
                    >
                      {cnt} Qs
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Summary Card & Start Button */}
        <div className="lg:col-span-4">
          <div className="sticky top-20 rounded-xl border border-gray-200 bg-white p-5 shadow-2xs space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900">
              Session Configuration
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Target Role:</span>
                <span className="font-semibold text-blue-700">
                  {selectedRole}
                </span>
              </div>

              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Experience:</span>
                <span className="font-medium text-gray-800">
                  {selectedExp}
                </span>
              </div>

              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Interview Type:</span>
                <span className="font-medium text-gray-800">
                  {selectedType}
                </span>
              </div>

              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Difficulty:</span>
                <span className="font-semibold text-gray-800">
                  {selectedDifficulty}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Questions:</span>
                <span className="font-semibold text-gray-900">
                  {questionCount} Qs (~{questionCount * 2} mins)
                </span>
              </div>
            </div>

            <div className="rounded-lg border border-blue-100 bg-blue-50/60 p-3.5 text-xs">
              <p className="font-semibold text-blue-900 flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-blue-600" />
                <span>Voice Recognition Active</span>
              </p>
              <p className="mt-1 text-[11px] text-blue-800/80 leading-relaxed">
                You can answer questions by speaking aloud into your microphone or typing directly.
              </p>
            </div>

            <Button
              variant="primary"
              size="lg"
              onClick={handleStartInterview}
              className="w-full text-sm font-semibold"
            >
              <span>Start Interview Simulation</span>
              <ArrowRight className="h-4 w-4 ml-1.5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Recent Interview History */}
      {pastHistory.length > 0 && (
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2">
              <History className="h-4 w-4 text-blue-600" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-800">
                Recent Interview History
              </h3>
            </div>
            <Badge variant="blue" size="xs">
              {pastHistory.length} Sessions
            </Badge>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {pastHistory.slice(0, 6).map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-lg border border-gray-200 bg-gray-50/50 p-3.5 space-y-2.5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-xs font-semibold text-gray-900 line-clamp-1">
                      {item.role}
                    </h4>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        item.overallScore >= 80
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : item.overallScore >= 65
                          ? "bg-blue-50 text-blue-700 border border-blue-200"
                          : "bg-amber-50 text-amber-800 border border-amber-200"
                      }`}
                    >
                      {item.overallScore}%
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-gray-500">
                    {item.type} • {item.difficulty} • {item.experience}
                  </p>
                  <p className="mt-0.5 text-[10px] text-gray-400">
                    {new Date(item.date).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                      year: "numeric"
                    })}{" "}
                    • {item.completedQuestions}/{item.totalQuestions} answered
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-gray-200/70">
                  {item.report ? (
                    <button
                      type="button"
                      onClick={() => handleViewPastReport(item)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:underline cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View Report
                    </button>
                  ) : (
                    <span className="text-[10px] text-gray-400">Summary saved</span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDeleteHistoryItem(item.id)}
                    className="rounded p-1 text-gray-400 hover:text-red-600 cursor-pointer"
                    title="Delete entry"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default InterviewSetup;
