import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from "motion/react";
import { useEffect, useRef, useState, useId } from "react";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Phone,
  Globe,
  Instagram,
  Download,
  MapPin,
  Sparkles,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  User,
  MessageSquare,
  Search,
  Command as CmdIcon,
  ExternalLink,
  FileText,
  Code2,
  Terminal,
  Copy,
  Check,
  Menu,
  X,
  Layers,
  Cpu,
  Award,
  GraduationCap,
  Briefcase,
  ChevronRight,
  Eye,
} from "lucide-react";

import projMdCollege from "@/assets/proj-mdcollege.png";
import projPortfolio from "@/assets/proj-portfolio.png";
import projScriptIndia from "@/assets/proj-scriptindia.png";
import resumePdf from "../../assets/Harshil_Resume_Vapi.pdf";
import meshdroidPdf from "../../assets/Meshdroid Technologies Completion.pdf";
import scriptIndiaPdf from "../../assets/Script_India_Completion.pdf";

import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
} from "@/components/ui/command";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Harshil Patel — Web Developer & Front-end Engineer" },
      {
        name: "description",
        content:
          "Selected works, experience and contact for Harshil Patel — a web developer crafting fast, considered web experiences with React, JavaScript and modern tooling.",
      },
      { property: "og:title", content: "Harshil Patel — Web Developer" },
      {
        property: "og:description",
        content: "Selected works, experience and writing from a web developer based in Vapi, Gujarat.",
      },
    ],
  }),
  component: Portfolio,
});

/* -------------------------------------------------------------------------- */
/*  Data Architecture                                                          */
/* -------------------------------------------------------------------------- */

const NAV = [
  { label: "Work", href: "#work", id: "nav-work" },
  { label: "Stack", href: "#stack", id: "nav-stack" },
  { label: "About", href: "#about", id: "nav-about" },
  { label: "Experience", href: "#experience", id: "nav-experience" },
  { label: "Education", href: "#education", id: "nav-education" },
  { label: "Contact", href: "#contact", id: "nav-contact" },
];

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

interface TechSkill {
  name: string;
  icon: string;
  cat: "Frontend" | "Backend" | "Tools";
  level: string;
  invert?: boolean;
  desc: string;
}

const STACK: TechSkill[] = [
  { name: "React", icon: `${DEVICON}/react/react-original.svg`, cat: "Frontend", level: "Advanced", desc: "Component architecture, hooks, state & performance" },
  { name: "JavaScript", icon: `${DEVICON}/javascript/javascript-original.svg`, cat: "Frontend", level: "Advanced", desc: "ES6+, async flow, DOM mutation & core logic" },
  { name: "HTML5", icon: `${DEVICON}/html5/html5-original.svg`, cat: "Frontend", level: "Advanced", desc: "Semantic markup, accessibility & SEO best practices" },
  { name: "CSS3", icon: `${DEVICON}/css3/css3-original.svg`, cat: "Frontend", level: "Advanced", desc: "Custom animations, grid systems & responsive layouts" },
  { name: "Tailwind CSS", icon: `${DEVICON}/tailwindcss/tailwindcss-original.svg`, cat: "Frontend", level: "Advanced", desc: "Utility-first design systems & dark mode" },
  { name: "Node.js", icon: `${DEVICON}/nodejs/nodejs-original.svg`, cat: "Backend", level: "Intermediate", desc: "Server runtime, REST endpoints & file I/O" },
  { name: "Express.js", icon: `${DEVICON}/express/express-original.svg`, cat: "Backend", level: "Intermediate", desc: "Route handlers, middleware & API architecture" },
  { name: "MySQL", icon: `${DEVICON}/mysql/mysql-original.svg`, cat: "Backend", level: "Intermediate", desc: "Relational schema design & optimized queries" },
  { name: "PHP", icon: `${DEVICON}/php/php-original.svg`, cat: "Backend", level: "Intermediate", desc: "Server-side scripts & legacy CMS integration" },
  { name: "Python", icon: `${DEVICON}/python/python-original.svg`, cat: "Backend", level: "Foundational", desc: "Scripting, data parsing & automation" },
  { name: "Git", icon: `${DEVICON}/git/git-original.svg`, cat: "Tools", level: "Advanced", desc: "Branching workflows, commits & version control" },
  { name: "GitHub", icon: `${DEVICON}/github/github-original.svg`, cat: "Tools", level: "Advanced", invert: true, desc: "CI/CD pipelines, PR reviews & project repos" },
];

