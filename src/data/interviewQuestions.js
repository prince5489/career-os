export const interviewQuestionBank = {
  "Flutter Developer": [
    {
      id: "flt_1",
      category: "Flutter Fundamentals",
      question: "Explain the difference between StatefulWidget and StatelessWidget in Flutter. When would you choose one over the other?",
      expectedKeyPoints: [
        "StatelessWidget is immutable and does not hold mutable state over time; its UI only depends on configuration and constructor parameters.",
        "StatefulWidget maintains state across widget rebuilds via a separate State object (createState).",
        "Use StatelessWidget for static content like icons, labels, or buttons; use StatefulWidget when user interaction, animations, or async data updates change the UI."
      ],
      keywords: ["stateless", "stateful", "immutable", "mutable", "state object", "createstate", "setstate", "lifecycle", "rebuild"],
      difficulty: "Easy"
    },
    {
      id: "flt_2",
      category: "State Management",
      question: "How does GetX handle state management, dependency injection, and route navigation compared to BLoC or Provider?",
      expectedKeyPoints: [
        "GetX provides reactive (Rx / Obx) and simple (GetBuilder) state management without needing BuildContext.",
        "Get.put() and Get.find() manage dependency injection without InheritedWidget boilerplate.",
        "Get.to() and Get.off() allow context-free declarative navigation and snackbar/dialog triggers."
      ],
      keywords: ["getx", "obx", "rx", "getbuilder", "get.put", "dependency injection", "context-free", "bloc", "provider", "reactive"],
      difficulty: "Medium"
    },
    {
      id: "flt_3",
      category: "Architecture & Networking",
      question: "How do you structure a production Flutter application using Clean Architecture and handle REST API calls with error handling?",
      expectedKeyPoints: [
        "Three distinct layers: Domain (Entities, UseCases), Data (Models, DataSources, Repositories implementation), Presentation (Controllers/BLoCs, UI Widgets).",
        "Domain layer remains pure Dart without Flutter dependencies.",
        "Use packages like Dio or http with Interceptors for JWT auth, retry logic, and custom Exception wrappers."
      ],
      keywords: ["clean architecture", "domain", "data", "presentation", "usecase", "repository", "dio", "interceptors", "exceptions", "models"],
      difficulty: "Hard"
    },
    {
      id: "flt_4",
      category: "Performance & Lifecycle",
      question: "What strategies and best practices do you follow to optimize Flutter app performance and prevent unnecessary widget rebuilds?",
      expectedKeyPoints: [
        "Use const constructors wherever possible to cache widget subtrees.",
        "Narrow widget rebuilds with granular builders (Obx, ValueListenableBuilder, BlocBuilder) instead of calling setState at the root.",
        "Use ListView.builder with automaticKeepAlive / itemExtent for memory efficiency with long lists.",
        "RepaintBoundary for complex custom painters to isolate canvas repainting."
      ],
      keywords: ["const constructor", "widget tree", "setstate", "listview.builder", "repaintboundary", "60fps", "memory leaks", "profiler"],
      difficulty: "Medium"
    },
    {
      id: "flt_5",
      category: "Async & Dart Core",
      question: "Explain the Dart Event Loop, Microtasks, Streams, and Futures. How does async/await work under the hood?",
      expectedKeyPoints: [
        "Single-threaded event loop processing two queues: Microtask Queue (higher priority) and Event Queue (I/O, timers, user gestures).",
        "Futures represent single async values; Streams deliver asynchronous sequences of events over time.",
        "async/await provides syntactic sugar over Future.then() without blocking the UI thread."
      ],
      keywords: ["event loop", "microtask queue", "event queue", "streams", "futures", "async await", "single threaded", "isolate"],
      difficulty: "Medium"
    },
    {
      id: "flt_6",
      category: "Firebase & Security",
      question: "How do you integrate Firebase Cloud Messaging (FCM) and secure local storage (e.g. Flutter Secure Storage) in a Flutter app?",
      expectedKeyPoints: [
        "Configure platform-specific push notifications with foreground, background, and terminated message handlers.",
        "Use flutter_secure_storage with Keychain (iOS) and EncryptedSharedPreferences / Keystore (Android) for JWT auth tokens.",
        "Handle token refresh listeners and biometric authentication."
      ],
      keywords: ["firebase", "fcm", "push notifications", "secure storage", "keychain", "keystore", "tokens", "background handler"],
      difficulty: "Hard"
    }
  ],

  "React Developer": [
    {
      id: "react_1",
      category: "React Fundamentals",
      question: "Explain the differences between useEffect, useMemo, and useCallback. Give concrete examples for each.",
      expectedKeyPoints: [
        "useEffect runs side effects (API calls, subscriptions, DOM mutations) after render cycles.",
        "useMemo memoizes the computed value of an expensive calculation to avoid recalculating on every render.",
        "useCallback memoizes function instances passed to child components to maintain referential equality and prevent re-renders."
      ],
      keywords: ["useeffect", "usememo", "usecallback", "side effects", "memoization", "referential equality", "re-render", "dependencies"],
      difficulty: "Medium"
    },
    {
      id: "react_2",
      category: "State Management",
      question: "When should you use React Context vs external state management like Redux Toolkit or Zustand?",
      expectedKeyPoints: [
        "React Context is great for low-frequency global state (themes, auth user, localization).",
        "Redux Toolkit / Zustand are ideal for complex, high-frequency state updates with devtools, middleware, and granular component subscriptions without cascading renders.",
        "Context triggers re-renders on all consuming components when any value in the context object changes."
      ],
      keywords: ["context api", "redux toolkit", "zustand", "re-renders", "subscriptions", "middleware", "immutability", "global state"],
      difficulty: "Medium"
    },
    {
      id: "react_3",
      category: "Virtual DOM & Performance",
      question: "How does React's Reconciliation and Virtual DOM algorithm work, and why are keys important in lists?",
      expectedKeyPoints: [
        "React creates a lightweight in-memory representation (Virtual DOM) and compares it against previous state (Diffing algorithm / Fiber).",
        "Keys give stable identity to elements across renders, enabling React to determine whether an item was added, moved, or deleted efficiently.",
        "Using array indices as keys can cause state bugs when sorting or filtering lists."
      ],
      keywords: ["virtual dom", "reconciliation", "fiber", "diffing", "keys", "performance", "batching"],
      difficulty: "Hard"
    },
    {
      id: "react_4",
      category: "Hooks & Custom Patterns",
      question: "How do you create a custom React Hook for handling API requests with loading, error, and caching capabilities?",
      expectedKeyPoints: [
        "Encapsulate state for data, loading, and error inside a function prefixed with 'use'.",
        "Handle cleanup (AbortController) to cancel pending requests when component unmounts or query parameters change.",
        "Support refetching, caching in memory or localStorage, and auto-retry mechanisms."
      ],
      keywords: ["custom hook", "abortcontroller", "cleanup", "loading state", "error state", "caching", "refetch"],
      difficulty: "Medium"
    },
    {
      id: "react_5",
      category: "Server Components & Next.js",
      question: "What is the difference between React Server Components (RSC) and Client Components?",
      expectedKeyPoints: [
        "Server Components render strictly on the server and send zero JavaScript bundle to the client.",
        "Client Components are hydrated on the client browser and allow interactivity (useState, useEffect, event listeners).",
        "RSC can directly query databases and access server secrets securely."
      ],
      keywords: ["server components", "client components", "rsc", "hydration", "bundle size", "next.js", "streaming"],
      difficulty: "Hard"
    }
  ],

  "Backend Developer": [
    {
      id: "be_1",
      category: "API Design & Protocols",
      question: "Compare RESTful APIs with GraphQL and gRPC. What are the key architectural trade-offs?",
      expectedKeyPoints: [
        "REST uses standard HTTP methods and URL resources; simple to cache with HTTP headers but can suffer from over/under-fetching.",
        "GraphQL provides a single endpoint where clients request exact fields; solves over-fetching but increases query complexity and caching overhead.",
        "gRPC uses HTTP/2 and Protocol Buffers for high-throughput, low-latency microservice-to-microservice communication."
      ],
      keywords: ["rest", "graphql", "grpc", "http/2", "protocol buffers", "over-fetching", "caching", "microservices"],
      difficulty: "Medium"
    },
    {
      id: "be_2",
      category: "Database & Performance",
      question: "Explain database indexing (B-Tree, Hash indexes), transactions, and the ACID properties.",
      expectedKeyPoints: [
        "ACID: Atomicity (all-or-nothing), Consistency (integrity rules), Isolation (concurrency control), Durability (persisted on disk).",
        "Indexes speed up SELECT queries via balanced search trees but add overhead on write (INSERT/UPDATE/DELETE) operations.",
        "Composite indexes must follow the leftmost prefix rule."
      ],
      keywords: ["acid", "atomicity", "consistency", "isolation", "durability", "b-tree", "indexes", "transactions", "query plan"],
      difficulty: "Hard"
    },
    {
      id: "be_3",
      category: "Authentication & Security",
      question: "How do you securely authenticate API requests using JWTs and refresh token rotation? What are common vulnerabilities like CSRF and XSS?",
      expectedKeyPoints: [
        "Short-lived access tokens (15 mins) and long-lived refresh tokens stored in httpOnly, secure, sameSite cookies.",
        "Refresh token rotation revokes old tokens upon exchange to prevent replay attacks.",
        "XSS is prevented via sanitization and Content Security Policy; CSRF is mitigated with SameSite cookies and Anti-CSRF tokens."
      ],
      keywords: ["jwt", "refresh token", "rotation", "httponly", "samesite", "xss", "csrf", "oauth2"],
      difficulty: "Medium"
    },
    {
      id: "be_4",
      category: "Caching & Scalability",
      question: "How do you design a distributed caching layer with Redis? Explain cache invalidation strategies like Cache-Aside, Write-Through, and TTL.",
      expectedKeyPoints: [
        "Cache-Aside: Application reads from cache first; on miss, reads from DB and populates cache.",
        "Write-Through / Write-Back: Cache updated synchronously or asynchronously alongside DB writes.",
        "TTL (Time To Live) and LRU (Least Recently Used) eviction policies prevent stale data and memory exhaustion."
      ],
      keywords: ["redis", "cache-aside", "write-through", "ttl", "invalidation", "lru", "eviction", "distributed cache"],
      difficulty: "Hard"
    }
  ],

  "Full Stack Developer": [
    {
      id: "fs_1",
      category: "Full Stack Architecture",
      question: "Walk through how you design an end-to-end real-time chat application from frontend to backend and database.",
      expectedKeyPoints: [
        "Frontend: React/Flutter client with WebSockets (Socket.io) for bidirectional instant messaging and optimistic UI updates.",
        "Backend: Node.js/Go service managing socket connections with Redis Pub/Sub for horizontal scaling across multiple server instances.",
        "Database: PostgreSQL for user accounts and metadata; MongoDB or Cassandra for high-volume message history and partition keys."
      ],
      keywords: ["websockets", "socket.io", "redis pub/sub", "horizontal scaling", "optimistic ui", "real-time", "postgres", "mongodb"],
      difficulty: "Hard"
    },
    {
      id: "fs_2",
      category: "Security & DevOps",
      question: "How do you manage CORS, rate limiting, and environment secrets across development and production environments?",
      expectedKeyPoints: [
        "CORS headers (Access-Control-Allow-Origin) configured to whitelist only trusted domain origins.",
        "Rate limiting with Token Bucket / Leaky Bucket algorithms backed by Redis to defend against DDoS and brute force.",
        "Secrets stored in encrypted environment vaults (AWS Secrets Manager, Doppler, .env) and never committed to version control."
      ],
      keywords: ["cors", "rate limiting", "token bucket", "secrets", "environment variables", "security", "ci/cd"],
      difficulty: "Medium"
    },
    {
      id: "fs_3",
      category: "API & Data Sync",
      question: "How do you implement offline-first data synchronization between a mobile/web client and cloud databases?",
      expectedKeyPoints: [
        "Local SQLite / IndexedDB database with timestamp tracking, UUIDs, and sync status flags.",
        "Sync engine that queues mutations when offline and batches replay requests when network connectivity returns.",
        "Conflict resolution strategies such as Last-Write-Wins (LWW) or Vector Clocks / Operational Transformation."
      ],
      keywords: ["offline first", "indexeddb", "sqlite", "synchronization", "conflict resolution", "last write wins", "mutations"],
      difficulty: "Hard"
    }
  ],

  "Software Engineer": [
    {
      id: "se_1",
      category: "Object-Oriented Design & SOLID",
      question: "Explain the SOLID principles with quick practical software examples for each letter.",
      expectedKeyPoints: [
        "S: Single Responsibility (one reason to change).",
        "O: Open/Closed (open for extension, closed for modification).",
        "L: Liskov Substitution (subtypes must be substitutable for base types).",
        "I: Interface Segregation (clients shouldn't depend on interfaces they don't use).",
        "D: Dependency Inversion (depend on abstractions, not concretions)."
      ],
      keywords: ["solid", "single responsibility", "open closed", "liskov substitution", "interface segregation", "dependency inversion"],
      difficulty: "Medium"
    },
    {
      id: "se_2",
      category: "Data Structures & Algorithms",
      question: "Explain the difference between Dijkstra's algorithm and Breadth-First Search (BFS) for finding shortest paths in graphs.",
      expectedKeyPoints: [
        "BFS finds shortest paths in unweighted graphs in O(V + E) time using a standard FIFO queue.",
        "Dijkstra's algorithm finds shortest paths in weighted graphs with non-negative edge weights using a Min-Priority Queue in O((V + E) log V).",
        "Dijkstra greedily chooses the unvisited vertex with the minimum tentative distance."
      ],
      keywords: ["bfs", "dijkstra", "shortest path", "weighted graph", "priority queue", "time complexity", "greedy"],
      difficulty: "Hard"
    },
    {
      id: "se_3",
      category: "System Design",
      question: "How would you design a URL Shortener service like Bit.ly? Cover database schema, encoding algorithm (Base62), and scalability.",
      expectedKeyPoints: [
        "Use auto-incrementing ID or distributed snowflake ID hashed into Base62 characters [a-z, A-Z, 0-9] for 6-7 char unique URLs.",
        "Database schema with original_url, short_code, created_at, user_id, and click_stats.",
        "Cache popular short URLs in Redis with LRU eviction to serve 95% of redirect reads in single-digit milliseconds.",
        "Load balancers with stateless app servers."
      ],
      keywords: ["url shortener", "base62", "snowflake id", "hashing", "redis cache", "load balancing", "database schema"],
      difficulty: "Hard"
    },
    {
      id: "se_4",
      category: "Behavioral / Leadership (STAR)",
      question: "Tell me about a time you resolved a critical production outage or difficult technical disagreement within your engineering team.",
      expectedKeyPoints: [
        "Structured with Situation, Task, Action, and Result (STAR framework).",
        "Demonstrated systematic debugging, root-cause analysis (RCA), and clear stakeholder communication.",
        "Collaborative attitude, objective data-driven decision making, and post-mortem prevention action items."
      ],
      keywords: ["star method", "situation", "task", "action", "result", "communication", "root cause", "post mortem", "teamwork"],
      difficulty: "Medium"
    }
  ]
};

