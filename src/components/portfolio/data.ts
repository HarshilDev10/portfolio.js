import projMdCollege from "@/assets/proj-mdcollege.png";
import projPortfolio from "@/assets/proj-portfolio.png";
import projScriptIndia from "@/assets/proj-scriptindia.png";
import archMdCollege from "@/assets/arch-mdcollege.svg";
import archPortfolio from "@/assets/arch-portfolio.svg";
import archScriptIndia from "@/assets/arch-scriptindia.svg";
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
  desc: string;
}

export const STACK: TechSkill[] = [
  {
    name: "React",
    icon: `${DEVICON}/react/react-original.svg`,
    cat: "Frontend",
    level: "Strong",
    desc: "React Hooks, state management, reusable UI components, and dynamic rendering",
  },
  {
    name: "JavaScript",
    icon: `${DEVICON}/javascript/javascript-original.svg`,
    cat: "Frontend",
    level: "Strong",
    desc: "ES6+ interactive interfaces, DOM manipulation, and RESTful API integration",
  },
  {
    name: "HTML5",
    icon: `${DEVICON}/html5/html5-original.svg`,
    cat: "Frontend",
    level: "Strong",
    desc: "Semantic structure, accessibility, and on-page SEO fundamentals",
  },
  {
    name: "CSS3",
    icon: `${DEVICON}/css3/css3-original.svg`,
    cat: "Frontend",
    level: "Strong",
    desc: "Responsive web design, layouts, and consistent UI styling",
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
    desc: "Hosting repositories, pull requests, Vercel previews, and production deployment",
  },
];

export interface ProjectConcept {
  concept: string;
  where: string;
  detail: string;
}

export interface Project {
  n: string;
  title: string;
  sub: string;
  year: string;
  role: string;
  stack: string[];
  blurb: string;
  deepBlurb: string;
  architectureSummary: string;
  concepts: ProjectConcept[];
  features: string[];
  href: string;
  image: string;
  architectureImage: string;
}

