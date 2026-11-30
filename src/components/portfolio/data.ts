import projMdCollege from "@/assets/proj-mdcollege.png";
import projPortfolio from "@/assets/proj-portfolio.png";
import projScriptIndia from "@/assets/proj-scriptindia.png";
import harshilPortrait from "@/assets/harshil-portrait.jpg";
import meshdroidPdf from "../../../assets/Meshdroid Technologies Completion.pdf";
import scriptIndiaPdf from "../../../assets/Script_India_Completion.pdf";

export { harshilPortrait };

export const NAV = [
  { label: "Work", href: "#work", id: "nav-work" },
  { label: "Skills", href: "#stack", id: "nav-stack" },
  { label: "About", href: "#about", id: "nav-about" },
  { label: "Experience", href: "#experience", id: "nav-experience" },
  { label: "Education", href: "#education", id: "nav-education" },
  { label: "Contact", href: "#contact", id: "nav-contact" },
];

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

export interface TechSkill {
  name: string;
  icon: string;
  cat: "Frontend" | "Backend" | "Tools";
  level: string;
  invert?: boolean;
  desc: string;
}

export const STACK: TechSkill[] = [
  {
    name: "React",
    icon: `${DEVICON}/react/react-original.svg`,
    cat: "Frontend",
    level: "Strong",
    desc: "Building clean user screens, reusable parts, and fast updates",
  },
  {
    name: "JavaScript",
    icon: `${DEVICON}/javascript/javascript-original.svg`,
    cat: "Frontend",
    level: "Strong",
    desc: "Making web pages interactive, dynamic, and fast",
  },
  {
    name: "HTML5",
    icon: `${DEVICON}/html5/html5-original.svg`,
    cat: "Frontend",
    level: "Strong",
    desc: "Clean page structure, on-page SEO tags, and accessibility",
  },
  {
    name: "CSS3",
    icon: `${DEVICON}/css3/css3-original.svg`,
    cat: "Frontend",
    level: "Strong",
    desc: "Responsive layouts for phone and desktop, plus smooth motion",
  },
  {
    name: "Tailwind CSS",
    icon: `${DEVICON}/tailwindcss/tailwindcss-original.svg`,
    cat: "Frontend",
    level: "Strong",
    desc: "Fast, clean styling across all screen sizes",
  },
  {
    name: "Node.js",
    icon: `${DEVICON}/nodejs/nodejs-original.svg`,
    cat: "Backend",
    level: "Good",
    desc: "Running backend servers, REST APIs, and Socket.io live updates",
  },
  {
    name: "Express.js",
    icon: `${DEVICON}/express/express-original.svg`,
    cat: "Backend",
    level: "Good",
    desc: "Backend routes, JWT login security, and role-based access",
  },
  {
    name: "MySQL",
    icon: `${DEVICON}/mysql/mysql-original.svg`,
    cat: "Backend",
    level: "Good",
    desc: "Designing tables, SQL queries, and connecting app databases",
  },
  {
    name: "PHP",
    icon: `${DEVICON}/php/php-original.svg`,
    cat: "Backend",
    level: "Good",
    desc: "Server-side web apps, logins, and database connections",
  },
  {
    name: "Git",
    icon: `${DEVICON}/git/git-original.svg`,
    cat: "Tools",
    level: "Strong",
    desc: "Saving code history, branches, and tracking changes",
  },
  {
    name: "GitHub",
    icon: `${DEVICON}/github/github-original.svg`,
    cat: "Tools",
    level: "Strong",
    desc: "Sharing code, pull requests, and deploying live websites",
  },
];

export interface Project {
  n: string;
  title: string;
  sub: string;
  year: string;
  role: string;
  stack: string[];
  blurb: string;
  deepBlurb: string;
  features: string[];
  href: string;
  image: string;
}

