import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FileCheck2,
  Bot,
  FileText,
  Briefcase,
  Sparkles,
  ArrowRight,
  Target,
  Zap,
  Award,
  ChevronRight
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import StatCard from "../components/common/StatCard";
import ScoreCard from "../components/common/ScoreCard";
import ProgressBar from "../components/common/ProgressBar";
import Button from "../components/common/Button";
import Badge from "../components/common/Badge";
import {
  getStoredJobs,
  getStoredInterviewHistory,
  getStoredResumeData,
  getStoredResumeReview,
  DATA_UPDATED_EVENT
} from "../utils/storage";

const loadDashboardSnapshot = () => ({
  jobs: getStoredJobs(),
  interviews: getStoredInterviewHistory(),
  resume: getStoredResumeData(),
  resumeReview: getStoredResumeReview()
});

export const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [snapshot, setSnapshot] = useState(loadDashboardSnapshot);

  useEffect(() => {
    const sync = () => setSnapshot(loadDashboardSnapshot());
    window.addEventListener(DATA_UPDATED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(DATA_UPDATED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const { jobs, interviews, resume, resumeReview } = snapshot;

  const currentHour = new Date().getHours();
  let greeting = "Good morning";
  if (currentHour >= 12 && currentHour < 17) greeting = "Good afternoon";
  else if (currentHour >= 17) greeting = "Good evening";

  const totalJobs = jobs.length;
  const offersCount = jobs.filter((j) => j.status === "Offer").length;
  const interviewsStageCount = jobs.filter((j) => j.status === "Interview").length;
  const activeInterviewsCount = interviews.length;
  const latestInterview = interviews[0];
  const latestInterviewScore = latestInterview?.overallScore || 0;
  const avgInterviewScore = interviews.length
    ? Math.round(interviews.reduce((sum, i) => sum + (i.overallScore || 0), 0) / interviews.length)
    : 0;

  const resumeScore = resumeReview?.overall_score ?? 86;
  const atsMatchPercent =
    resumeReview?.keyword_match_percent ??
    (resumeReview?.ats_compatibility === "High"
      ? 92
      : resumeReview?.ats_compatibility === "Medium"
      ? 72
      : resumeReview?.ats_compatibility === "Low"
      ? 48
      : 92);

  const profileFields = [
    user?.name,
    user?.role,
    user?.email,
    user?.phone,
    user?.location,
    user?.github,
    user?.linkedin,
    user?.portfolio,
    user?.bio,
    (user?.skills || []).length > 0
  ];
  const profileHealth = Math.round(
    (profileFields.filter(Boolean).length / profileFields.length) * 100
  );

  const skillsDepth = Math.min(100, Math.round(((resume?.skills?.length || 0) / 12) * 100));
  const applicationsGoal = Math.min(100, Math.round((totalJobs / 8) * 100));

  const formatShortDate = (iso) => {
    if (!iso) return "Recently";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  };

  const quickActions = [
    {
      title: "Practice AI Interview",
      description: "Interactive voice and technical simulations",
      icon: Bot,
      path: "/interview"
    },
    {
      title: "Review Resume & ATS",
      description: "Analyze keyword match and ATS score",
      icon: FileCheck2,
      path: "/resume-review"
    },
    {
      title: "Build Resume",
      description: "Generate clean ATS-optimized resumes",
      icon: FileText,
      path: "/resume-builder"
    },
    {
      title: "Track Applications",
      description: "Manage your active job pipeline",
      icon: Briefcase,
      path: "/jobs"
    }
  ];

  const recentActivities = [
    resumeReview
      ? {
          title: "Resume Review Completed",
          time: formatShortDate(resumeReview.analyzed_at),
          desc: `ATS analyzed for ${resumeReview.job_role || user?.role || "Target Role"} (Score ${resumeReview.overall_score}/100).`,
          icon: FileCheck2
        }
      : {
          title: "Resume Ready to Scan",
          time: "Pending",
          desc: "Run an ATS scan on your active resume for live feedback.",
          icon: FileCheck2
        },
    latestInterview
      ? {
          title: "Interview Simulation Completed",
          time: formatShortDate(latestInterview.date),
          desc: `Scored ${latestInterview.overallScore}% in ${latestInterview.role} (${latestInterview.type}) mock interview.`,
          icon: Bot
        }
      : {
          title: "No Interviews Yet",
          time: "Start now",
          desc: "Launch your first AI mock interview to track progress.",
          icon: Bot
        },
    jobs[0]
      ? {
          title: `Latest Job: ${jobs[0].company}`,
          time: formatShortDate(jobs[0].appliedDate),
          desc: `${jobs[0].role} — Status: ${jobs[0].status}${jobs[0].salary ? ` (${jobs[0].salary})` : ""}.`,
          icon: Briefcase
        }
      : {
          title: "Job Pipeline Empty",
          time: "Add job",
          desc: "Start tracking applications in the Job Pipeline Kanban.",
          icon: Briefcase
        },
    {
      title: "Active Resume Profile",
      time: `${resume?.skills?.length || 0} skills`,
      desc: `${resume?.experience?.length || 0} work experiences and ${resume?.projects?.length || 0} projects ready to export.`,
      icon: FileText
    }
  ];

  return (
    <div className="space-y-6">
      {/* SaaS Welcome Banner */}
      <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-6 sm:p-7 shadow-2xs">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md bg-blue-100/80 px-2.5 py-1 text-xs font-medium text-blue-800">
              <Sparkles className="h-3.5 w-3.5 text-blue-600" />
              <span>CareerOS Candidate Dashboard</span>
            </div>

            <h1 className="mt-2.5 text-xl font-bold tracking-tight text-[#1E3A8A] sm:text-2xl">
              {greeting}, {user?.name?.split(" ")[0] || "Prince"}
            </h1>

            <p className="mt-1 text-xs sm:text-sm text-gray-600 max-w-xl">
              Target role: <strong className="text-gray-900 font-semibold">{user?.role || "Senior Flutter Developer"}</strong>. Your profile readiness and interview metrics are tracked below.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="primary"
              size="md"
              onClick={() => navigate("/interview")}
              icon={Bot}
            >
              Start AI Interview
            </Button>
            <Button
              variant="secondary"
              size="md"
              onClick={() => navigate("/resume-review")}
              icon={FileCheck2}
            >
              Scan Resume
            </Button>
          </div>
        </div>
      </div>

      {/* 5 Core Metric Cards */}
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
        <StatCard
          title="Resume Score"
          value={`${resumeScore}/100`}
          subtitle={resumeScore >= 80 ? "Top 15% tier" : resumeScore >= 60 ? "Good match" : "Needs polish"}
          icon={Award}
          trend={resumeReview ? "Latest scan" : "Baseline"}
          trendPositive={resumeScore >= 60}
          onClick={() => navigate("/resume-review")}
        />

        <StatCard
          title="ATS Match"
          value={`${atsMatchPercent}%`}
          subtitle={resumeReview?.ats_compatibility ? `${resumeReview.ats_compatibility} tier` : "Well optimized"}
          icon={Target}
          trend={atsMatchPercent >= 75 ? "Strong" : "Review"}
          trendPositive={atsMatchPercent >= 65}
          onClick={() => navigate("/resume-review")}
        />

        <StatCard
          title="Interviews"
          value={activeInterviewsCount}
          subtitle={avgInterviewScore ? `Avg ${avgInterviewScore}%` : "Simulations done"}
          icon={Bot}
          trend={latestInterview ? `Last: ${latestInterviewScore}%` : "Get started"}
          trendPositive={avgInterviewScore >= 70 || !interviews.length}
          onClick={() => navigate("/interview")}
        />

        <StatCard
          title="Applications"
          value={totalJobs}
          subtitle={interviewsStageCount ? `${interviewsStageCount} interviewing` : "Pipeline active"}
          icon={Briefcase}
          trend={`${offersCount} ${offersCount === 1 ? "Offer" : "Offers"}`}
          trendPositive={offersCount > 0 || totalJobs > 0}
          onClick={() => navigate("/jobs")}
        />

        <StatCard
          title="Profile Health"
          value={`${profileHealth}%`}
          subtitle={profileHealth === 100 ? "All complete" : "Ready to apply"}
          icon={Zap}
          trend={profileHealth >= 80 ? "Strong" : "Finish setup"}
          trendPositive={profileHealth >= 70}
          onClick={() => navigate("/profile")}
        />
      </div>

      {/* Quick Tools */}
      <div>
        <div className="mb-3.5 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-gray-900 tracking-tight">
              Quick Actions
            </h2>
            <p className="text-xs text-gray-500">Access your core interview and preparation tools</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((action, idx) => {
            const Icon = action.icon;
            return (
              <div
                key={idx}
                onClick={() => navigate(action.path)}
                className="group cursor-pointer rounded-xl border border-gray-200 bg-white p-4.5 shadow-2xs transition-all hover:border-blue-300 hover:shadow-xs"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 border border-blue-100">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="text-sm font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {action.title}
                </h3>

                <p className="mt-1 text-xs text-gray-500 line-clamp-2">
                  {action.description}
                </p>

                <div className="mt-3.5 flex items-center gap-1 text-xs font-medium text-blue-600">
                  <span>Open module</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3 Main Summary Columns */}
      <div className="grid gap-5 lg:grid-cols-3">
        {/* Card 1: Resume Performance */}
        <div className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-2xs">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                Resume Performance
              </h3>
              <Badge variant="blue" dot size="xs">
                {resumeReview ? "ATS Analyzed" : "ATS Verified"}
              </Badge>
            </div>

            <p className="mt-1 text-xs text-gray-500">
              Evaluated against modern applicant tracking systems
            </p>

            <div className="my-5 flex justify-center">
              <ScoreCard
                score={resumeScore}
                maxScore={100}
                title="Profile Score"
                subtitle={resumeScore >= 80 ? "High market competitiveness" : "Room for keyword boost"}
                size={130}
                strokeWidth={10}
              />
            </div>

            <div className="space-y-2 text-xs border-t border-gray-100 pt-3">
              <div className="flex items-center justify-between text-gray-600">
                <span>ATS Tier:</span>
                <span className="font-semibold text-emerald-600">
                  {resumeReview?.ats_compatibility || "High"} Match
                </span>
              </div>
              <div className="flex items-center justify-between text-gray-600">
                <span>Keyword Density:</span>
                <span className="font-semibold text-blue-600">
                  {atsMatchPercent}% Matched
                </span>
              </div>
              <div className="flex items-center justify-between text-gray-600">
                <span>Target Role:</span>
                <span className="font-medium text-gray-900">
                  {resumeReview?.job_role || user?.role || "Flutter Developer"}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-gray-100">
            <Button
              variant="lightBlue"
              size="sm"
              onClick={() => navigate("/resume-review")}
              className="w-full text-xs"
            >
              Scan & Optimize Resume
            </Button>
          </div>
        </div>

        {/* Card 2: Interview & Career Milestones */}
        <div className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-2xs">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                Preparation Progress
              </h3>
              <span className="text-xs font-medium text-blue-600">
                Live Metrics
              </span>
            </div>

            <p className="mt-1 text-xs text-gray-500">
              Track your interview and profile readiness
            </p>

            <div className="mt-5 space-y-3.5">
              <ProgressBar
                label="Resume ATS Optimization"
                value={resumeScore}
                color="blue"
              />
              <ProgressBar
                label="Technical Interview Readiness"
                value={avgInterviewScore || latestInterviewScore || 80}
                color="blue"
              />
              <ProgressBar
                label="Skills & Portfolio Depth"
                value={skillsDepth}
                color="blue"
              />
              <ProgressBar
                label="Job Applications Pipeline"
                value={applicationsGoal}
                color="blue"
              />
            </div>

            <div className="mt-5 rounded-lg border border-blue-100 bg-blue-50/60 p-3 text-xs">
              <p className="font-semibold text-blue-900 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-blue-600" />
                <span>Recommended Next Step</span>
              </p>
              <p className="mt-0.5 text-xs text-blue-800/80 leading-relaxed">
                {profileHealth < 100
                  ? "Complete your remaining profile links to hit 100% profile health."
                  : !resumeReview
                  ? "Run an ATS scan on your saved resume to spot missing role keywords."
                  : "Take a Technical Deep-Dive simulation on Architecture and State Management."}
              </p>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-gray-100">
            <Button
              variant="primary"
              size="sm"
              onClick={() => navigate("/interview")}
              className="w-full text-xs"
            >
              Start Interview Simulation
            </Button>
          </div>
        </div>

        {/* Card 3: Recent Activity */}
        <div className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-2xs">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                Recent Activity
              </h3>
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
            </div>

            <p className="mt-1 text-xs text-gray-500">
              Your latest practice sessions and updates
            </p>

            <div className="mt-4 space-y-3">
              {recentActivities.map((act, i) => {
                const Icon = act.icon;
                return (
                  <div key={i} className="flex items-start gap-3 p-1.5 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 border border-blue-100 text-blue-600">
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-gray-900 truncate">
                          {act.title}
                        </p>
                        <span className="text-[11px] text-gray-400 shrink-0 ml-1">
                          {act.time}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-gray-500 line-clamp-1">
                        {act.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-gray-100">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate("/jobs")}
              className="w-full text-xs"
            >
              View Application Tracker
              <ChevronRight className="h-3.5 w-3.5 ml-1" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
