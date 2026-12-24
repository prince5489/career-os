export const evaluateSingleAnswer = (questionObj, userAnswer) => {
  const text = (userAnswer || "").trim().toLowerCase();

  if (!text || text.length < 15) {
    return {
      score: 35,
      feedback: "Answer was either skipped or very brief. Try articulating concepts with structured definitions and practical examples.",
      matchedKeywords: [],
      missingKeywords: questionObj.keywords || []
    };
  }

  // Calculate keyword matches
  const keywords = questionObj.keywords || [];
  let matchedCount = 0;
  const matchedKeywords = [];
  const missingKeywords = [];

  keywords.forEach((kw) => {
    if (text.includes(kw.toLowerCase())) {
      matchedCount++;
      matchedKeywords.push(kw);
    } else {
      missingKeywords.push(kw);
    }
  });

  const keywordRatio = keywords.length > 0 ? matchedCount / keywords.length : 0.6;
  const lengthBonus = Math.min(25, Math.floor(text.length / 25));
  const keywordScore = Math.floor(keywordRatio * 55);
  const baseScore = 20;

  const rawScore = Math.min(98, Math.max(45, baseScore + keywordScore + lengthBonus));

  let feedback;
  if (rawScore >= 85) {
    feedback = `Exceptional explanation! You accurately covered key architectural concepts (${matchedKeywords.slice(0, 3).join(", ")}) with clear reasoning and practical relevance.`;
  } else if (rawScore >= 70) {
    feedback = `Good technical foundation. You mentioned important points like ${matchedKeywords.slice(0, 2).join(" and ") || "the core definition"}, but consider diving deeper into ${missingKeywords.slice(0, 2).join(" and ") || "edge cases and performance nuances"}.`;
  } else {
    feedback = `Partially answered. To improve, structure your answer by first defining the core principle, then explaining when and why to apply it (${missingKeywords.slice(0, 3).join(", ")}).`;
  }

  return {
    score: rawScore,
    feedback,
    matchedKeywords,
    missingKeywords
  };
};

export const generateInterviewReport = ({
  role = "Flutter Developer",
  questions = [],
  answers = {}
}) => {
  let totalScore = 0;
  const questionReviews = questions.map((q, idx) => {
    const userAns = answers[q.id] || "";
    const evalResult = evaluateSingleAnswer(q, userAns);
    totalScore += evalResult.score;

    return {
      questionIndex: idx + 1,
      id: q.id,
      category: q.category,
      question: q.question,
      userAnswer: userAns || "No answer provided.",
      expectedPoints: q.expectedKeyPoints || [],
      score: evalResult.score,
      feedback: evalResult.feedback,
      matchedKeywords: evalResult.matchedKeywords,
      missingKeywords: evalResult.missingKeywords
    };
  });

  const count = questions.length || 1;
  const overallScore = Math.round(totalScore / count);

  const technicalScore = Math.min(98, Math.max(40, overallScore + (overallScore > 75 ? 3 : -2)));
  const communicationScore = Math.min(96, Math.max(45, overallScore - 2));
  const problemSolvingScore = Math.min(95, Math.max(40, overallScore + 1));
  const confidenceScore = Math.min(95, Math.max(50, Math.round((overallScore + communicationScore) / 2)));

  const strengths = [];
  const areasToImprove = [];
  const recommendedTopics = [];

  if (overallScore >= 75) {
    strengths.push("Solid technical grasp of core fundamentals and architecture.");
    strengths.push("Clear communication with structured explanations.");
    strengths.push("Effective use of domain-specific terminology.");
  } else {
    strengths.push("Attempted relevant concepts and demonstrated basic familiarity.");
    strengths.push("Good clarity in standard definitions.");
  }

  if (overallScore < 85) {
    areasToImprove.push("Elaborate on real-world engineering trade-offs and edge cases.");
    areasToImprove.push("Use the STAR format (Situation, Task, Action, Result) for behavioral questions.");
    areasToImprove.push("Mention performance implications (e.g. memory leaks, widget rebuilds, caching).");
  } else {
    areasToImprove.push("Discuss advanced scalability patterns and automated testing strategies.");
  }

  if (role.includes("Flutter")) {
    recommendedTopics.push("Flutter Clean Architecture & State Management (GetX / BLoC)");
    recommendedTopics.push("Dart Event Loop, Isolates & Asynchronous Streams");
    recommendedTopics.push("REST API Interceptors & Secure Token Caching");
    recommendedTopics.push("Widget Tree Optimization & Memory Profiling");
  } else if (role.includes("React")) {
    recommendedTopics.push("React 19 Hooks, useMemo & useCallback Nuances");
    recommendedTopics.push("Context API vs Redux Toolkit / Zustand State Flow");
    recommendedTopics.push("Virtual DOM Reconciliation & Fiber Architecture");
    recommendedTopics.push("Custom Hook Design & AbortController Handling");
  } else if (role.includes("Backend")) {
    recommendedTopics.push("Distributed Caching Patterns with Redis & TTL Invalidation");
    recommendedTopics.push("Database Indexing (B-Trees) & ACID Transactions");
    recommendedTopics.push("JWT Authentication & Refresh Token Rotation");
    recommendedTopics.push("REST vs GraphQL vs gRPC Architecture");
  } else {
    recommendedTopics.push("System Design: Scalable URL Shortener / Microservices");
    recommendedTopics.push("SOLID Principles & Clean Code Architecture");
    recommendedTopics.push("Graph Algorithms: BFS, DFS & Dijkstra");
    recommendedTopics.push("Behavioral Interviews using STAR Technique");
  }

  return {
    overallScore,
    technicalScore,
    communicationScore,
    problemSolvingScore,
    confidenceScore,
    questionReviews,
    strengths,
    areasToImprove,
    recommendedTopics
  };
};