interface Project {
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

const PROJECTS: Project[] = [
  {
    n: "01",
    title: "Script India CRM",
    sub: "Enterprise Lead & Task Management System",
    year: "2024",
    role: "Full-stack Developer",
    stack: ["React", "JavaScript", "Tailwind CSS", "REST APIs", "Vercel"],
    blurb:
      "A production CRM dashboard featuring real-time lead tracking, client interaction logs, automated follow-up schedules, and analytics.",
    deepBlurb:
      "Engineered during my internship at Script India to streamline client operations. Built modular React UI components connected with high-speed REST endpoints, giving internal teams real-time visibility into sales metrics and lead pipelines.",
    features: [
      "Dynamic Lead Pipeline with status filters",
      "Interactive analytics charts & automated metrics",
      "Task delegation & agent activity logs",
      "Responsive dark-mode UI with instant search",
    ],
    href: "https://scriptindia-crm.vercel.app/",
    image: projScriptIndia,
  },
  {
    n: "02",
    title: "MD College Portal",
    sub: "Academic & Student Management Platform",
    year: "2024",
    role: "Full-stack Developer",
    stack: ["PHP", "MySQL", "JavaScript", "HTML5/CSS3", "XAMPP"],
    blurb:
      "End-to-end academic portal managing student records, course enrollments, faculty marks entry, and authentication access controls.",
    deepBlurb:
      "Developed at Meshdroid Technologies to digitize institution administrative workflows. Designed relational database schemas in MySQL and built secure PHP backend logic with role-based access control.",
    features: [
      "Role-based authentication for Admins, Faculty, & Students",
      "Automated grade processing & report card generator",
      "Attendance log system & student directory",
      "Normalized MySQL database architecture",
    ],
    href: "https://meshdroid.com/Mtcollege/home.php",
    image: projMdCollege,
  },
  {
    n: "03",
    title: "Personal Portfolio V1",
    sub: "Interactive Front-end Developer Showcase",
    year: "2024",
    role: "Design + Lead Engineer",
    stack: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
    blurb:
      "Personal site exploring kinetic typography, glassmorphic card layouts, and subtle ambient motion.",
    deepBlurb:
      "A custom digital surface built to demonstrate front-end polish, layout craftsmanship, and interactive web mechanics. Serves as the blueprint for current production works.",
    features: [
      "Fluid typography scale & OKLCH color tokens",
      "Framer motion scroll triggers & cursor spotlight",
      "Web3Forms API integration for direct messaging",
      "Fully accessible semantic HTML structure",
    ],
    href: "https://harshill-portfolio.vercel.app/",
    image: projPortfolio,
  },
];

const STATS = [
  { label: "B.Tech CGPA", value: "8.19", sub: "Computer Science & Eng." },
  { label: "Projects Shipped", value: "3+", sub: "Production & Web Apps" },
  { label: "Core Stack Skills", value: "12+", sub: "Frontend & Backend" },
  { label: "Internship Roles", value: "02", sub: "Web Engineering" },
];

const EDUCATION = [
  {
    period: "2022 — 2026",
    school: "Asha M. Tarsadia Institute of Computer Science & Technology",
    degree: "B.Tech, Computer Science & Engineering",
    grade: "8.19 CGPA",
    details: "Specializing in web engineering, data structures, relational database systems, and software engineering principles.",
  },
  {
    period: "2020 — 2022",
    school: "Laxmi International School",
    degree: "Higher Secondary, Science (PCM + Computer Science)",
    grade: "63%",
    details: "Focus on Physics, Chemistry, Higher Mathematics, and C++ fundamentals.",
  },
  {
    period: "2019 — 2020",
    school: "Laxmi International School",
    degree: "Secondary School Certificate",
    grade: "80%",
    details: "Foundational academics with honors in Computer Fundamentals and Mathematics.",
  },
];

const EXPERIENCE = [
  {
    period: "2024 — Present",
    company: "Script India",
    domain: "scriptindia.in",
    location: "Vapi, India",
    role: "Web Developer Intern",
    body:
      "Building production React interfaces — design systems, motion interactions, and integrations with internal APIs. Collaborated closely with design team to ship polished CRM features used in daily enterprise operations.",
    stack: ["React", "JavaScript", "Tailwind CSS", "REST APIs", "Git"],
    certificate: scriptIndiaPdf,
    certTitle: "Script India Internship Certificate",
  },
  {
    period: "Jan — Apr 2024",
    company: "Meshdroid Technologies",
    domain: "meshdroid.com",
    location: "Navsari, India",
    role: "Web Developer Intern",
    body:
      "Architected a comprehensive College Management System covering secure multi-role authentication, faculty marks entry, and student record databases using PHP, MySQL and vanilla JavaScript.",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    certificate: meshdroidPdf,
    certTitle: "Meshdroid Technologies Completion Certificate",
  },
];

/* -------------------------------------------------------------------------- */
/*  Main Component                                                             */
/* -------------------------------------------------------------------------- */

function Portfolio() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCert, setSelectedCert] = useState<{ title: string; url: string } | null>(null);

  // Command Palette keyboard shortcut (Cmd+K or Ctrl+K)
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setCommandOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/30 selection:text-primary-foreground">
      <Toaster position="bottom-right" theme="dark" />
      <HuashuCanvasBg />
      <CursorSpotlight />

      <Nav onOpenCommand={() => setCommandOpen(true)} />

      <Hero onOpenCommand={() => setCommandOpen(true)} />
      <StatsCounter />
      <Marquee />

      <About />
      <TechStackShowcase />
      <WorksShowcase onSelectProject={(p) => setSelectedProject(p)} />
      <ExperienceSection onSelectCert={(title, url) => setSelectedCert({ title, url })} />
      <EducationSection />
      <ContactSection />
      <Footer />

      {/* Command Palette Modal */}
      <CommandPaletteModal
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onSelectProject={(p) => {
          setCommandOpen(false);
          setSelectedProject(p);
        }}
      />

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Certificate Inspection Modal */}
      <CertificateModal
        cert={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </main>
  );
}

