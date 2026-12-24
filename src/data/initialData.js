export const defaultUser = {
  id: "usr_001",
  name: "Prince Gupta",
  email: "prince.gupta@example.com",
  role: "Flutter Developer",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  phone: "+91 98765 43210",
  location: "Bangalore, India",
  github: "https://github.com/princegupta",
  linkedin: "https://linkedin.com/in/princegupta",
  portfolio: "https://princegupta.dev",
  bio: "Passionate Flutter & Frontend Developer with 2+ years of experience crafting cross-platform applications, clean UI/UX, and state management using GetX & BLoC.",
  skills: [
    "Flutter",
    "Dart",
    "React.js",
    "GetX",
    "REST APIs",
    "Firebase",
    "Tailwind CSS",
    "Git",
    "Clean Architecture"
  ],
  experienceYears: "2+ Years"
};

export const defaultResumeData = {
  personalInfo: {
    fullName: "Prince Gupta",
    jobTitle: "Senior Flutter & Frontend Developer",
    email: "prince.gupta@example.com",
    phone: "+91 98765 43210",
    location: "Bangalore, India",
    website: "https://princegupta.dev",
    linkedin: "https://linkedin.com/in/princegupta",
    github: "https://github.com/princegupta"
  },
  summary:
    "Proactive Software Engineer specializing in Flutter, Dart, and React with over 2 years of proven track record building scalable, pixel-perfect mobile & web applications. Strong expertise in GetX/BLoC state management, REST API integration, and performance optimization.",
  skills: [
    "Flutter",
    "Dart",
    "React.js",
    "JavaScript",
    "GetX",
    "BLoC",
    "REST APIs",
    "Firebase",
    "Tailwind CSS",
    "Git / GitHub",
    "Clean Architecture",
    "CI/CD Fastlane"
  ],
  experience: [
    {
      id: "exp_1",
      role: "Flutter Developer",
      company: "TechNova Solutions",
      location: "Bangalore, India",
      startDate: "Jan 2024",
      endDate: "Present",
      current: true,
      description:
        "• Architected and shipped 3 cross-platform mobile apps using Flutter & GetX, resulting in 100K+ downloads.\n• Integrated RESTful APIs with automated caching and offline synchronization.\n• Improved app startup time by 35% through widget tree optimization and lazy loading."
    },
    {
      id: "exp_2",
      role: "Junior Mobile App Developer",
      company: "AppCraft Labs",
      location: "Remote",
      startDate: "Jun 2023",
      endDate: "Dec 2023",
      current: false,
      description:
        "• Built reusable Flutter custom widgets and responsive layouts following Material 3 guidelines.\n• Collaborated with backend developers to integrate Firebase Auth and Firestore real-time databases.\n• Implemented unit tests and widget tests achieving 75% code coverage."
    }
  ],
  education: [
    {
      id: "edu_1",
      degree: "Bachelor of Technology in Computer Science",
      institution: "National Institute of Technology",
      location: "India",
      startDate: "2019",
      endDate: "2023",
      grade: "8.6 CGPA"
    }
  ],
  projects: [
    {
      id: "proj_1",
      title: "AI Resume & Career Coach App",
      tech: "Flutter, FastAPI, Tailwind, OpenAI",
      link: "https://github.com/princegupta/ai-career-coach",
      description:
        "Developed a modern AI-driven career assistant that analyzes resumes, simulates mock interviews with voice recognition, and delivers actionable career suggestions."
    },
    {
      id: "proj_2",
      title: "FinTrack - Personal Finance Manager",
      tech: "Flutter, Firebase, Charts",
      link: "https://github.com/princegupta/fintrack",
      description:
        "Created an expense tracking application with automated receipt scanning, multi-currency support, and offline-first encrypted storage."
    }
  ],
  certifications: [
    {
      id: "cert_1",
      title: "Meta Certified Frontend Developer",
      issuer: "Coursera / Meta",
      date: "2023",
      link: ""
    },
    {
      id: "cert_2",
      title: "Complete Flutter & Dart Development Guide",
      issuer: "Udemy",
      date: "2023",
      link: ""
    }
  ]
};

export const defaultJobs = [
  {
    id: "job_1",
    company: "Google",
    role: "Flutter Developer",
    location: "Bangalore (Hybrid)",
    salary: "₹18 - ₹24 LPA",
    status: "Interview",
    appliedDate: "2026-08-20",
    url: "https://careers.google.com",
    notes: "Completed Round 1 Technical Screening. Next is System Design & Flutter Architecture interview."
  },
  {
    id: "job_2",
    company: "Uber",
    role: "Software Engineer - Mobile",
    location: "Hyderabad / Remote",
    salary: "₹22 - ₹28 LPA",
    status: "Applied",
    appliedDate: "2026-08-25",
    url: "https://uber.com/careers",
    notes: "Applied via employee referral. Waiting for recruiter call."
  },
  {
    id: "job_3",
    company: "Razorpay",
    role: "Frontend Engineer (React & Flutter)",
    location: "Bangalore",
    salary: "₹16 - ₹20 LPA",
    status: "Offer",
    appliedDate: "2026-08-10",
    url: "https://razorpay.com/jobs",
    notes: "Received formal offer letter! Reviewing compensation package."
  },
  {
    id: "job_4",
    company: "Swiggy",
    role: "Senior Flutter Engineer",
    location: "Bangalore",
    salary: "₹20 - ₹25 LPA",
    status: "Wishlist",
    appliedDate: "2026-08-28",
    url: "https://swiggy.com/careers",
    notes: "Need to polish Clean Architecture and BLoC questions before applying."
  },
  {
    id: "job_5",
    company: "Cred",
    role: "Mobile Developer",
    location: "Bangalore",
    salary: "₹25 - ₹30 LPA",
    status: "Rejected",
    appliedDate: "2026-07-15",
    url: "https://cred.club/careers",
    notes: "Targeting 4+ years experienced candidates. Recommended to re-apply in 6 months."
  }
];

