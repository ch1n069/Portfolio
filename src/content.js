// All the words on the site live here, so you can update them without touching layout code.
// Facts come from Bruno's résumé (public/Bruno-Gatiba-Full-Stack-Engineer.pdf).
import project1 from "./assets/img/project-1.jpg";
import project2 from "./assets/img/project-2.jpg";
import project3 from "./assets/img/project-3.jpg";
import project4 from "./assets/img/project-4.jpg";
import project5 from "./assets/img/project-5.jpg";
import project6 from "./assets/img/project-6.jpg";

export const profile = {
  name: "Bruno Gatiba",
  role: "Full-Stack Engineer",
  location: "Nairobi",
  country: "Kenya",
  // Your new CV says brunolapachino@ (one "l"); the old CV and site say brunolalpachino@.
  // Check which one is right and change it here.
  email: "brunolalpachino@gmail.com",
  phone: "+254 797 650 377",
  linkedin: "https://www.linkedin.com/in/bruno-gatiba-b8bb6b182/",
  github: "https://github.com/ch1n069",
  cv: "/Bruno-Gatiba-Full-Stack-Engineer.pdf",
  availability: "Remote, EMEA time zones",
};

export const welcome = {
  greeting: "Hello, world.",
  subtitle: "Hujambo, and welcome to my portfolio.",
  // The statement the greeting turns into.
  lead: "I'm Bruno Gatiba, a Full-Stack Engineer from Nairobi.",
  rest:
    "For 4+ years I've built web apps with React and TypeScript on the front end and Python on the back end, for B2B SaaS and fintech teams across five continents.",
};

export const about = {
  lede:
    "I'm the engineer who finds out why it broke, fixes it at the root, then makes sure it can't break quietly again.",
  paragraphs: [
    "I build full-stack web applications with React and TypeScript on the front end and Python (Django, FastAPI) on the back end. I design well-structured REST APIs, consume GraphQL ones, and care about clean, responsive UI built with modern CSS.",
    "Most of my work has been on B2B SaaS and fintech products: a commission-tracking platform across 50+ programs, and payment and invoicing systems handling $5M+ in quarterly transactions, where I fixed a sync bug that was paying customers twice and built the reconciliation that recovered the money.",
    "I write unit and integration tests, use AI coding tools every day while reviewing their output carefully, and work asynchronously with remote teams across Europe, Asia, Africa, the US and Australia.",
  ],
};

export const stats = [
  { value: "4+", label: "years building production web apps" },
  { value: "$5M+", label: "in quarterly transactions through invoicing I built" },
  { value: "50%+", label: "faster key pages after my React performance work" },
];

// Featured work: drawn as illustrations, since these projects have no screenshots yet.
// Add `code` and/or `live` URLs and the card shows links to them.
export const featured = [
  {
    slug: "paystream",
    title: "Paystream",
    tag: "Distributed system · Payments",
    kind: "queue",
    tint: "#f6e3e7",
    dates: "Oct to Nov 2025",
    desc:
      "A containerised microservices system with Redis-backed async queues that handles 1,000+ concurrent transactions, cut processing latency by 40% and flags anomalous payments with 95% accuracy.",
    stack: ["Python", "Redis", "Docker", "Microservices"],
    code: "",
    live: "",
  },
  {
    slug: "tariff",
    title: "AI Tariff Classification Assistant",
    tag: "LLM app · Trade",
    kind: "chat",
    tint: "#e3efe9",
    dates: "In development",
    desc:
      "Describe a product and an LLM suggests its HS tariff code with an explanation, while a licensed customs broker makes the final call.",
    stack: ["LLM", "Human in the loop", "Python"],
    code: "",
    live: "",
  },
];

export const earlier = [
  { title: "Awwards website", tag: "Web app", image: project1, desc: "Submit web apps and have them rated on design, usability and content." },
  { title: "Pitch Na Sisi", tag: "Web app", image: project2, desc: "Links startups to investors, who back the most viable ideas." },
  { title: "Git search", tag: "Web app", image: project3, desc: "Search GitHub for people, or find projects by technology." },
  { title: "Photo app", tag: "Web app", image: project4, desc: "An online library to upload and keep your best photo memories." },
  { title: "Designer Quotes", tag: "Web app", image: project5, desc: "Share the quotes that shaped you and browse other people's." },
  { title: "Akan Name generator", tag: "Web app", image: project6, desc: "Get your Ghanaian Akan name from the day you were born." },
];