/* -------------------------------------------------------------------------- */
/*  Huashu Mathematical Geometric Mesh Background Canvas                       */
/* -------------------------------------------------------------------------- */

function HuashuCanvasBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    // Particle nodes for geometric constellation
    const nodes = Array.from({ length: 45 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 1.8 + 1,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw faint connections
      for (let i = 0; i < nodes.length; i++) {
        const nodeA = nodes[i];
        nodeA.x += nodeA.vx;
        nodeA.y += nodeA.vy;

        if (nodeA.x < 0 || nodeA.x > width) nodeA.vx *= -1;
        if (nodeA.y < 0 || nodeA.y > height) nodeA.vy *= -1;

        ctx.beginPath();
        ctx.arc(nodeA.x, nodeA.y, nodeA.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(168, 85, 247, 0.4)";
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const nodeB = nodes[j];
          const dx = nodeA.x - nodeB.x;
          const dy = nodeA.y - nodeB.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(nodeA.x, nodeA.y);
            ctx.lineTo(nodeB.x, nodeB.y);
            ctx.strokeStyle = `rgba(168, 85, 247, ${0.12 * (1 - dist / 140)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 opacity-40"
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  Cursor Spotlight                                                           */
/* -------------------------------------------------------------------------- */

function CursorSpotlight() {
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const x = useSpring(mx, { stiffness: 90, damping: 22 });
  const y = useSpring(my, { stiffness: 90, damping: 22 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-10 hidden md:block"
      style={{
        background: useTransform(
          [x, y] as never,
          ([lx, ly]: number[]) =>
            `radial-gradient(650px circle at ${lx}px ${ly}px, rgba(147, 51, 234, 0.12), transparent 70%)`
        ),
      }}
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  Header Navigation                                                          */
/* -------------------------------------------------------------------------- */

function Nav({ onOpenCommand }: { onOpenCommand: () => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-background/80 backdrop-blur-2xl py-3.5 shadow-2xl shadow-purple-950/20"
          : "border-b border-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 md:px-10">
        <a href="#top" className="group flex items-center gap-3" data-testid="nav-brand">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 font-display font-bold text-primary transition duration-300 group-hover:scale-105 group-hover:border-primary/50 group-hover:bg-primary/10">
            H
            <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-foreground group-hover:text-primary transition">
              Harshil Patel
            </span>
            <span className="text-xs text-muted-foreground font-mono">Web Developer</span>
          </div>
        </a>

        {/* Desktop Navigation Pills */}
        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-surface/60 px-2 py-1.5 backdrop-blur-xl shadow-lg md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              id={item.id}
              data-testid={item.id}
              className="rounded-full px-4 py-1.5 text-xs font-medium text-muted-foreground transition duration-300 hover:bg-white/10 hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Quick Action & Cmd+K Trigger */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenCommand}
            data-testid="command-trigger"
            className="group hidden items-center gap-2 rounded-full border border-white/10 bg-surface/60 px-3.5 py-1.5 text-xs text-muted-foreground transition hover:border-primary/40 hover:bg-white/10 hover:text-foreground sm:flex"
            title="Open Command Palette (Cmd+K)"
          >
            <Search className="h-3.5 w-3.5 text-primary" />
            <span>Search</span>
            <kbd className="inline-flex h-5 items-center rounded border border-white/20 bg-white/10 px-1.5 font-mono text-[10px] text-muted-foreground">
              ⌘K
            </kbd>
          </button>

          <a
            href="#contact"
            data-testid="nav-cta-talk"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2 text-xs font-semibold text-white shadow-lg shadow-violet-600/30 transition duration-300 hover:scale-[1.03] hover:shadow-violet-600/50"
          >
            Let's Talk
            <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:rotate-45" />
          </a>

          {/* Mobile Sheet Navigation */}
          <Sheet>
            <SheetTrigger asChild>
              <button
                aria-label="Open Mobile Menu"
                className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/5 text-foreground md:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="border-white/10 bg-background/95 backdrop-blur-2xl text-foreground">
              <SheetHeader>
                <SheetTitle className="text-left font-display text-lg font-bold text-foreground">
                  Navigation
                </SheetTitle>
              </SheetHeader>
              <div className="mt-8 flex flex-col gap-3">
                {NAV.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-4 py-3 text-sm font-medium transition hover:bg-primary/20 hover:text-primary"
                  >
                    {item.label}
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </a>
                ))}
                <button
                  onClick={onOpenCommand}
                  className="mt-4 flex items-center justify-between rounded-xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm font-medium text-primary"
                >
                  <span className="flex items-center gap-2">
                    <Search className="h-4 w-4" /> Open Command Palette
                  </span>
                  <kbd className="rounded border border-primary/40 bg-primary/20 px-1.5 font-mono text-xs">⌘K</kbd>
                </button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

/* -------------------------------------------------------------------------- */
/*  Hero Section                                                               */
/* -------------------------------------------------------------------------- */

function Hero({ onOpenCommand }: { onOpenCommand: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden px-6 pb-16 pt-36 md:px-10 md:pt-44"
    >
      {/* Dynamic Ambient Background Glows */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
        className="absolute -top-40 left-1/2 -z-10 h-[650px] w-[1200px] -translate-x-1/2 rounded-full blur-[120px] pointer-events-none"
        style={{
          background:
            "radial-gradient(closest-side, rgba(147, 51, 234, 0.35), transparent), radial-gradient(closest-side at 30% 50%, rgba(56, 189, 248, 0.25), transparent), radial-gradient(closest-side at 70% 50%, rgba(236, 72, 153, 0.2), transparent)",
        }}
      />

      <motion.div style={{ y, opacity }} className="mx-auto w-full max-w-[1400px]">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-3 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-emerald-400 shadow-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Available for New Engineering Roles &amp; Freelance
        </motion.div>

        {/* Hero Title */}
        <h1 className="mt-8 font-display text-[clamp(3.5rem,11vw,9.5rem)] font-extrabold leading-[0.88] tracking-tight">
          <RevealText text="Harshil" />
          <br />
          <RevealText text="Patel." accent />
        </h1>

        {/* Hero Description & CTAs */}
        <div className="mt-10 grid gap-10 md:grid-cols-12 items-end">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="md:col-span-6 text-lg leading-relaxed text-muted-foreground md:text-xl font-sans font-light"
          >
            Web Developer &amp; Front-end Engineer crafting fast, resilient web applications with{" "}
            <span className="font-medium text-foreground underline decoration-primary/50 underline-offset-4">
              React
            </span>
            , JavaScript, and a passion for responsive design &amp; micro-interactions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="md:col-span-6 flex flex-col items-start md:items-end gap-5"
          >
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                data-testid="hero-cta-contact"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground shadow-xl shadow-purple-600/30 transition duration-300 hover:scale-[1.03] hover:shadow-purple-600/50"
              >
                Start a Conversation
                <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
              </a>
              <a
                href={resumePdf}
                download="Harshil_Patel_Resume.pdf"
                data-testid="btn-download-resume"
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-6 py-4 text-sm font-medium transition duration-300 hover:border-primary hover:bg-white/10 hover:text-primary"
              >
                <Download className="h-4 w-4 transition duration-300 group-hover:-translate-y-0.5" />
                Resume PDF
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2">
              <SocialIcon href="https://github.com/HarshilDev10" label="GitHub" id="social-github">
                <Github className="h-4 w-4" />
              </SocialIcon>
              <SocialIcon
                href="https://www.linkedin.com/in/harshil-patell/"
                label="LinkedIn"
                id="social-linkedin"
              >
                <Linkedin className="h-4 w-4" />
              </SocialIcon>
              <SocialIcon href="https://instagram.com/" label="Instagram" id="social-instagram">
                <Instagram className="h-4 w-4" />
              </SocialIcon>
              <SocialIcon href="mailto:harshildeveloper10@gmail.com" label="Email" id="social-email">
                <Mail className="h-4 w-4" />
              </SocialIcon>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function RevealText({ text, accent = false }: { text: string; accent?: boolean }) {
  return (
    <span className="inline-block overflow-hidden align-bottom">
      <motion.span
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className={`inline-block ${accent ? "gradient-text" : "text-foreground"}`}
      >
        {text}
      </motion.span>
    </span>
  );
}

function SocialIcon({
  href,
  label,
  id,
  children,
}: {
  href: string;
  label: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      data-testid={id}
      target="_blank"
      rel="noopener noreferrer"
      className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-muted-foreground transition duration-300 hover:border-primary/50 hover:bg-primary/20 hover:text-foreground hover:scale-110"
    >
      {children}
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/*  Key Stats Counter Bar                                                      */
/* -------------------------------------------------------------------------- */

function StatsCounter() {
  return (
    <section className="relative z-20 mx-auto max-w-[1400px] px-6 md:px-10 -mt-6 mb-16">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass-card-interactive flex flex-col justify-between rounded-2xl p-6"
          >
            <span className="font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {stat.value}
            </span>
            <div className="mt-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                {stat.label}
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{stat.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Running Skills Marquee                                                     */
/* -------------------------------------------------------------------------- */

function Marquee() {
  const items = [
    "React",
    "JavaScript",
    "Tailwind CSS",
    "Node.js",
    "Express",
    "MySQL",
    "PHP",
    "HTML5 / CSS3",
    "Git & GitHub",
    "REST APIs",
  ];
  const doubled = [...items, ...items, ...items];

  return (
    <section
      aria-label="Skills marquee"
      className="relative overflow-hidden border-y border-white/10 bg-surface/30 py-5"
    >
      <div className="marquee flex w-max gap-12 whitespace-nowrap">
        {doubled.map((s, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-display text-2xl font-semibold text-muted-foreground/70 md:text-3xl"
          >
            {s}
            <Sparkles className="h-4 w-4 text-cyan-400" />
          </span>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  About Section                                                              */
/* -------------------------------------------------------------------------- */

function About() {
  return (
    <Section id="about" eyebrow="01 / About Me">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <h2 className="font-display text-3xl font-semibold leading-snug tracking-tight md:text-5xl">
            Engineering digital experiences with{" "}
            <span className="gradient-text font-bold">clean structure</span>, speed, and visual clarity.
          </h2>
        </div>
        <div className="md:col-span-5 space-y-6 text-muted-foreground leading-relaxed text-base">
          <p>
            I'm a Web Developer based in Vapi, Gujarat, finishing my B.Tech in Computer Science &amp; Engineering.
            My engineering work focuses on crafting modular React applications, API integrations, responsive design tokens, and smooth client workflows.
          </p>
          <p>
            During my internships at <strong className="text-foreground">Script India</strong> and <strong className="text-foreground">Meshdroid Technologies</strong>, I built enterprise CRM platforms and academic management portals handling real data for active users.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
            <div>
              <span className="text-xs uppercase tracking-wider text-muted-foreground font-mono">Location</span>
              <p className="text-sm font-medium text-foreground mt-0.5">Vapi, Gujarat, India</p>
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-muted-foreground font-mono">Status</span>
              <p className="text-sm font-medium text-foreground mt-0.5">Final Year B.Tech CSE</p>
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-muted-foreground font-mono">Focus Area</span>
              <p className="text-sm font-medium text-foreground mt-0.5">Front-end &amp; Web Apps</p>
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-muted-foreground font-mono">Availability</span>
              <p className="text-sm font-medium text-emerald-400 mt-0.5">Open to Hire / Projects</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Tech Stack Showcase                                                       */
/* -------------------------------------------------------------------------- */

function TechStackShowcase() {
  const [activeTab, setActiveTab] = useState<"All" | "Frontend" | "Backend" | "Tools">("All");

  const filtered = activeTab === "All" ? STACK : STACK.filter((s) => s.cat === activeTab);

  return (
    <Section id="stack" eyebrow="02 / Tech Stack">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="mt-2 text-sm text-muted-foreground max-w-lg">
            Languages, libraries and tools I utilize to construct resilient, production-ready web products.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-surface/50 p-1.5 backdrop-blur-xl">
          {(["All", "Frontend", "Backend", "Tools"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              data-testid={`stack-tab-${tab.toLowerCase()}`}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition duration-300 ${
                activeTab === tab
                  ? "bg-primary text-primary-foreground shadow-md shadow-purple-600/30"
                  : "text-muted-foreground hover:text-foreground hover:bg-white/5"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((s, i) => (
            <motion.div
              key={s.name}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35, delay: i * 0.03 }}
              className="glass-card-interactive group flex flex-col items-center justify-between rounded-2xl p-5 text-center"
            >
              <div className="flex flex-col items-center gap-3">
                <div className="grid h-14 w-14 place-items-center rounded-xl border border-white/10 bg-white/5 transition duration-300 group-hover:scale-110 group-hover:bg-primary/10">
                  <img
                    src={s.icon}
                    alt={s.name}
                    loading="lazy"
                    width={40}
                    height={40}
                    className={`h-9 w-9 object-contain ${s.invert ? "invert" : ""}`}
                  />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition">
                    {s.name}
                  </h3>
                  <span className="text-[10px] font-mono text-muted-foreground uppercase">{s.cat}</span>
                </div>
              </div>
              <div className="mt-4 w-full border-t border-white/5 pt-2">
                <span className="text-[10px] text-emerald-400 font-mono font-medium">{s.level}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Selected Works Showcase                                                   */
/* -------------------------------------------------------------------------- */

function WorksShowcase({ onSelectProject }: { onSelectProject: (p: Project) => void }) {
  return (
    <Section id="work" eyebrow="03 / Selected Works">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="mt-2 text-sm text-muted-foreground max-w-md">
            Production web applications and personal projects shipped with modern engineering patterns.
          </p>
        </div>
        <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
          {PROJECTS.length} Key Highlights
        </span>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {PROJECTS.map((project, i) => (
          <motion.div
            key={project.n}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            data-testid={`project-card-${i}`}
            className="glass-card-interactive group flex flex-col overflow-hidden rounded-3xl"
          >
            {/* Image Container */}
            <div className="relative aspect-[16/10] overflow-hidden bg-black/40">
              <img
                src={project.image}
                alt={`${project.title} Preview`}
                loading="lazy"
                width={800}
                height={500}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
              <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-background/70 px-3 py-1 font-mono text-[10px] text-foreground backdrop-blur">
                {project.year}
              </span>
            </div>

            {/* Details Content */}
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between text-xs text-muted-foreground font-mono">
                  <span>{project.n}</span>
                  <span className="text-primary">{project.role}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground transition group-hover:text-primary">
                  {project.title}
                </h3>
                <p className="mt-2 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {project.blurb}
                </p>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] text-muted-foreground font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                  <button
                    onClick={() => onSelectProject(project)}
                    data-testid={`project-inspect-${i}`}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 py-2.5 text-xs font-semibold text-foreground transition hover:border-primary hover:bg-primary/20 hover:text-primary"
                  >
                    <Eye className="h-3.5 w-3.5" /> Details
                  </button>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`project-demo-${i}`}
                    className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground transition hover:scale-105 hover:shadow-lg shadow-purple-600/40"
                    title="Live Demo"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Experience Section                                                         */
/* -------------------------------------------------------------------------- */

function ExperienceSection({ onSelectCert }: { onSelectCert: (title: string, url: string) => void }) {
  return (
    <Section id="experience" eyebrow="04 / Work Experience">
      <div className="grid gap-12 lg:grid-cols-12 items-start">
        <div className="lg:col-span-4">
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
            Where I've <span className="gradient-text">Worked</span>
          </h2>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
            Professional internships focused on web software development, component design systems, and database engineering.
          </p>
        </div>

        <div className="lg:col-span-8 space-y-6">
          {EXPERIENCE.map((item, i) => (
            <motion.div
              key={item.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card-interactive relative overflow-hidden rounded-3xl p-6 md:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5">
                    <Briefcase className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-foreground">
                      {item.company}
                    </h3>
                    <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                      <MapPin className="h-3 w-3 text-primary" /> {item.location} ·{" "}
                      <span className="text-foreground font-medium">{item.role}</span>
                    </p>
                  </div>
                </div>

                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-muted-foreground">
                  {item.period}
                </span>
              </div>

              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{item.body}</p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 px-2.5 py-0.5 text-[10px] text-muted-foreground font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {item.certificate && (
                  <button
                    onClick={() => onSelectCert(item.certTitle, item.certificate)}
                    data-testid={`cert-button-${i}`}
                    className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-xs font-medium text-primary transition hover:bg-primary hover:text-primary-foreground"
                  >
                    <Award className="h-3.5 w-3.5" /> View Certificate
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Education Section                                                          */
/* -------------------------------------------------------------------------- */

function EducationSection() {
  return (
    <Section id="education" eyebrow="05 / Academic Background">
      <div className="grid gap-12 lg:grid-cols-12 items-start">
        <div className="lg:col-span-4">
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
            Academic <span className="gradient-text">Journey</span>
          </h2>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
            Degree coursework and foundational science education.
          </p>
        </div>

        <div className="lg:col-span-8 space-y-4">
          {EDUCATION.map((edu, i) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card-interactive rounded-2xl p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-xs text-primary font-semibold uppercase tracking-wider">
                    {edu.period}
                  </span>
                  <h3 className="font-display text-xl font-bold text-foreground mt-1">
                    {edu.degree}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{edu.school}</p>
                </div>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-bold text-emerald-400">
                  {edu.grade}
                </span>
              </div>
              <p className="mt-3 text-xs text-muted-foreground leading-relaxed">{edu.details}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Contact Section & Form                                                    */
/* -------------------------------------------------------------------------- */

function ContactSection() {
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const nameId = useId();
  const emailId = useId();
  const subjectId = useId();
  const messageId = useId();

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("harshildeveloper10@gmail.com");
    setCopiedEmail(true);
    toast.success("Email copied to clipboard!");
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const formData = new FormData(e.currentTarget);
    formData.append("access_key", "f26864c1-d82b-476b-9b8f-c8d79bc3f57f");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Message sent successfully! Harshil will reply shortly.");
        (e.target as HTMLFormElement).reset();
      } else {
        toast.error(data.message || "Failed to send message.");
      }
    } catch {
      toast.error("Network error. Please email directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="grain relative overflow-hidden border-t border-white/10 py-24 md:py-36 px-6 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">06 / Get In Touch</p>
        <h2 className="mt-4 font-display text-[clamp(2.5rem,8vw,6.5rem)] font-extrabold leading-[0.9] tracking-tight">
          Let's build something <span className="gradient-text">remarkable</span>.
        </h2>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 items-start">
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-8">
            <p className="text-base text-muted-foreground leading-relaxed">
              Whether you have a job opportunity, freelance web project, or just want to connect — feel free to send a message.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={handleCopyEmail}
                  data-testid="btn-copy-email"
                  className="group flex flex-1 items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5 text-left transition duration-300 hover:border-primary/40 hover:bg-white/10"
                >
                  <div>
                    <span className="block font-mono text-[10px] uppercase text-muted-foreground">Direct Email</span>
                    <span className="text-sm font-medium text-foreground">harshildeveloper10@gmail.com</span>
                  </div>
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4 text-muted-foreground transition group-hover:text-primary" />
                  )}
                </button>
              </div>

              <a
                href="tel:+919913098634"
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5 transition hover:border-primary/40 hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-foreground">+91 99130 98634</span>
              </a>

              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5">
                <MapPin className="h-4 w-4 text-cyan-400" />
                <span className="text-sm font-medium text-foreground">Vapi, Gujarat — India</span>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="glass-card rounded-3xl p-8 md:p-10 space-y-6"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor={nameId} className="block text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    Your Name <span className="text-primary">*</span>
                  </label>
                  <input
                    id={nameId}
                    type="text"
                    name="name"
                    required
                    data-testid="contact-form-name"
                    placeholder="Jane Doe"
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor={emailId} className="block text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    Your Email <span className="text-primary">*</span>
                  </label>
                  <input
                    id={emailId}
                    type="email"
                    name="email"
                    required
                    data-testid="contact-form-email"
                    placeholder="jane@company.com"
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor={subjectId} className="block text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Subject / Inquiry Type
                </label>
                <input
                  id={subjectId}
                  type="text"
                  name="subject"
                  data-testid="contact-form-subject"
                  placeholder="Job Opportunity / Web App Project"
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor={messageId} className="block text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Message Details <span className="text-primary">*</span>
                </label>
                <textarea
                  id={messageId}
                  name="message"
                  rows={4}
                  required
                  data-testid="contact-form-message"
                  placeholder="Describe your project, team role, or inquiry..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                data-testid="contact-form-submit"
                className="group w-full inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 py-4 text-sm font-semibold text-white shadow-lg shadow-purple-600/30 transition duration-300 hover:scale-[1.01] hover:shadow-purple-600/50 disabled:opacity-60 cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="h-4 w-4 transition group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Footer                                                                     */
/* -------------------------------------------------------------------------- */

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background/80 py-10 px-6 md:px-10">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} Harshil Patel. All rights reserved.</p>
        <p className="font-mono uppercase tracking-widest text-primary">
          Designed with Precision &amp; Modern Craft
        </p>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section Wrapper Primitive                                                  */
/* -------------------------------------------------------------------------- */

function Section({
  id,
  eyebrow,
  children,
}: {
  id: string;
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative z-20 px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <p className="mb-10 font-mono text-xs uppercase tracking-widest text-primary font-semibold">
          {eyebrow}
        </p>
        {children}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Command Palette Dialog Component (Cmd+K)                                   */
/* -------------------------------------------------------------------------- */

function CommandPaletteModal({
  open,
  onOpenChange,
  onSelectProject,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectProject: (p: Project) => void;
}) {
  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Type a command or search section..." />
      <CommandList className="bg-popover text-popover-foreground">
        <CommandEmpty>No matching actions found.</CommandEmpty>
        <CommandGroup heading="Navigation">
          {NAV.map((item) => (
            <CommandItem
              key={item.href}
              onSelect={() => {
                onOpenChange(false);
                window.location.hash = item.href;
              }}
            >
              <ChevronRight className="mr-2 h-4 w-4 text-primary" />
              <span>Go to {item.label}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Featured Projects">
          {PROJECTS.map((p) => (
            <CommandItem
              key={p.n}
              onSelect={() => onSelectProject(p)}
            >
              <Code2 className="mr-2 h-4 w-4 text-cyan-400" />
              <span>{p.title}</span>
              <span className="ml-auto text-xs text-muted-foreground font-mono">{p.year}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Quick Actions">
          <CommandItem
            onSelect={() => {
              onOpenChange(false);
              const link = document.createElement("a");
              link.href = resumePdf;
              link.download = "Harshil_Patel_Resume.pdf";
              link.click();
            }}
          >
            <Download className="mr-2 h-4 w-4 text-emerald-400" />
            <span>Download Resume PDF</span>
          </CommandItem>
          <CommandItem
            onSelect={() => {
              onOpenChange(false);
              navigator.clipboard.writeText("harshildeveloper10@gmail.com");
              toast.success("Email copied!");
            }}
          >
            <Copy className="mr-2 h-4 w-4 text-purple-400" />
            <span>Copy Email (harshildeveloper10@gmail.com)</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

/* -------------------------------------------------------------------------- */
/*  Project Detail Modal                                                       */
/* -------------------------------------------------------------------------- */

function ProjectDetailModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  if (!project) return null;

  return (
    <Dialog open={!!project} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto border-white/10 bg-background/95 backdrop-blur-2xl text-foreground">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-xs text-primary font-bold">
              {project.n} · {project.role}
            </span>
            <span className="font-mono text-xs text-muted-foreground">{project.year}</span>
          </div>
          <DialogTitle className="font-display text-3xl font-bold tracking-tight mt-2 text-foreground">
            {project.title}
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            {project.sub}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 space-y-6">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-black/40">
            <img
              src={project.image}
              alt={project.title}
              width={1000}
              height={600}
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <h4 className="font-display text-lg font-bold text-foreground">Overview</h4>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{project.deepBlurb}</p>
          </div>

          <div>
            <h4 className="font-display text-lg font-bold text-foreground">Key Architecture &amp; Features</h4>
            <ul className="mt-3 space-y-2">
              {project.features.map((feat, idx) => (
                <li key={idx} className="flex items-center gap-2.5 text-xs text-muted-foreground">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-muted-foreground font-mono">
              Technologies Utilized
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((st) => (
                <span
                  key={st}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-foreground"
                >
                  {st}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4 pt-4 border-t border-white/10">
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
              Launch Live Application <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* -------------------------------------------------------------------------- */
/*  Certificate Inspection Modal                                               */
/* -------------------------------------------------------------------------- */

function CertificateModal({
  cert,
  onClose,
}: {
  cert: { title: string; url: string } | null;
  onClose: () => void;
}) {
  if (!cert) return null;

  return (
    <Dialog open={!!cert} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto border-white/10 bg-background/95 backdrop-blur-2xl text-foreground">
        <DialogHeader>
          <DialogTitle className="font-display text-xl font-bold text-foreground">
            {cert.title}
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            Official completion record
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 flex flex-col items-center gap-4">
          <div className="w-full h-[65vh] rounded-xl border border-white/10 overflow-hidden bg-black/60">
            <iframe
              src={cert.url}
              title={cert.title}
              className="w-full h-full border-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <a
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground"
            >
              Open PDF in New Tab <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
