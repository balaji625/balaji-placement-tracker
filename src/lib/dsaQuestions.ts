export interface DSAQuestion {
  id: string;
  name: string;
  number: number;
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
  link: string;
  status: "Not Started" | "Learning" | "Solved" | "Revised";
  notes: string;
  revisionCount: number;
  lastSolved: string | null;
  confidence: number;
  favorite: boolean;
}

const slug = (name: string, num: number) => {
  const map: Record<number, string> = {
    1: "two-sum", 3: "longest-substring-without-repeating-characters", 11: "container-with-most-water",
    15: "3sum", 42: "trapping-rain-water", 53: "maximum-subarray", 76: "minimum-window-substring",
    121: "best-time-to-buy-and-sell-stock", 209: "minimum-size-subarray-sum", 239: "sliding-window-maximum",
    33: "search-in-rotated-sorted-array", 34: "find-first-and-last-position-of-element-in-sorted-array",
    69: "sqrtx", 153: "find-minimum-in-rotated-sorted-array", 162: "find-peak-element",
    875: "koko-eating-bananas", 1011: "capacity-to-ship-packages-within-d-days",
    200: "number-of-islands", 994: "rotting-oranges", 133: "clone-graph",
    207: "course-schedule", 210: "course-schedule-ii", 127: "word-ladder",
    94: "binary-tree-inorder-traversal", 102: "binary-tree-level-order-traversal",
    104: "maximum-depth-of-binary-tree", 226: "invert-binary-tree",
    236: "lowest-common-ancestor-of-a-binary-tree", 543: "diameter-of-binary-tree",
    70: "climbing-stairs", 198: "house-robber", 300: "longest-increasing-subsequence",
    322: "coin-change", 1143: "longest-common-subsequence", 139: "word-break",
    20: "valid-parentheses", 155: "min-stack", 739: "daily-temperatures",
    84: "largest-rectangle-in-histogram", 46: "permutations", 78: "subsets",
    39: "combination-sum", 17: "letter-combinations-of-a-phone-number",
    215: "kth-largest-element-in-an-array", 347: "top-k-frequent-elements",
    56: "merge-intervals", 435: "non-overlapping-intervals", 621: "task-scheduler",
    136: "single-number", 191: "number-of-1-bits",
  };
  return map[num] || name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
};

const make = (
  num: number,
  name: string,
  topic: string,
  difficulty: DSAQuestion["difficulty"]
): DSAQuestion => ({
  id: `q${num}`,
  number: num,
  name,
  topic,
  difficulty,
  link: `https://leetcode.com/problems/${slug(name, num)}/`,
  status: "Not Started",
  notes: "",
  revisionCount: 0,
  lastSolved: null,
  confidence: 0,
  favorite: false,
});

export const PRELOADED_DSA: DSAQuestion[] = [
  make(1, "Two Sum", "Arrays", "Easy"),
  make(3, "Longest Substring Without Repeating Characters", "Sliding Window", "Medium"),
  make(11, "Container With Most Water", "Two Pointers", "Medium"),
  make(15, "3Sum", "Two Pointers", "Medium"),
  make(42, "Trapping Rain Water", "Two Pointers", "Hard"),
  make(53, "Maximum Subarray", "Arrays", "Medium"),
  make(76, "Minimum Window Substring", "Sliding Window", "Hard"),
  make(121, "Best Time to Buy and Sell Stock", "Arrays", "Easy"),
  make(209, "Minimum Size Subarray Sum", "Sliding Window", "Medium"),
  make(239, "Sliding Window Maximum", "Sliding Window", "Hard"),
  make(33, "Search in Rotated Sorted Array", "Binary Search", "Medium"),
  make(34, "Find First and Last Position", "Binary Search", "Medium"),
  make(69, "Sqrt(x)", "Binary Search", "Easy"),
  make(153, "Find Minimum in Rotated Sorted Array", "Binary Search", "Medium"),
  make(162, "Find Peak Element", "Binary Search", "Medium"),
  make(875, "Koko Eating Bananas", "Binary Search", "Medium"),
  make(1011, "Capacity To Ship Packages", "Binary Search", "Medium"),
  make(200, "Number of Islands", "Graphs", "Medium"),
  make(994, "Rotting Oranges", "Graphs", "Medium"),
  make(133, "Clone Graph", "Graphs", "Medium"),
  make(207, "Course Schedule", "Graphs", "Medium"),
  make(210, "Course Schedule II", "Graphs", "Medium"),
  make(127, "Word Ladder", "Graphs", "Hard"),
  make(94, "Inorder Traversal", "Trees", "Easy"),
  make(102, "Level Order Traversal", "Trees", "Medium"),
  make(104, "Maximum Depth", "Trees", "Easy"),
  make(226, "Invert Binary Tree", "Trees", "Easy"),
  make(236, "Lowest Common Ancestor", "Trees", "Medium"),
  make(543, "Diameter of Binary Tree", "Trees", "Easy"),
  make(70, "Climbing Stairs", "DP", "Easy"),
  make(198, "House Robber", "DP", "Medium"),
  make(300, "Longest Increasing Subsequence", "DP", "Medium"),
  make(322, "Coin Change", "DP", "Medium"),
  make(1143, "Longest Common Subsequence", "DP", "Medium"),
  make(139, "Word Break", "DP", "Medium"),
  make(20, "Valid Parentheses", "Stack", "Easy"),
  make(155, "Min Stack", "Stack", "Medium"),
  make(739, "Daily Temperatures", "Stack", "Medium"),
  make(84, "Largest Rectangle Histogram", "Stack", "Hard"),
  make(46, "Permutations", "Backtracking", "Medium"),
  make(78, "Subsets", "Backtracking", "Medium"),
  make(39, "Combination Sum", "Backtracking", "Medium"),
  make(17, "Letter Combinations", "Backtracking", "Medium"),
  make(215, "Kth Largest", "Heap", "Medium"),
  make(347, "Top K Frequent", "Heap", "Medium"),
  make(56, "Merge Intervals", "Greedy", "Medium"),
  make(435, "Non-overlapping Intervals", "Greedy", "Medium"),
  make(621, "Task Scheduler", "Greedy", "Medium"),
  make(136, "Single Number", "Bit Manipulation", "Easy"),
  make(191, "Number of 1 Bits", "Bit Manipulation", "Easy"),
];

