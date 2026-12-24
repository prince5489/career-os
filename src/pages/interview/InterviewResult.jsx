import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import {
  Award,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Bot,
  BookOpen,
  Sparkles
} from "lucide-react";
import Button from "../../components/common/Button";
import ScoreCard from "../../components/common/ScoreCard";
import ProgressBar from "../../components/common/ProgressBar";
import Badge from "../../components/common/Badge";

export const InterviewResult = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const report = location.state?.report;
  const config = location.state?.config || { role: "Flutter Developer" };

  useEffect(() => {
    if (report && report.overallScore >= 70) {
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 },
          colors: ["#2563eb", "#3b82f6", "#60a5fa", "#93c5fd"]
        });
      } catch (e) {
        console.warn(e);
      }
    }
  }, [report]);

  if (!report) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center p-8 text-center">
        <h3 className="text-base font-semibold text-gray-900">
          No Interview Report Found
        </h3>
        <p className="mt-1 text-xs text-gray-500">
          Please complete an interview session first to view detailed feedback.
        </p>
        <Button
          variant="primary"
          size="sm"
          onClick={() => navigate("/interview")}
          className="mt-4"
        >
          Start New Simulation
        </Button>
      </div>
    );
  }

  const {
    overallScore,
    technicalScore,
    communicationScore,
    problemSolvingScore,
    confidenceScore,
    questionReviews = [],
    strengths = [],
    areasToImprove = [],
    recommendedTopics = []
  } = report;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center border-b border-gray-200 pb-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-600">
            <Award className="h-4 w-4" />
            <span>AI Simulation Report</span>
          </div>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-[#1E3A8A] sm:text-2xl">
            Interview Performance Diagnostics
          </h1>
          <p className="mt-0.5 text-xs sm:text-sm text-gray-500">
            Target Role: <strong className="text-gray-900">{config.role}</strong> ({config.experience || "1-3 Years"} • {config.type || "Technical"})
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigate("/interview")}
            icon={RotateCcw}
          >
            New Session
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate("/dashboard")}
          >
            Back to Dashboard
          </Button>
        </div>
      </div>

      {/* Score Overview Bento */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        <div className="sm:col-span-2 rounded-xl border border-gray-200 bg-white p-6 text-center shadow-2xs">
          <ScoreCard
            score={overallScore}
            maxScore={100}
            title="Overall Readiness Score"
            subtitle="Weighted aggregate across all competencies"
            size={130}
            strokeWidth={10}
          />
          <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-semibold text-blue-800">
            <Sparkles className="h-3.5 w-3.5 text-blue-600" />
            {overallScore >= 80 ? "Interview Ready" : overallScore >= 65 ? "Proficient — Minor Polish" : "Needs Review"}
          </div>
        </div>

        <div className="sm:col-span-3 flex flex-col justify-center rounded-xl border border-gray-200 bg-white p-6 shadow-2xs space-y-3.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700">
            Competency Breakdown
          </h3>

          <ProgressBar
            label="Technical Depth & Accuracy"
            value={technicalScore}
            color="blue"
          />

          <ProgressBar
            label="Communication & Clarity"
            value={communicationScore}
            color="blue"
          />

          <ProgressBar
            label="Problem Solving & Trade-offs"
            value={problemSolvingScore}
            color="blue"
          />

          <ProgressBar
            label="Confidence & Structure"
            value={confidenceScore}
            color="blue"
          />
        </div>
      </div>

      {/* Strengths and Improvements */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold text-emerald-800 uppercase tracking-wider">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>Demonstrated Strengths</span>
          </div>
          <ul className="space-y-2">
            {strengths.map((st, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-emerald-900 leading-relaxed">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-600 shrink-0" />
                <span>{st}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-5">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold text-amber-800 uppercase tracking-wider">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            <span>Target Areas for Improvement</span>
          </div>
          <ul className="space-y-2">
            {areasToImprove.map((imp, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-amber-900 leading-relaxed">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-amber-600 shrink-0" />
                <span>{imp}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Question by Question Diagnostics */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-2xs space-y-5">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3.5">
          <div>
            <h3 className="text-sm font-bold text-gray-900">
              Question-by-Question Diagnostics
            </h3>
            <p className="text-xs text-gray-500">
              Detailed breakdown of answers and AI suggestions
            </p>
          </div>
          <Badge variant="blue" size="sm">
            {questionReviews.length} Questions
          </Badge>
        </div>

        <div className="space-y-4">
          {questionReviews.map((item, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-gray-200 bg-gray-50/40 p-4 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded bg-blue-100 text-xs font-bold text-blue-700">
                    Q{item.questionIndex}
                  </span>
                  <span className="rounded bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-600 border border-gray-200">
                    {item.category}
                  </span>
                </div>

                <span
                  className={`text-xs font-semibold ${
                    item.score >= 80
                      ? "text-blue-700"
                      : item.score >= 60
                      ? "text-amber-700"
                      : "text-red-600"
                  }`}
                >
                  Score: {item.score}/100
                </span>
              </div>

              <h4 className="text-xs sm:text-sm font-semibold text-gray-900">
                "{item.question}"
              </h4>

              <div className="rounded-lg bg-white p-3 text-xs border border-gray-200">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                  Candidate Answer:
                </p>
                <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                  {item.userAnswer}
                </p>
              </div>

              <div className="rounded-lg bg-blue-50/70 p-3 text-xs text-blue-950 border border-blue-100">
                <p className="text-[10px] font-bold text-blue-700 uppercase tracking-wider mb-1">
                  AI Feedback & Recommendation:
                </p>
                <p className="leading-relaxed">{item.feedback}</p>
              </div>

              {item.expectedPoints?.length > 0 && (
                <div className="text-xs space-y-1 pt-0.5">
                  <p className="font-medium text-gray-600">
                    Expected Key Concepts:
                  </p>
                  <ul className="list-disc list-inside space-y-0.5 text-gray-600 pl-1">
                    {item.expectedPoints.map((pt, pIdx) => (
                      <li key={pIdx}>{pt}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Study Topics */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-2xs">
        <div className="mb-4 flex items-center gap-2 text-sm font-bold text-gray-900">
          <BookOpen className="h-4.5 w-4.5 text-blue-600" />
          <span>Recommended Study Topics for {config.role}</span>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          {recommendedTopics.map((topic, i) => (
            <div
              key={i}
              className="flex items-center gap-2.5 rounded-lg border border-gray-200 bg-white p-3 text-xs font-medium text-gray-800 transition hover:border-blue-300"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-blue-50 text-blue-700 font-bold text-[11px] border border-blue-200">
                {i + 1}
              </span>
              <span>{topic}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5 pt-4 border-t border-gray-100">
          <Button
            variant="primary"
            size="md"
            onClick={() => navigate("/interview")}
            icon={Bot}
          >
            Start Another Simulation
          </Button>
          <Button
            variant="secondary"
            size="md"
            onClick={() => navigate("/resume-builder")}
          >
            Update Resume Profile
          </Button>
        </div>
      </div>
    </div>
  );
};

export default InterviewResult;
