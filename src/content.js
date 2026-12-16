// All the words on the site live here, so you can update them without touching layout code.
import project1 from "./assets/img/project-1.jpg";
import project2 from "./assets/img/project-2.jpg";
import project3 from "./assets/img/project-3.jpg";
import project4 from "./assets/img/project-4.jpg";
import project5 from "./assets/img/project-5.jpg";
import project6 from "./assets/img/project-6.jpg";

export const profile = {
  name: "Bruno Gatiba",
  role: "Full-stack Software Engineer",
  location: "Kenya",
  email: "brunolalpachino@gmail.com",
  linkedin: "https://www.linkedin.com/in/bruno-gatiba-b8bb6b182/",
  github: "https://github.com/ch1n069",
  cv: "/Bruno-Gatiba-Fullstack-developer.pdf",
};

export const sections = [
  { id: "about", label: "About me" },
  { id: "work", label: "Selected work" },
  { id: "experience", label: "Where I've worked" },
  { id: "process", label: "How I build" },
  { id: "services", label: "Services" },
  { id: "stack", label: "Stack" },
];

export const stats = [
  { value: "2021", label: "shipping production software since" },
  { value: "30+", label: "projects completed" },
  { value: "4", label: "engineering roles, most of them remote" },
];

export const projects = [
  {
    title: "Awwards website",
    tag: "Web app · Community",
    image: project1,
    tint: "#f4e6dc",
    desc: "A place to submit your best web applications and have them rated on design, usability and content.",
  },
  {
    title: "Pitch Na Sisi",
    tag: "Web app · Startups",
    image: project2,
    tint: "#f6e3e7",
    desc: "Links startups to investors, who then back the most viable ideas on the platform.",
  },
  {
    title: "Git search",
    tag: "Web app · Developer tools",
    image: project3,
    tint: "#e3efe9",
    desc: "Search GitHub for people, or find projects by the technology they're built with.",
  },
  {
    title: "Photo app",
    tag: "Web app · Media",
    image: project4,
    tint: "#ece6f3",
    desc: "An online photo library: sign up, then upload and keep your best photo memories in one place.",
  },
  {
    title: "Designer Quotes",
    tag: "Web app · Social",
    image: project5,
    tint: "#f3ede2",
    desc: "Share the quotes that have shaped you, and browse the ones other people found powerful.",
  },
  {
    title: "Akan Name generator",
    tag: "Web app · Culture",
    image: project6,
    tint: "#fbe9d7",
    desc: "Enter your date of birth and get your Ghanaian Akan name, based on the day you were born.",
  },
];

export const experience = [
  {
    role: "Software Developer",
    company: "SIEC Pvt Ltd",
    type: "Remote · Australia",
    dates: "2023 to now",
    current: true,
  },
  {
    role: "Software Developer",
    company: "Bring Back Australia",
    type: "Remote · Australia",
    dates: "2021 to 2022",
  },
  {
    role: "Software Developer Consultant",
    company: "Independent",
    type: "Contract",
    dates: "2021 to 2022",
  },
  {
    role: "Software Engineer",
    company: "Noba Tech",
    type: "Part-time",
    dates: "2021 to 2022",
  },
];

export const education = [
  { title: "Software Engineering", school: "Moringa School", dates: "2022" },
  { title: "Information Technology", school: "Jomo Kenyatta University", dates: "Completed" },
  { title: "CCNA 1 & 2", school: "Jomo Kenyatta University", dates: "2017" },
  { title: "Design", school: "Online", dates: "2021" },
];

export const process = [
  {
    title: "Understand the problem",
    body: "I start with the people and the goal, so we agree on what success looks like before any code is written.",
    icon: "target",
  },
  {
    title: "Research the market",
    body: "I look at who the product is for and what already exists, so the solution fits the real need.",
    icon: "search",
  },
  {
    title: "Design a tailored solution",
    body: "Wireframes and human-centred interfaces, iterated on early while changes are still cheap.",
    icon: "layout",
  },
  {
    title: "Build it end to end",
    body: "From the database and API to the screen in your hand, on the web and on mobile.",
    icon: "code",
  },
  {
    title: "Launch and iterate",
    body: "I ship, watch how it's used, and keep improving it with the team.",
    icon: "rocket",
  },
];

export const services = [
  {
    title: "UI/UX and wireframing",
    body: "Human-centred, iterative designs and user-friendly interfaces for your product.",
    icon: "layout",
  },
  {
    title: "Cross-platform experiences",
    body: "One seamless experience that moves with your users across web and mobile.",
    icon: "devices",
  },
  {
    title: "Product design",
    body: "Research on the target market, a tailor-made solution, then launch and implementation.",
    icon: "bulb",
  },
  {
    title: "Full-stack web apps",
    body: "React front ends on top of Django, Flask or Node.js back ends, built to production.",
    icon: "code",
  },
  {
    title: "Mobile apps",
    body: "React Native apps that share logic with the web and feel at home on the phone.",
    icon: "phone",
  },
  {
    title: "APIs and back ends",
    body: "Clean REST APIs and the data models behind them, ready for the front end to use.",
    icon: "server",
  },
];

export const stack = [
  {
    group: "Front end",
    note: "Interfaces people use, on the web and on mobile.",
    items: ["React", "React Native", "JavaScript", "Angular", "Bootstrap", "HTML"],
  },
  {
    group: "Back end",
    note: "The APIs and data underneath.",
    items: ["Python", "Django", "Django REST Framework", "Flask", "Node.js", "Express"],
  },
];

export const ticker = [
  "Full-stack development",
  "UI/UX design",
  "React",
  "React Native",
  "Django",
  "REST APIs",
  "Product design",
  "Node.js",
];
