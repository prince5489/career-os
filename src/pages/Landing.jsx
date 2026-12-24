import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Sparkles,
  Bot,
  FileCheck2,
  FileText,
  Briefcase,
  CheckCircle2,
  Shield,
  Zap,
  Mic,
  ChevronDown,
  Terminal,
  Activity,
  Layers,
  Globe
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import Button from "../components/common/Button";
import Badge from "../components/common/Badge";

export const Landing = () => {
  const { loginDemo } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("interview");
  const [appsCount, setAppsCount] = useState(15);
  const [openFaq, setOpenFaq] = useState(null);

  const handleLaunchDemo = async () => {
    await loginDemo();
    navigate("/dashboard");
  };

  const estimatedCallbacks = Math.round(appsCount * 0.42);
  const estimatedOffers = Math.max(1, Math.round(appsCount * 0.15));

  const faqs = [
    {
      q: "How does the AI Mock Interview simulation work?",
      a: "The simulator evaluates candidate responses across technical depth, architectural trade-offs, clarity, and communication. It supports direct voice input using the browser's Web Speech API as well as text responses."
    },
    {
      q: "Can I practice with role-specific questions?",
      a: "Yes! CareerOS has curated question banks for Flutter, React, Backend (Node/Python), Full Stack, and general Software Engineering, graded across Easy, Medium, and Hard tiers."
    },
    {
      q: "How does the AI Resume Reviewer compute ATS compatibility?",
      a: "Our engine parses resume structure, verifies impact metrics, measures keyword density against your target role, and flags formatting anomalies that cause applicant tracking system rejections."
    },
    {
      q: "Are my resumes, interview history, and data kept private?",
      a: "Yes. All your resume drafts, mock interview evaluations, and job tracking records are persisted locally in your browser with zero third-party tracking."
    },
    {
      q: "Can I download my resume as a print-ready PDF?",
      a: "Yes. The Resume Builder includes 3 ATS-compliant templates (Modern, Classic, Minimal) and produces crisp, standardized PDF exports via browser print stylesheets."
    }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-blue-100 selection:text-blue-900">
      {/* Clean SaaS Navigation Bar */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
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
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-gray-600">
            <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
            <a href="#live-demo" className="hover:text-blue-600 transition-colors">Simulator Demo</a>
            <a href="#calculator" className="hover:text-blue-600 transition-colors">Readiness Calculator</a>
            <a href="#faq" className="hover:text-blue-600 transition-colors">FAQ</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              to="/login"
              className="text-xs font-semibold text-gray-700 hover:text-blue-600 px-3 py-1.5 transition-colors hidden sm:inline-block"
            >
              Sign In
            </Link>

            <Button
              variant="primary"
              size="sm"
              onClick={handleLaunchDemo}
              className="text-xs font-semibold"
            >
              <Zap className="h-3.5 w-3.5 mr-1" />
              Launch Demo
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-16 pb-14 sm:pt-24 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-800 mb-6">
          <span className="h-2 w-2 rounded-full bg-blue-600" />
          <span>Interactive AI Mock Interview Platform</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 max-w-4xl mx-auto leading-[1.15]">
          Master Your Next Tech Interview with{" "}
          <span className="text-blue-600">Realistic AI Practice</span>
        </h1>

        <p className="mt-5 max-w-2xl mx-auto text-sm sm:text-base text-gray-600 leading-relaxed">
          Simulate realistic technical and behavioral interviews with real-time voice feedback. Pair it with instant ATS resume scoring, multi-template PDF building, and an application tracker.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="primary"
            size="lg"
            onClick={handleLaunchDemo}
            className="font-semibold text-sm"
          >
            <Sparkles className="h-4 w-4 mr-2" />
            Launch 1-Click Demo Sandbox
          </Button>

          <Link to="/interview">
            <Button variant="secondary" size="lg" className="font-semibold text-sm">
              <Bot className="h-4 w-4 mr-2 text-blue-600" />
              Practice Mock Interview
            </Button>
          </Link>

          <Link to="/resume-review">
            <Button variant="secondary" size="lg" className="font-semibold text-sm">
              <FileCheck2 className="h-4 w-4 mr-2 text-blue-600" />
              Scan Resume (ATS)
            </Button>
          </Link>
        </div>

        {/* Hero Preview Card */}
        <div className="mt-12 mx-auto max-w-4xl rounded-xl border border-gray-200 bg-white p-5 sm:p-6 shadow-sm text-left">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4 text-xs text-gray-500">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
              </div>
              <span className="ml-1.5 font-medium text-gray-600">Candidate Readiness Overview</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-[11px] font-medium text-emerald-700">Simulator Ready</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="rounded-lg border border-gray-200 bg-gray-50/60 p-3.5">
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>ATS Resume Match</span>
                <Badge variant="blue" size="xs">Top 15%</Badge>
              </div>
              <div className="mt-1 text-2xl font-bold text-gray-900">92%</div>
              <p className="mt-0.5 text-[11px] text-gray-500">Target: Senior Flutter Dev</p>
            </div>

            <div className="rounded-lg border border-gray-200 bg-gray-50/60 p-3.5">
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>Mock Interview Score</span>
                <Badge variant="blue" size="xs">Proficient</Badge>
              </div>
              <div className="mt-1 text-2xl font-bold text-blue-600">88/100</div>
              <p className="mt-0.5 text-[11px] text-gray-500">Voice evaluation rubric</p>
            </div>

            <div className="rounded-lg border border-gray-200 bg-gray-50/60 p-3.5">
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>Pipeline Tracked</span>
                <Briefcase className="h-3.5 w-3.5 text-gray-400" />
              </div>
              <div className="mt-1 text-2xl font-bold text-gray-900">5 Jobs</div>
              <p className="mt-0.5 text-[11px] text-emerald-600 font-medium">1 Offer received</p>
            </div>

            <div className="rounded-lg border border-gray-200 bg-gray-50/60 p-3.5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Profile Strength</span>
                  <span className="text-blue-600 font-semibold text-xs">85%</span>
                </div>
                <div className="mt-1 text-2xl font-bold text-gray-900">85%</div>
              </div>
              <Button
                variant="primary"
                size="sm"
                onClick={handleLaunchDemo}
                className="w-full text-xs mt-2"
              >
                Open Dashboard →
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Feature Tabs Showcase */}
      <section id="live-demo" className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-t border-gray-100">
        <div className="text-center mb-10">
          <Badge variant="blue" size="sm" className="mb-2.5">LIVE CAPABILITIES</Badge>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#1E3A8A] tracking-tight">
            Comprehensive Interview & Career Suite
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-gray-600 max-w-lg mx-auto">
            Switch between modules to preview the core workflow built for candidates.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {[
            { id: "interview", label: "AI Mock Interview Simulator", icon: Bot },
            { id: "resume", label: "AI Resume & ATS Review", icon: FileCheck2 },
            { id: "builder", label: "Resume Builder & PDF Export", icon: FileText },
            { id: "jobs", label: "Job Tracker Kanban", icon: Briefcase }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition cursor-pointer ${
                  isActive
                    ? "bg-blue-600 text-white shadow-2xs font-semibold"
                    : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Display */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8 shadow-xs">
          {activeTab === "interview" && (
            <div className="grid gap-6 lg:grid-cols-2 items-center">
              <div className="space-y-3.5">
                <Badge variant="blue" size="xs">WEB SPEECH API + STAR RUBRIC</Badge>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
                  Voice-Enabled Technical & Behavioral Simulator
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Practice role-tailored questions for Flutter, React, Backend, Full Stack, and Software Engineering. Speak directly into your microphone with real-time speech transcription.
                </p>

                <div className="space-y-2 pt-1">
                  <div className="flex items-center gap-2.5 text-xs text-gray-700">
                    <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>Hands-free voice recording with live timer and word counts</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-gray-700">
                    <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>4-pillar scoring: Technical Depth, Clarity, Problem Solving, Confidence</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-gray-700">
                    <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>Question-by-question model answers and recommendations</span>
                  </div>
                </div>

                <div className="pt-3">
                  <Link to="/interview">
                    <Button variant="primary" size="md">
                      Launch Mock Interview Simulator →
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-5 text-center space-y-3">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-xs">
                  <Mic className="h-6 w-6" />
                </div>
                <h4 className="text-xs sm:text-sm font-semibold text-gray-900">
                  "Explain Dart Event Loop and Microtask Queue"
                </h4>
                <p className="text-xs text-gray-600 max-w-sm mx-auto italic bg-white p-3 rounded-lg border border-gray-200">
                  "The event loop processes microtasks before events from the event queue..."
                </p>
                <div className="flex justify-center gap-2 pt-1">
                  <Badge variant="blue" size="xs">Score: 92/100</Badge>
                  <Badge variant="green" size="xs">STAR Evaluated</Badge>
                </div>
              </div>
            </div>
          )}

          {activeTab === "resume" && (
            <div className="grid gap-6 lg:grid-cols-2 items-center">
              <div className="space-y-3.5">
                <Badge variant="blue" size="xs">REST API + ATS PARSER</Badge>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
                  Real-time Resume Analysis & Keyword Diagnostics
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Upload PDF resumes or paste text to diagnose keyword density, action verb strength, and ATS scoring. Direct integration with FastAPI backend.
                </p>

                <div className="space-y-2 pt-1">
                  <div className="flex items-center gap-2.5 text-xs text-gray-700">
                    <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>Instant overall quality score + ATS match tier</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-gray-700">
                    <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>Role-specific keyword recommendations</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-gray-700">
                    <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>Interactive checklist for continuous resume optimization</span>
                  </div>
                </div>

                <div className="pt-3">
                  <Link to="/resume-review">
                    <Button variant="primary" size="md">
                      Try Resume Reviewer Now →
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                  <span className="text-xs font-semibold text-gray-700">Analysis Summary</span>
                  <Badge variant="green" size="xs">High ATS Match</Badge>
                </div>
                <div className="flex items-center justify-around py-2">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-900">86/100</p>
                    <p className="text-[10px] text-gray-500 font-medium uppercase">Overall Quality</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">92%</p>
                    <p className="text-[10px] text-gray-500 font-medium uppercase">Keyword Density</p>
                  </div>
                </div>
                <div className="rounded-lg bg-white p-3 text-xs text-gray-700 border border-gray-200">
                  <p className="font-semibold text-blue-700">AI Recommendation:</p>
                  <p className="text-xs text-gray-600 mt-0.5">
                    "Highlight Clean Architecture and quantify performance improvements in your Flutter experience section."
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "builder" && (
            <div className="grid gap-6 lg:grid-cols-2 items-center">
              <div className="space-y-3.5">
                <Badge variant="blue" size="xs">8-STEP WIZARD + 3 TEMPLATES</Badge>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
                  Pixel-Perfect PDF Resume Generator
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Design ATS-friendly resumes with our multi-step wizard. Includes AI summary writer, template switching (Modern, Classic, Minimal), and print-ready PDF export.
                </p>

                <div className="space-y-2 pt-1">
                  <div className="flex items-center gap-2.5 text-xs text-gray-700">
                    <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>Real-time desktop split preview with live updates</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-gray-700">
                    <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>Formatted print stylesheets for clean 1-click PDF export</span>
                  </div>
                </div>

                <div className="pt-3">
                  <Link to="/resume-builder">
                    <Button variant="primary" size="md">
                      Open Resume Builder →
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-5 text-gray-900 shadow-2xs space-y-2 text-left text-xs">
                <div className="border-b-2 border-blue-600 pb-2">
                  <h4 className="font-bold text-sm text-gray-900">PRINCE GUPTA</h4>
                  <p className="text-blue-600 font-medium text-xs">Senior Flutter Developer</p>
                </div>
                <p className="text-xs text-gray-600">
                  Mobile developer specializing in Dart, GetX, BLoC, and cross-platform architecture.
                </p>
                <div className="pt-1">
                  <span className="font-semibold text-xs text-gray-900 block mb-0.5">EXPERIENCE</span>
                  <p className="text-[11px] text-gray-700 font-medium">TechNova Solutions • Senior Flutter Developer</p>
                  <p className="text-[11px] text-gray-500">Architected fintech app scaling to 150K+ daily active users.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "jobs" && (
            <div className="grid gap-6 lg:grid-cols-2 items-center">
              <div className="space-y-3.5">
                <Badge variant="blue" size="xs">5-STAGE KANBAN BOARD</Badge>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
                  Visual Job Application Pipeline
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  Track your job search from initial wishlist to final offer. Manage compensation notes, recruiter details, and interview milestones.
                </p>

                <div className="space-y-2 pt-1">
                  <div className="flex items-center gap-2.5 text-xs text-gray-700">
                    <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>5 columns: Wishlist, Applied, Interview, Offer, Rejected</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs text-gray-700">
                    <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>Instant search filter by company, role, or location</span>
                  </div>
                </div>

                <div className="pt-3">
                  <Link to="/jobs">
                    <Button variant="primary" size="md">
                      Open Job Tracker →
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-left">
                <div className="rounded-lg border border-gray-200 bg-gray-50/70 p-3 space-y-2">
                  <span className="text-[11px] font-bold text-blue-700 uppercase">Interviewing (2)</span>
                  <div className="rounded bg-white p-2.5 border border-gray-200 text-xs shadow-2xs">
                    <p className="font-semibold text-gray-900">Google</p>
                    <p className="text-[11px] text-gray-500">Senior Flutter Eng</p>
                  </div>
                  <div className="rounded bg-white p-2.5 border border-gray-200 text-xs shadow-2xs">
                    <p className="font-semibold text-gray-900">Razorpay</p>
                    <p className="text-[11px] text-gray-500">Frontend Lead</p>
                  </div>
                </div>

                <div className="rounded-lg border border-emerald-200 bg-emerald-50/40 p-3 space-y-2">
                  <span className="text-[11px] font-bold text-emerald-700 uppercase">Offers (1)</span>
                  <div className="rounded bg-white p-2.5 border border-emerald-200 text-xs shadow-2xs">
                    <p className="font-semibold text-gray-900">Uber</p>
                    <p className="text-[11px] text-gray-500">Software Engineer II</p>
                    <p className="text-[10px] text-emerald-700 font-semibold mt-1">₹32 LPA CTC</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Interactive ROI Calculator */}
      <section id="calculator" className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-t border-gray-100">
        <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-6 sm:p-10 shadow-xs">
          <div className="grid gap-6 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-3.5">
              <Badge variant="blue" size="sm">CALCULATE CAREER LEVERAGE</Badge>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1E3A8A] tracking-tight">
                Simulate Your Interview Callback Rate
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                By optimizing resume keyword density above 85% and practicing STAR interview responses, candidates achieve significantly higher callback rates.
              </p>

              <div className="pt-2 space-y-2.5">
                <div className="flex justify-between text-xs font-semibold text-gray-700">
                  <span>Planned Applications:</span>
                  <span className="text-blue-700 font-bold">{appsCount} Applications</span>
                </div>

                <input
                  type="range"
                  min="5"
                  max="60"
                  value={appsCount}
                  onChange={(e) => setAppsCount(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-[11px] text-gray-400 font-mono">
                  <span>5 Jobs</span>
                  <span>30 Jobs</span>
                  <span>60 Jobs</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5 text-center">
              <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-2xs">
                <p className="text-xs text-gray-500 font-medium">Estimated Callbacks</p>
                <p className="text-3xl font-bold text-blue-600 mt-1">~{estimatedCallbacks}</p>
                <p className="text-[10px] text-blue-700 mt-0.5 font-medium">+300% vs unoptimized</p>
              </div>

              <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-2xs">
                <p className="text-xs text-gray-500 font-medium">Expected Offers</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{estimatedOffers} - {estimatedOffers + 1}</p>
                <p className="text-[10px] text-emerald-600 mt-0.5 font-medium">Top Tier Readiness</p>
              </div>

              <div className="col-span-2 pt-1">
                <Button
                  variant="primary"
                  size="md"
                  onClick={handleLaunchDemo}
                  className="w-full text-xs font-semibold"
                >
                  Start Preparing Now (Free)
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section id="features" className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-t border-gray-100">
        <div className="text-center mb-10">
          <Badge variant="blue" size="sm" className="mb-2.5">PRODUCT ARCHITECTURE</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1E3A8A] tracking-tight">
            Built for Serious Job Candidates
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-gray-600 max-w-lg mx-auto">
            Lightweight, fast, and engineered with modern browser standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-2xs space-y-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 border border-blue-100">
              <Terminal className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-semibold text-gray-900">Speech-to-Text Voice Engine</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Native browser Web Speech API integration allows hands-free voice mock interviews with live transcription.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-2xs space-y-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 border border-blue-100">
              <Shield className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-semibold text-gray-900">Privacy & Local Storage</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Your resume drafts, interview history, and applications remain safely in your browser's localStorage.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-2xs space-y-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 border border-blue-100">
              <Activity className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-semibold text-gray-900">STAR Rubric Evaluator</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Scores responses across technical depth, clarity, trade-offs, and structured communication.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-2xs space-y-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 border border-blue-100">
              <Layers className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-semibold text-gray-900">FastAPI Cloud Microservice</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Integrated with FastAPI endpoints to parse PDF and text resumes for comprehensive keyword analysis.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-2xs space-y-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 border border-blue-100">
              <Globe className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-semibold text-gray-900">Curated Role Question Banks</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Targeted questions for Flutter, React, Backend, Full Stack, and Software Engineering.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-2xs space-y-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 border border-blue-100">
              <Zap className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-semibold text-gray-900">Instant Demo Sandbox</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Jump straight into a pre-populated senior developer profile to experience every feature immediately.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="py-16 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto border-t border-gray-100">
        <div className="text-center mb-8">
          <Badge variant="blue" size="sm" className="mb-2">FAQ</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1E3A8A] tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-2.5">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-gray-200 bg-white p-4 transition-all"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="flex w-full items-center justify-between text-left text-xs sm:text-sm font-semibold text-gray-900 hover:text-blue-600 cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${openFaq === idx ? "rotate-180 text-blue-600" : "text-gray-400"}`} />
              </button>
              {openFaq === idx && (
                <p className="mt-2.5 text-xs text-gray-600 leading-relaxed border-t border-gray-100 pt-2.5">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
        <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-8 sm:p-12">
          <h2 className="text-2xl sm:text-4xl font-bold text-[#1E3A8A] tracking-tight">
            Ready to Ace Your Next Tech Interview?
          </h2>
          <p className="mt-2.5 max-w-md mx-auto text-xs sm:text-sm text-gray-600 leading-relaxed">
            Practice with realistic AI mock interview simulations and optimize your resume for applicant tracking systems.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button
              variant="primary"
              size="lg"
              onClick={handleLaunchDemo}
              className="font-semibold text-sm"
            >
              Launch Demo Sandbox
            </Button>
            <Link to="/signup">
              <Button variant="secondary" size="lg" className="font-semibold text-sm">
                Create Free Account
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-gray-200 bg-white py-8 px-4 sm:px-6 lg:px-8 text-xs text-gray-500">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-blue-600 text-white font-bold text-xs">
              <Bot className="h-3.5 w-3.5" />
            </div>
            <span className="font-semibold text-gray-800">CareerOS • AI Mock Interview Platform</span>
          </div>

          <div className="flex items-center gap-5">
            <Link to="/interview" className="hover:text-blue-600 transition-colors">AI Interview</Link>
            <Link to="/resume-review" className="hover:text-blue-600 transition-colors">Resume Review</Link>
            <Link to="/resume-builder" className="hover:text-blue-600 transition-colors">Resume Builder</Link>
            <Link to="/jobs" className="hover:text-blue-600 transition-colors">Job Pipeline</Link>
          </div>

          <div className="flex items-center gap-1.5 text-gray-400">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>Operational</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
