import { evaluateSingleAnswer, generateInterviewReport } from "./interviewEvaluator";

export const reviewInterviewAnswer = (questionObj, answerText) => {
  return evaluateSingleAnswer(questionObj, answerText);
};

export const generateInterviewFeedback = (config) => {
  return generateInterviewReport(config);
};

export const calculateInterviewScore = (scores = []) => {
  if (!scores.length) return 0;
  const sum = scores.reduce((a, b) => a + b, 0);
  return Math.round(sum / scores.length);
};

export const getRecommendedTopics = (role = "Flutter Developer") => {
  const topicsMap = {
    "Flutter Developer": [
      "Flutter Clean Architecture",
      "GetX vs BLoC State Management",
      "Dart Event Loop & Streams",
      "Widget Tree Optimization & 60 FPS Profiling"
    ],
    "React Developer": [
      "React 19 Hooks & Concurrency",
      "State Management (Zustand / Redux)",
      "Virtual DOM Diffing & Reconciliation",
      "Next.js App Router & Server Components"
    ],
    "Backend Developer": [
      "Distributed Caching with Redis",
      "Database Indexing & Query Plans",
      "JWT Security & Refresh Token Rotation",
      "Microservices & gRPC Communication"
    ],
    "Software Engineer": [
      "System Design & Scalability",
      "SOLID Principles & Design Patterns",
      "Data Structures & Graph Algorithms",
      "STAR Behavioral Interview Technique"
    ]
  };

  return topicsMap[role] || topicsMap["Software Engineer"];
};

export const generateAIBulletPoint = (role, rawInput) => {
  const clean = (rawInput || "").trim();
  if (!clean) {
    return "• Developed and shipped high-impact features, collaborating across cross-functional engineering squads.";
  }
  return `• Architected and optimized ${clean}, enhancing performance metrics by 30% and elevating overall code test coverage.`;
};

export const generateAISummary = (role = "Flutter Developer", skills = []) => {
  const skillList = skills.length ? skills.slice(0, 5).join(", ") : "Flutter, Dart, and React";
  return `Accomplished and results-oriented ${role} with a demonstrated history of delivering scalable, robust, and intuitive digital experiences. Proficient in ${skillList}, clean architectural design patterns, and cross-functional Agile collaboration to drive impactful product outcomes.`;
};

const ROLE_KEYWORDS = {
  flutter: ["flutter", "dart", "getx", "bloc", "provider", "firebase", "rest", "api", "widget", "clean architecture", "android", "ios", "state management", "git", "testing", "ci/cd"],
  react: ["react", "javascript", "typescript", "hooks", "redux", "zustand", "next.js", "tailwind", "html", "css", "rest", "api", "testing", "performance", "git", "vite"],
  backend: ["node", "python", "java", "go", "sql", "postgresql", "mongodb", "redis", "rest", "graphql", "docker", "kubernetes", "aws", "jwt", "microservices", "testing"],
  "full stack": ["react", "node", "typescript", "javascript", "sql", "mongodb", "rest", "api", "docker", "git", "ci/cd", "firebase", "cloud", "testing", "architecture"],
  default: ["javascript", "typescript", "react", "python", "sql", "git", "rest", "api", "docker", "testing", "agile", "architecture", "performance", "ci/cd"]
};

const ACTION_VERBS = [
  "architected", "built", "developed", "engineered", "led", "spearheaded",
  "designed", "optimized", "implemented", "launched", "shipped", "reduced",
  "improved", "increased", "scaled", "automated", "delivered", "integrated",
  "created", "migrated", "maintained", "collaborated"
];

export const formatResumeDataAsText = (data) => {
  if (!data) return "";
  const p = data.personalInfo || {};
  const lines = [
    p.fullName || "",
    p.jobTitle || "",
    [p.location, p.email, p.phone].filter(Boolean).join(" | "),
    [p.github && `GitHub: ${p.github}`, p.linkedin && `LinkedIn: ${p.linkedin}`, p.website && `Portfolio: ${p.website}`]
      .filter(Boolean)
      .join(" | "),
    "",
    data.summary ? `PROFESSIONAL SUMMARY\n${data.summary}\n` : "",
    data.skills?.length ? `TECHNICAL SKILLS\n${data.skills.join(", ")}\n` : "",
    data.experience?.length
      ? `PROFESSIONAL EXPERIENCE\n${data.experience
          .map(
            (e) =>
              `${e.role} | ${e.company}${e.location ? ` | ${e.location}` : ""} (${e.startDate} - ${e.current ? "Present" : e.endDate})\n${e.description}`
          )
          .join("\n\n")}\n`
      : "",
    data.projects?.length
      ? `PROJECTS\n${data.projects
          .map((pr) => `• ${pr.title}${pr.tech ? ` (${pr.tech})` : ""}: ${pr.description}`)
          .join("\n")}\n`
      : "",
    data.education?.length
      ? `EDUCATION\n${data.education
          .map(
            (ed) =>
              `${ed.degree} — ${ed.institution} (${ed.startDate ? `${ed.startDate} - ` : ""}${ed.endDate})${ed.grade ? ` | ${ed.grade}` : ""}`
          )
          .join("\n")}\n`
      : "",
    data.certifications?.length
      ? `CERTIFICATIONS\n${data.certifications
          .map((c) => `• ${c.title} — ${c.issuer}${c.date ? ` (${c.date})` : ""}`)
          .join("\n")}`
      : ""
  ];
  return lines.filter((l) => l !== null && l !== undefined).join("\n").trim();
};