export const experience = [
  {
    role: "Full-Stack Engineer",
    company: "Brunt Work",
    type: "Contract · Remote, Miami",
    start: "2026-02",
    end: "2026-10",
    points: [
      "Traced a QuickBooks sync bug that was creating duplicate customers and paying them twice, and fixed it at the root.",
      "Built reconciliation logic that found every overpayment, so the money could be recovered as customer credits.",
      "Designed automated consistency checks that flag mismatches before they reach the books.",
      "Profiled and optimised the slowest React pages, improving performance by 50%+ in Lighthouse, and migrated about half the legacy class components to Hooks.",
    ],
    tech: ["Python", "Django", "PostgreSQL", "Celery", "Redis", "React"],
  },
  {
    role: "Full-Stack Engineer & Technical Team Lead",
    company: "SIEC Pvt Ltd",
    type: "Remote, Melbourne",
    start: "2023-10",
    end: "2026-01",
    points: [
      "Led a commission-tracking SaaS platform that automated calculation rules across 50+ programs, cutting manual effort by 18%.",
      "Engineered an invoice generation module supporting $5M+ in quarterly transactions, with 10% faster turnaround.",
      "Shipped a React and Chart.js analytics dashboard that sped up leadership decisions by 22%.",
      "Ran Agile sprints as Scrum Master across Kenya, Australia and India, and mentored junior engineers, cutting review cycles by 30%.",
    ],
    tech: ["React", "Next.js", "TypeScript", "Node.js", "Nest.js", "MySQL"],
  },
  {
    role: "Technical Mentor",
    company: "Talent Match",
    type: "Remote, Johannesburg",
    start: "2025-09",
    end: "2025-10",
    points: [
      "Coached 3 junior developers on clean code, component design and REST API patterns, cutting their time to productivity by 40%.",
    ],
  },
  {
    role: "Mobile Developer",
    company: "Bring Back Australia",
    type: "Remote, Adelaide",
    start: "2023-03",
    end: "2023-11",
    points: [
      "Profiled the React Native app and applied code splitting and rendering optimisations, improving responsiveness by 20%.",
      "Built a new onboarding flow and a 7-day guest-access feature, raising trial-to-signup conversion by 10%.",
    ],
  },
  {
    role: "Front-End Developer",
    company: "Bring Back Australia",
    type: "Remote, Adelaide",
    start: "2022-12",
    end: "2023-11",
    points: [
      "Built a tax-transparency dashboard in React with 50+ dynamic data visualisations, lifting analyst engagement by 40%.",
      "Optimised API integrations and client-side fetching, making data retrieval 35% faster.",
    ],
    tech: ["React", "Redux", "JavaScript", "REST APIs"],
  },
];

export const education = [
  { title: "BSc Information Technology", school: "Jomo Kenyatta University of Agriculture and Technology", dates: "2021" },
  { title: "Certificate in Software Development", school: "Moringa School", dates: "2022" },
];

export const process = [
  { title: "Find the real problem", body: "I start from what's hurting people or the business, not from the ticket, so we fix the thing that matters.", icon: "target" },
  { title: "Trace the root cause", body: "I profile, read the logs and follow the data until I know why it happens, not just where.", icon: "search" },
  { title: "Design the fix", body: "Clean APIs, clear data models and components the rest of the team can build on.", icon: "layout" },
  { title: "Build and test it", body: "Unit and integration tests around the change, and careful review of any AI-written code.", icon: "code" },
  { title: "Guard against regressions", body: "Checks and monitoring that catch the problem early, so failures can't go silent again.", icon: "shield" },
];