export const getQuestionsForInterview = ({
  role = "Flutter Developer",
  type = "Technical",
  difficulty = "Medium",
  count = 5
}) => {
  const roleQuestions =
    interviewQuestionBank[role] || interviewQuestionBank["Software Engineer"];
  const behavioralQuestions = interviewQuestionBank["Software Engineer"].filter(
    (q) => q.category.includes("Behavioral") || q.category.includes("Design")
  );
  const allOtherQuestions = Object.entries(interviewQuestionBank)
    .filter(([r]) => r !== role)
    .flatMap(([, qs]) => qs);

  const shuffle = (arr) => [...arr].sort(() => 0.5 - Math.random());
  const prioritizeByDifficulty = (arr) => {
    const exact = shuffle(arr.filter((q) => q.difficulty === difficulty));
    const others = shuffle(arr.filter((q) => q.difficulty !== difficulty));
    return [...exact, ...others];
  };

  let pool;
  if (type === "Behavioral" || type === "HR") {
    pool = [
      ...prioritizeByDifficulty(behavioralQuestions),
      ...prioritizeByDifficulty(roleQuestions)
    ];
  } else if (type === "Mixed") {
    pool = [
      ...prioritizeByDifficulty(roleQuestions),
      ...prioritizeByDifficulty(behavioralQuestions)
    ];
  } else {
    pool = prioritizeByDifficulty(roleQuestions);
  }

  // Deduplicate and top up with cross-role engineering questions if count > role bank size
  const seen = new Set();
  const uniquePool = [];
  const candidates = [...pool, ...prioritizeByDifficulty(allOtherQuestions)];
  for (const q of candidates) {
    if (!seen.has(q.id)) {
      seen.add(q.id);
      uniquePool.push(q);
    }
    if (uniquePool.length >= count) break;
  }

  return uniquePool.slice(0, count);
};