export const PROJECTS: Project[] = [
  {
    n: "01",
    title: "Script India CRM",
    sub: "Full-Stack CRM Web Application",
    year: "2025 — 2026",
    role: "Full-Stack Engineering",
    stack: ["React", "Node.js", "Express.js", "MySQL", "Socket.io"],
    blurb:
      "Engineered a full-stack CRM application using React.js, Node.js, Express.js, and MySQL featuring separate Admin and Employee panels, JWT authentication, and Socket.io real-time alerts.",
    deepBlurb:
      "Engineered during my internship at Script India (Nov 2025 – May 2026) with dedicated Admin and Employee panels to manage leads, follow-ups, tasks, projects, meetings, and attendance. Established JWT + HTTP-only cookie authentication, role-based access control (RBAC), ownership validation, parameterized MySQL/TiDB SQL queries, Socket.io private rooms, GPS attendance verification, Cloudinary storage, and Nodemailer alerts.",
    architectureSummary:
      "Three-tier client-server architecture separating a dual-portal React.js SPA from a Node.js/Express REST & Socket.io backend, backed by parameterized MySQL/TiDB SQL queries, Cloudinary CDN storage, and Nodemailer SMTP automation.",
    concepts: [
      {
        concept: "Dual-Portal Component Architecture",
        where: "Admin Portal & Employee Portal (React.js + Tailwind CSS)",
        detail:
          "Structured modular, reusable React components and role-guarded routes separating Admin analytics (KPIs, lead funnel, team management) from Employee daily workflows (tasks, follow-ups, calendar).",
      },
      {
        concept: "JWT & HTTP-Only Cookie Authentication",
        where: "Login Flow, Session Persistence & Auth Middleware",
        detail:
          "Established signed JSON Web Tokens stored inside HTTP-only cookies instead of browser storage to mitigate XSS token exposure while validating session integrity on every API request.",
      },
      {
        concept: "Role-Based Access Control (RBAC) & Ownership Validation",
        where: "Express.js Middleware & Resource Endpoints",
        detail:
          "Enforced server-side permission middleware distinguishing Admin and Employee roles alongside record-level ownership verification so users only view or modify authorized leads and tasks.",
      },
      {
        concept: "Real-Time WebSockets (Socket.io Private Rooms)",
        where: "Notification Center & Live Module Updates",
        detail:
          "Integrated user-scoped Socket.io private rooms to broadcast instant notifications for new lead assignments, task status updates, and upcoming meetings without client polling.",
      },
      {
        concept: "Parameterized SQL & Relational Schema",
        where: "MySQL / TiDB Data Access Layer",
        detail:
          "Normalized relational tables connecting leads, follow-ups, tasks, projects, call/SMS logs, and attendance, executing parameterized SQL queries to eliminate SQL injection risks.",
      },
      {
        concept: "GPS Geolocation & Unified Schedule Calendar",
        where: "Attendance Check-In Module & Team Calendar",
        detail:
          "Captured browser Geolocation coordinates during check-in/check-out for automated GPS attendance verification and consolidated meetings, tasks, and follow-ups into one unified calendar.",
      },
      {
        concept: "Cloud Media Pipeline & Email Automation",
        where: "File Uploads (Cloudinary) & Notifications (Nodemailer)",
        detail:
          "Integrated Cloudinary CDN storage for profile photos and project attachments alongside Nodemailer SMTP pipelines for automated onboarding and lead/task alert emails.",
      },
    ],
    features: [
      "Component-based Admin and Employee dashboards with interactive KPI charts",
      "RESTful API integration, state management, and role-based access control (RBAC)",
      "Real-time UI notifications, file upload workflows, and JWT authentication",
      "GPS-based attendance tracking and calendar-based task & meeting scheduling",
    ],
    href: "https://scriptindia-crm.vercel.app/",
    image: projScriptIndia,
    architectureImage: archScriptIndia,
  },
  {
    n: "02",
    title: "MD College Portal",
    sub: "Student & College Management System",
    year: "2024",
    role: "Full-Stack Engineering",
    stack: ["PHP", "MySQL", "JavaScript", "HTML5/CSS3"],
    blurb:
      "A complete college web portal to manage student and teacher logins, attendance, leave requests, and exam records.",
    deepBlurb:
      "Engineered at MeshDroid Technologies to digitize college academic records and administrative workflows. Structured the relational MySQL database and PHP backend with separate role-based access for teachers and students, alongside attendance and leave tracking.",
    architectureSummary:
      "Server-rendered web application pairing an HTML5/CSS3/JavaScript interface with Core PHP session controllers and a normalized MySQL academic database.",
    concepts: [
      {
        concept: "PHP Session Authentication & Role Routing",
        where: "Login Controller, Faculty Dashboard & Student Portal",
        detail:
          "Implemented server-side PHP $_SESSION validation and role checks routing faculty and students to dedicated academic dashboards with unauthorized route protection.",
      },
      {
        concept: "Normalized Relational Database Design",
        where: "MySQL Academic Tables (Students, Attendance, Leaves, Exams)",
        detail:
          "Structured primary and foreign key relationships across student profiles, attendance logs, leave applications, and exam marks for consistent multi-table retrieval.",
      },
      {
        concept: "Server-Side CRUD & State Workflows",
        where: "Attendance Marking, Leave Approvals & Exam Records",
        detail:
          "Engineered PHP form handlers and MySQLi queries enabling faculty to record daily attendance, approve student leave requests, and publish examination scores.",
      },
      {
        concept: "Responsive Views & Client Validation",
        where: "HTML5, CSS3 & Vanilla JavaScript DOM Forms",
        detail:
          "Constructed responsive portal layouts with client-side JavaScript validation to sanitize inputs before submitting server requests.",
      },
    ],
    features: [
      "Separate role-based logins for Teachers and Students",
      "Attendance and leave management system",
      "Easy exam marks entry and student directory",
      "Clean, structured MySQL database",
    ],
    href: "https://meshdroid.com/Mtcollege/home.php",
    image: projMdCollege,
    architectureImage: archMdCollege,
  },
  {
    n: "03",
    title: "Personal Portfolio",
    sub: "3D Interactive Frontend Website",
    year: "2026",
    role: "UI/UX & Frontend Engineering",
    stack: ["React", "GSAP", "Tailwind CSS", "TypeScript", "Vite"],
    blurb:
      "Crafted a responsive portfolio website featuring a monochrome UI, typing intro curtain, 3D portrait stage, and GSAP ScrollTrigger animations.",
    deepBlurb:
      "Designed and engineered to present featured projects, technical skills, and internship experience in a minimal responsive layout with interactive 3D pointer-tilt effects, GSAP scroll choreography, and a Web3Forms contact workflow.",
    architectureSummary:
      "TanStack Start SSR application styled with Tailwind CSS, driven by GPU-accelerated GSAP 3D timelines, Web Audio synthesis, and serverless Web3Forms contact integration.",
    concepts: [
      {
        concept: "SSR Shell & Type-Safe Routing",
        where: "TanStack Start, Vite & Nitro Production Pipeline",
        detail:
          "Configured server-side rendering, document metadata, and hashed static assets for rapid initial render and clean SEO previews.",
      },
      {
        concept: "GSAP ScrollTrigger & 3D Transform Choreography",
        where: "Hero 3D Portrait Stage, Pinned Project Deck & Timeline Rails",
        detail:
          "Applied gsap.quickTo pointer tracking, ScrollTrigger pinning, and hardware-accelerated CSS preserve-3d transforms with prefers-reduced-motion fallbacks.",
      },
      {
        concept: "Synchronized Web Audio API Playback",
        where: "Intro Typing Curtain Reveal",
        detail:
          "Decoded trimmed keystroke audio sprites into AudioContext buffers to trigger crisp per-character sound cues aligned with the GSAP typing sequence.",
      },
      {
        concept: "Accessible Modals & Serverless Form Delivery",
        where: "Radix Dialog/Sheet Modals & Contact Section",
        detail:
          "Integrated Radix UI dialog primitives alongside async Web3Forms fetch requests, clipboard utilities, and Sonner status notifications.",
      },
    ],
    features: [
      "Typing intro screen with smooth split-curtain reveal",
      "3D mouse-reactive portrait and pinned scroll project deck",
      "Responsive monochrome layout optimized for mobile and desktop viewports",
      "Working contact form powered by Web3Forms",
    ],
    href: "https://harshill-portfolio.vercel.app/",
    image: projPortfolio,
    architectureImage: archPortfolio,
  },
];