export const services = [
  { title: "Full-stack web apps", body: "React and TypeScript front ends on Django, FastAPI or Node.js back ends, built to production.", icon: "code" },
  { title: "API design", body: "Well-structured REST APIs, GraphQL integrations, and the data models behind them.", icon: "server" },
  { title: "Fintech and payments", body: "Payments, invoicing and reconciliation that keep two systems in agreement.", icon: "card" },
  { title: "Performance work", body: "Profiling slow pages and apps, then making them measurably faster.", icon: "gauge" },
  { title: "Testing and quality", body: "Jest, React Testing Library, pytest and Playwright, with code review that teaches.", icon: "check" },
  { title: "Team lead and mentoring", body: "Scrum Master experience, sprint planning across time zones, and coaching juniors.", icon: "users" },
];

// Each item: [label, simple-icons export name or null for a monogram tile]
export const tools = [
  {
    group: "Front end",
    note: "Fast, responsive interfaces.",
    items: [
      ["React", "siReact"], ["TypeScript", "siTypescript"], ["Next.js", "siNextdotjs"],
      ["Redux", "siRedux"], ["Tailwind CSS", "siTailwindcss"], ["Material UI", "siMui"],
      ["Sass", "siSass"], ["JavaScript", "siJavascript"],
    ],
  },
  {
    group: "Back end and APIs",
    note: "The services and data underneath.",
    items: [
      ["Python", "siPython"], ["Django", "siDjango"], ["FastAPI", "siFastapi"], ["Flask", "siFlask"],
      ["Celery", "siCelery"], ["GraphQL", "siGraphql"], ["Node.js", "siNodedotjs"], ["Nest.js", "siNestjs"],
    ],
  },
  {
    group: "Data and infrastructure",
    note: "Where it runs and what it stores.",
    items: [
      ["PostgreSQL", "siPostgresql"], ["MySQL", "siMysql"], ["Redis", "siRedis"], ["Docker", "siDocker"],
      ["Kubernetes", "siKubernetes"], ["AWS", null], ["GitHub", "siGithub"],
    ],
  },
  {
    group: "Testing",
    note: "Confidence before it ships.",
    items: [["Jest", "siJest"], ["Testing Library", "siTestinglibrary"], ["pytest", "siPytest"], ["Playwright", null]],
  },
  {
    group: "AI coding tools",
    note: "Used daily, reviewed carefully.",
    items: [["Cursor", null], ["Claude Code", "siClaude"], ["GitHub Copilot", "siGithubcopilot"], ["Codex", "siOpenai"]],
  },
];

// Real quotes only. Add entries like:
// { name: "Jane Doe", role: "Engineering Manager, SIEC", quote: "..." }
// The Testimonials section appears automatically once this list has entries.
export const testimonials = [];

export const ticker = [
  "Full-stack engineering", "React", "TypeScript", "Python", "Django", "FastAPI",
  "REST APIs", "Payments", "Performance", "Testing",
];

export const sections = [
  { id: "about", label: "About me" },
  { id: "work", label: "Selected work" },
  { id: "experience", label: "Where I've worked" },
  { id: "process", label: "How I work" },
  { id: "services", label: "Services" },
  { id: "tools", label: "Tools" },
  ...(testimonials.length ? [{ id: "testimonials", label: "Testimonials" }] : []),
];

// Shown in the résumé pop-up.
export const resume = {
  summary:
    "Full-stack engineer with 4+ years building web applications with React and TypeScript on the front end and Python (Django, FastAPI) on the back end, on B2B SaaS and fintech products.",
  skills: [
    ["Front end", "React (Hooks), TypeScript, JavaScript, Next.js, Redux, HTML5, CSS3, Sass, Material UI, Tailwind CSS"],
    ["Back end and APIs", "Python, Django, Django REST Framework, FastAPI, Flask, Celery, REST API design, GraphQL, Node.js, Nest.js"],
    ["Testing", "Unit and integration testing, Jest, React Testing Library, pytest, Playwright, code review"],
    ["Data and infrastructure", "PostgreSQL, MySQL, Redis, Docker, Kubernetes, AWS, CI/CD, Git, GitHub"],
    ["Practices", "B2B SaaS, fintech (payments, reconciliation, invoicing), performance, security, Agile/Scrum (Scrum Master)"],
  ],
  languages: "English: fluent, professional written and spoken",
};