export const defaultInterviewHistory = [
  {
    id: "int_001",
    date: "2026-09-01T11:30:00Z",
    role: "Flutter Developer",
    experience: "1-3 Years",
    type: "Technical",
    difficulty: "Medium",
    overallScore: 84,
    technicalScore: 88,
    communicationScore: 80,
    problemSolvingScore: 85,
    confidenceScore: 82,
    totalQuestions: 5,
    completedQuestions: 5
  },
  {
    id: "int_002",
    date: "2026-08-25T16:00:00Z",
    role: "React Developer",
    experience: "0-1 Years",
    type: "Technical",
    difficulty: "Easy",
    overallScore: 78,
    technicalScore: 82,
    communicationScore: 75,
    problemSolvingScore: 76,
    confidenceScore: 79,
    totalQuestions: 5,
    completedQuestions: 5
  }
];

export const defaultNotifications = [
  {
    id: "notif_1",
    title: "Resume Score Improved!",
    message: "Your resume scored 86/100 for Flutter Developer role.",
    timestamp: "10 mins ago",
    read: false,
    type: "success",
    link: "/resume-review"
  },
  {
    id: "notif_2",
    title: "Interview Completed",
    message: "You scored 84% in Flutter Technical Simulation.",
    timestamp: "2 hours ago",
    read: false,
    type: "info",
    link: "/interview"
  },
  {
    id: "notif_3",
    title: "Job Follow-up Reminder",
    message: "Google interview scheduled for upcoming week.",
    timestamp: "1 day ago",
    read: true,
    type: "warning",
    link: "/jobs"
  },
  {
    id: "notif_4",
    title: "Profile Completion",
    message: "Your profile is 85% complete. Add certifications to reach 100%.",
    timestamp: "3 days ago",
    read: true,
    type: "info",
    link: "/profile"
  }
];

export const exampleResumeText = `Prince Gupta
Flutter & Frontend Developer
Bangalore, India | prince.gupta@example.com | +91 98765 43210
GitHub: https://github.com/princegupta | LinkedIn: https://linkedin.com/in/princegupta

PROFESSIONAL SUMMARY
Results-driven Flutter and Frontend Developer with 2+ years of experience building cross-platform mobile and web applications. Expert in Dart, Flutter, React.js, GetX state management, and REST API integrations. Passionate about clean architecture, snappy 60fps animations, and writing maintainable code.

TECHNICAL SKILLS
• Languages: Dart, JavaScript (ES6+), TypeScript, HTML5, CSS3, SQL
• Frameworks & Libraries: Flutter, React.js, GetX, BLoC, Provider, Tailwind CSS
• Backend & Cloud: REST APIs, Firebase, Firestore, Cloud Messaging, Node.js basics
• Tools & Methodologies: Git, GitHub, Postman, Figma, Agile/Scrum, Clean Architecture

PROFESSIONAL EXPERIENCE
Flutter Developer | TechNova Solutions | Bangalore, India (Jan 2024 - Present)
• Spearheaded mobile application architecture using Flutter and GetX for enterprise fintech client with 100k+ active users.
• Integrated REST APIs with local SQLite caching, cutting network latency by 40% for offline usage.
• Optimized UI rendering and image caching pipelines, maintaining 60 FPS across low-end Android and iOS devices.
• Collaborated in an Agile squad to deliver 12 continuous sprint releases on Google Play and Apple App Store.

Junior Mobile Developer | AppCraft Labs | Remote (Jun 2023 - Dec 2023)
• Built reusable UI widget libraries and custom animations aligned with Material Design 3.
• Integrated Firebase Authentication, Push Notifications, and Cloud Firestore.
• Performed comprehensive unit and integration tests using flutter_test, elevating test coverage to 75%.

PROJECTS
• AI Career Assistant & Resume Coach: Built full-stack Flutter & React application for automated resume parsing, mock interviews, and skill gap visualization.
• FinTrack Expense Manager: Developed offline-first personal finance mobile app with biometric authentication and dynamic financial chart dashboards.

EDUCATION
Bachelor of Technology in Computer Science & Engineering
National Institute of Technology (2019 - 2023) | CGPA: 8.6/10`;