export const PROJECTS: Project[] = [
  {
    n: "01",
    title: "Script India CRM",
    sub: "Individual Full-Stack CRM Web App",
    year: "2025 — 2026",
    role: "Individual Project · Full-Stack",
    stack: ["React", "Node.js", "Express.js", "MySQL", "Socket.io"],
    blurb:
      "An individual full-stack CRM app built with React, Node.js, Express.js, and MySQL featuring JWT logins, role access, and Socket.io live alerts.",
    deepBlurb:
      "Built as an individual project during my internship at Script India from Nov 2025 to May 2026. I built the React screens, backend REST APIs, JWT login security, role-based access, MySQL database, and Socket.io live notifications across 9 CRM modules.",
    features: [
      "9 CRM modules for leads, tasks, attendance, meetings, and reports",
      "JWT login security with role-based access control (RBAC)",
      "Real-time alerts powered by Socket.io",
      "Full-stack backend built with Node.js, Express.js, and MySQL",
    ],
    href: "https://scriptindia-crm.vercel.app/",
    image: projScriptIndia,
  },
  {
    n: "02",
    title: "MD College Portal",
    sub: "Student & College Management System",
    year: "2024",
    role: "Full-Stack Developer",
    stack: ["PHP", "MySQL", "JavaScript", "HTML5/CSS3"],
    blurb:
      "A complete college web portal to manage student and teacher logins, attendance, leave requests, and exam records.",
    deepBlurb:
      "Built at MeshDroid Technologies to help a college move from paper records to an online system. I built the MySQL database and PHP backend with separate role-based logins for teachers and students, plus attendance and leave tracking.",
    features: [
      "Separate role-based logins for Teachers and Students",
      "Attendance and leave management system",
      "Easy exam marks entry and student directory",
      "Clean, structured MySQL database",
    ],
    href: "https://meshdroid.com/Mtcollege/home.php",
    image: projMdCollege,
  },
  {
    n: "03",
    title: "Personal Portfolio",
    sub: "3D Animated Developer Website",
    year: "2026",
    role: "Design & Development",
    stack: ["React", "GSAP", "Tailwind CSS", "TypeScript", "Vite"],
    blurb:
      "My personal developer portfolio featuring a monochrome theme, typing intro curtain, 3D portrait frame, and GSAP scroll animations.",
    deepBlurb:
      "Designed and built to showcase my projects, skills, and work experience in a clean, minimal layout with 3D mouse-tilt effects, GSAP ScrollTrigger animations, and a working contact form.",
    features: [
      "Typing intro screen with smooth split-curtain reveal",
      "3D mouse-reactive portrait and pinned scroll project deck",
      "Clean monochrome layout built for phone and desktop",
      "Working contact form powered by Web3Forms",
    ],
    href: "https://harshill-portfolio.vercel.app/",
    image: projPortfolio,
  },
];

export const STATS = [
  { label: "B.Tech CGPA", value: 8.38, decimals: 2, suffix: "", sub: "Computer Science" },
  { label: "Projects Built", value: 3, decimals: 0, suffix: "+", sub: "Live Web Apps" },
  { label: "Tech Skills", value: 11, decimals: 0, suffix: "", sub: "Frontend & Backend" },
  {
    label: "Internships",
    value: 2,
    decimals: 0,
    prefix: "0",
    suffix: "",
    sub: "Real Work Experience",
  },
];

export const EDUCATION = [
  {
    period: "2022 — 2026",
    school: "Uka Tarsadia University · Bardoli, Gujarat",
    degree: "Bachelor of Technology in Computer Science & Engineering",
    grade: "8.38 / 10 CGPA",
    details:
      "Completed B.Tech in Computer Science & Engineering with focus on full-stack web development, databases, and software engineering.",
  },
  {
    period: "2020 — 2022",
    school: "Laxmi International School",
    degree: "12th Science (PCM + Computer Science)",
    grade: "63%",
    details: "Studied Physics, Chemistry, Math, and basic C++ programming.",
  },
  {
    period: "2019 — 2020",
    school: "Laxmi International School",
    degree: "10th Board (SSC)",
    grade: "80%",
    details: "Completed school with strong marks in Math and Computer basics.",
  },
];

export const EXPERIENCE = [
  {
    period: "Nov 2025 — May 2026",
    company: "Script India",
    domain: "scriptindia.in",
    location: "Vapi, Gujarat",
    role: "Web Developer Intern",
    body: "Built the Script India CRM app on my own using React, Node.js, Express.js, and MySQL. Added JWT login security, role-based access (RBAC), Socket.io live alerts, and 9 CRM modules covering leads, tasks, attendance, meetings, reports, and dashboards.",
    stack: ["React", "Node.js", "Express.js", "MySQL", "Socket.io", "JWT Auth"],
    certificate: scriptIndiaPdf,
    certTitle: "Script India Internship Certificate",
  },
  {
    period: "Jan — Apr 2024",
    company: "MeshDroid Technologies",
    domain: "meshdroid.com",
    location: "Navsari, Gujarat",
    role: "Web Developer Intern",
    body: "Built a College Management System using PHP, MySQL, HTML, CSS, and JavaScript. Added student and teacher login access along with attendance and leave tracking.",
    stack: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    certificate: meshdroidPdf,
    certTitle: "MeshDroid Technologies Completion Certificate",
  },
];