/* ============================================================
   STRUCTURED LEARNING ROADMAPS
   Each phase has subtopics. Each subtopic gets its own progress
   record { status, confidence, notes, resource, timeSpent, lastStudied }.
   ============================================================ */

export interface RoadmapTopic {
  name: string;
  subtopics: string[];
  resource?: string;
}
export interface RoadmapPhase {
  phase: string;
  description: string;
  topics: RoadmapTopic[];
}

export const WEB_DEV_ROADMAP: RoadmapPhase[] = [
  {
    phase: "Frontend Foundations",
    description: "Markup, styling, and the language of the web.",
    topics: [
      { name: "HTML", subtopics: ["Basics", "Forms", "Tables", "Semantic Tags", "Accessibility"], resource: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
      { name: "CSS", subtopics: ["Selectors", "Box Model", "Flexbox", "Grid", "Animations", "Responsive Design"], resource: "https://web.dev/learn/css" },
      { name: "JavaScript", subtopics: ["Variables", "Functions", "Arrays", "Objects", "DOM", "Events", "Async/Await", "Fetch API", "ES6+"], resource: "https://javascript.info" },
    ],
  },
  {
    phase: "Modern Frontend",
    description: "Build production UIs with React + Tailwind.",
    topics: [
      { name: "React", subtopics: ["Components", "Props", "State", "Hooks", "Routing", "Context API", "API Calls", "Forms", "Project Structure"], resource: "https://react.dev/learn" },
      { name: "Tailwind CSS", subtopics: ["Utility Classes", "Layouts", "Responsive UI", "Custom Themes"], resource: "https://tailwindcss.com/docs" },
      { name: "TypeScript", subtopics: ["Types", "Interfaces", "Generics", "React + TS"], resource: "https://www.typescriptlang.org/docs/" },
    ],
  },
  {
    phase: "Backend & APIs",
    description: "Server-side fundamentals and REST API design.",
    topics: [
      { name: "REST APIs", subtopics: ["Methods", "Status Codes", "Resource Design", "Versioning"], resource: "https://restfulapi.net" },
      { name: "Authentication", subtopics: ["JWT", "Sessions", "OAuth", "Password Hashing"], resource: "https://jwt.io/introduction" },
    ],
  },
  {
    phase: "Databases",
    description: "Modeling and querying real-world data.",
    topics: [
      { name: "SQL", subtopics: ["Basics", "Joins", "Indexes", "Procedures", "Transactions"], resource: "https://sqlbolt.com" },
      { name: "PostgreSQL", subtopics: ["Setup", "Advanced Queries", "JSON Fields", "Performance"], resource: "https://www.postgresql.org/docs/" },
      { name: "Firebase Realtime DB", subtopics: ["Data Modeling", "Security Rules", "Listeners", "Offline"], resource: "https://firebase.google.com/docs/database" },
    ],
  },
  {
    phase: "DevOps & Projects",
    description: "Ship real projects.",
    topics: [
      { name: "Deployment", subtopics: ["Vercel", "Netlify", "Render", "Domains"], resource: "https://vercel.com/docs" },
      { name: "Capstone Projects", subtopics: ["Portfolio", "E-commerce", "Social Feed", "AI Chat App"] },
    ],
  },
];

export const PYTHON_ROADMAP: RoadmapPhase[] = [
  {
    phase: "Python Core",
    description: "Master the language fundamentals.",
    topics: [
      { name: "Basics", subtopics: ["Variables", "Loops", "Functions", "File Handling", "Exception Handling", "Modules"], resource: "https://docs.python.org/3/tutorial/" },
      { name: "OOP", subtopics: ["Classes", "Inheritance", "Polymorphism", "Encapsulation", "Abstraction", "Dunder Methods"], resource: "https://realpython.com/python3-object-oriented-programming/" },
      { name: "Pythonic Tools", subtopics: ["Decorators", "Iterators", "Generators", "Context Managers", "Comprehensions"], resource: "https://realpython.com/" },
    ],
  },
  {
    phase: "Advanced Python",
    description: "Concurrency, packaging, and production-ready Python.",
    topics: [
      { name: "Concurrency", subtopics: ["Multithreading", "Multiprocessing", "Asyncio", "Event Loop"], resource: "https://docs.python.org/3/library/asyncio.html" },
      { name: "Tooling", subtopics: ["Virtual Environments", "Packaging", "pip & Poetry", "Logging", "Testing (pytest)"], resource: "https://docs.python.org/3/tutorial/venv.html" },
    ],
  },
  {
    phase: "Flask",
    description: "Lightweight Python web framework.",
    topics: [
      { name: "Flask Essentials", subtopics: ["Routing", "Templates (Jinja)", "Forms", "Sessions", "Blueprints"], resource: "https://flask.palletsprojects.com" },
      { name: "Flask APIs & Deploy", subtopics: ["JSON APIs", "Flask-SQLAlchemy", "Flask-Login", "Deployment"], resource: "https://flask.palletsprojects.com/en/latest/deploying/" },
    ],
  },
  {
    phase: "FastAPI",
    description: "Modern, fast, async Python APIs.",
    topics: [
      { name: "FastAPI Basics", subtopics: ["Path Params", "Query Params", "Pydantic Models", "Dependency Injection"], resource: "https://fastapi.tiangolo.com" },
      { name: "FastAPI Production", subtopics: ["REST APIs", "JWT Auth", "Async Endpoints", "OpenAPI Docs", "Background Tasks"], resource: "https://fastapi.tiangolo.com/tutorial/security/" },
    ],
  },
  {
    phase: "Django",
    description: "Batteries-included full-stack framework.",
    topics: [
      { name: "Django Core", subtopics: ["Models", "ORM", "Admin Panel", "Views", "Templates", "Forms"], resource: "https://docs.djangoproject.com" },
      { name: "Django REST Framework", subtopics: ["Serializers", "ViewSets", "Routers", "CRUD APIs", "Authentication", "Permissions", "Throttling"], resource: "https://www.django-rest-framework.org" },
    ],
  },
  {
    phase: "Data & Projects",
    description: "Apply Python to real problems.",
    topics: [
      { name: "Libraries", subtopics: ["NumPy", "Pandas", "Requests", "BeautifulSoup"], resource: "https://pandas.pydata.org/docs/" },
      { name: "Capstone Projects", subtopics: ["REST API + JWT", "Web Scraper", "Data Dashboard", "Resume API"] },
    ],
  },
];

/** Flatten roadmap into ordered (phase, topic, subtopic) keys for next-step suggestions. */
export const flattenRoadmap = (roadmap: RoadmapPhase[]) => {
  const out: { key: string; phase: string; topic: string; subtopic: string }[] = [];
  for (const p of roadmap) {
    for (const t of p.topics) {
      for (const s of t.subtopics) {
        out.push({ key: `${p.phase}__${t.name}__${s}`, phase: p.phase, topic: t.name, subtopic: s });
      }
    }
  }
  return out;
};

// Backwards compat with older simple WebDev tracker (kept so Dashboard math doesn't break)
export const WEB_DEV_TOPICS = [
  { category: "Frontend", topics: ["HTML", "CSS", "JavaScript", "React", "Tailwind", "Bootstrap", "TypeScript"] },
  { category: "Backend", topics: ["Python", "Flask", "FastAPI", "REST APIs", "JWT", "Authentication"] },
  { category: "Database", topics: ["SQL", "MySQL", "PostgreSQL", "Firebase"] },
];

export const CORE_SUBJECTS = [
  { subject: "OOPS", topics: ["Class", "Object", "Inheritance", "Polymorphism", "Abstraction", "Encapsulation"] },
  { subject: "DBMS", topics: ["Keys", "Normalization", "Transactions", "Indexing"] },
  { subject: "SQL", topics: ["Queries", "Joins", "Group By", "Subqueries", "Window Functions"] },
  { subject: "Computer Networks", topics: ["OSI", "TCP/IP", "HTTP", "HTTPS", "DNS", "Routing", "TCP vs UDP"] },
  { subject: "Operating Systems", topics: ["Process", "Thread", "Scheduling", "Deadlock", "Memory"] },
  { subject: "System Design", topics: ["Load Balancer", "Cache", "Scaling", "API Design", "Sharding"] },
];

export const APTITUDE_CATEGORIES = ["Quantitative", "Logical Reasoning", "Verbal", "Coding Aptitude"];

export const QUOTES = [
  "You are closer than you think.",
  "Every solved problem builds your future.",
  "Stay disciplined.",
  "Crack the placement season.",
  "Consistency beats intensity.",
  "Small steps every day.",
  "Master the fundamentals first.",
  "Your dream job is one commit away.",
];

export const FOOTER_QUOTES = [
  "Keep showing up.",
  "Small progress wins.",
  "Focus beats talent.",
  "Your offer letter is loading.",
  "Discipline today, freedom tomorrow.",
];