export const STATS = [
  { label: "B.Tech CGPA", value: 8.38, decimals: 2, suffix: "", sub: "Computer Science" },
  { label: "Featured Projects", value: 3, decimals: 0, suffix: "+", sub: "Live Web Apps" },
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
      "Completed B.Tech in Computer Science & Engineering focusing on frontend architecture, REST APIs, relational databases, and software engineering.",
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
    body: "Engineered responsive web interfaces using React.js, JavaScript, HTML5, and CSS3 focused on reusable UI components and consistent layouts. Integrated RESTful APIs for dynamic data rendering, form workflows, real-time notifications, file upload interfaces, and CRM modules including interactive dashboards, leads, tasks, and attendance.",
    stack: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "RESTful APIs", "Socket.io"],
    certificate: scriptIndiaPdf,
    certTitle: "Script India Internship Certificate",
  },
  {
    period: "Jan — Apr 2024",
    company: "MeshDroid Technologies",
    domain: "meshdroid.com",
    location: "Navsari, Gujarat",
    role: "Web Developer Intern",
    body: "Engineered core modules and administrative workflows for a College Management System using HTML, CSS, JavaScript, and PHP. Implemented responsive user-friendly pages, form validation, UI enhancements, debugging, and functional testing.",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    certificate: meshdroidPdf,
    certTitle: "MeshDroid Technologies Completion Certificate",
  },
];