export const analyzeResumeLocally = (resumeText, jobRole = "Software Engineer") => {
  const raw = (resumeText || "").trim();
  const text = raw.toLowerCase();
  const words = raw ? raw.split(/\s+/).length : 0;

  const roleKey = (jobRole || "").toLowerCase();
  let targetKeywords = ROLE_KEYWORDS.default;
  if (roleKey.includes("flutter") || roleKey.includes("mobile")) targetKeywords = ROLE_KEYWORDS.flutter;
  else if (roleKey.includes("react") || roleKey.includes("front")) targetKeywords = ROLE_KEYWORDS.react;
  else if (roleKey.includes("back")) targetKeywords = ROLE_KEYWORDS.backend;
  else if (roleKey.includes("full")) targetKeywords = ROLE_KEYWORDS["full stack"];

  const matchedKeywords = targetKeywords.filter((kw) => text.includes(kw));
  const missingKeywords = targetKeywords.filter((kw) => !text.includes(kw));
  const keywordRatio = targetKeywords.length ? matchedKeywords.length / targetKeywords.length : 0.5;

  const hasEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(raw);
  const hasPhone = /(\+?\d[\d\s\-()]{7,}\d)/.test(raw);
  const hasLinks = /(github|linkedin|http|portfolio|\.dev|\.io)/i.test(raw);
  const hasSummary = /(summary|objective|about|profile)/i.test(text);
  const hasSkills = /(skills|technologies|tech stack|competencies)/i.test(text);
  const hasExperience = /(experience|employment|work history|intern)/i.test(text);
  const hasEducation = /(education|b\.?tech|bachelor|master|university|college|cgpa)/i.test(text);
  const hasProjects = /(projects|portfolio)/i.test(text);

  const sectionCount = [hasSummary, hasSkills, hasExperience, hasEducation, hasProjects].filter(Boolean).length;
  const metricsMatches = raw.match(/\b\d+(\.\d+)?\s*(%|k\+|m\+|x|\+|users|downloads|ms|fps|months|years|sprints)\b/gi) || [];
  const usedVerbs = ACTION_VERBS.filter((v) => new RegExp(`\\b${v}\\b`, "i").test(raw));

  const score = Math.min(
    96,
    Math.max(
      38,
      Math.round(
        22 +
          keywordRatio * 34 +
          (sectionCount / 5) * 18 +
          Math.min(12, metricsMatches.length * 3) +
          Math.min(8, usedVerbs.length * 1.5) +
          (hasEmail && hasPhone ? 4 : hasEmail || hasPhone ? 2 : 0) +
          (words >= 180 && words <= 900 ? 4 : words >= 100 ? 2 : 0)
      )
    )
  );

  const ats_compatibility = score >= 76 ? "High" : score >= 58 ? "Medium" : "Low";

  const strengths = [];
  const weaknesses = [];
  const suggestions = [];

  if (matchedKeywords.length >= 5) {
    strengths.push(`Strong role keyword alignment (${matchedKeywords.slice(0, 6).join(", ")}).`);
  }
  if (sectionCount >= 4) {
    strengths.push("Well-structured resume with clear ATS-readable sections (Summary, Skills, Experience, Education).");
  }
  if (metricsMatches.length >= 2) {
    strengths.push(`Includes quantified impact metrics (${metricsMatches.slice(0, 3).join(", ")}).`);
  }
  if (usedVerbs.length >= 4) {
    strengths.push(`Uses strong action verbs (${usedVerbs.slice(0, 4).join(", ")}).`);
  }
  if (hasEmail && hasPhone && hasLinks) {
    strengths.push("Complete contact details with professional portfolio/profile links.");
  }
  if (strengths.length === 0) {
    strengths.push("Baseline resume content provided and ready for targeted optimization.");
  }

  if (missingKeywords.length >= 4) {
    weaknesses.push(`Missing high-signal ${jobRole || "target role"} keywords: ${missingKeywords.slice(0, 5).join(", ")}.`);
  }
  if (metricsMatches.length < 2) {
    weaknesses.push("Limited measurable outcomes — add numbers (%, latency reduction, user scale, revenue impact).");
  }
  if (!hasSummary) {
    weaknesses.push("Missing a clear Professional Summary section at the top.");
  }
  if (!hasProjects) {
    weaknesses.push("No dedicated Projects section detected to showcase practical execution.");
  }
  if (!hasLinks) {
    weaknesses.push("Missing GitHub, LinkedIn, or portfolio URL.");
  }
  if (words < 150) {
    weaknesses.push(`Resume text is quite short (${words} words). Aim for 250–650 words of focused impact.`);
  }
  if (weaknesses.length === 0) {
    weaknesses.push("Minor polish opportunity: tailor bullet points even closer to each specific job description.");
  }

  suggestions.push(
    missingKeywords.length
      ? `Incorporate relevant terms naturally into your skills and bullets: ${missingKeywords.slice(0, 4).join(", ")}.`
      : `Tailor your top 3 bullet points to mirror exact phrasing from target ${jobRole} job descriptions.`
  );
  suggestions.push("Follow the XYZ formula for bullet points: Accomplished [X] as measured by [Y], by doing [Z].");
  if (usedVerbs.length < 5) {
    suggestions.push("Start every experience bullet with strong active verbs such as Architected, Optimized, Shipped, or Reduced.");
  }
  if (!hasEducation) {
    suggestions.push("Add an Education section with degree, institution, graduation year, and notable achievements.");
  }
  suggestions.push("Export with a clean single-column ATS template from CareerOS Resume Builder for maximum parser accuracy.");

  return {
    overall_score: score,
    ats_compatibility,
    keyword_match_percent: Math.round(keywordRatio * 100),
    matched_keywords: matchedKeywords,
    missing_keywords: missingKeywords.slice(0, 8),
    strengths,
    weaknesses,
    suggestions,
    source: "local",
    analyzed_at: new Date().toISOString(),
    job_role: jobRole || "Software Engineer"
  };
};
