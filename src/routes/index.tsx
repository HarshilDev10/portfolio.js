import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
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
} from "lucide-react";

import projMdCollege from "@/assets/proj-mdcollege.png";
import projPortfolio from "@/assets/proj-portfolio.png";
import projScriptIndia from "@/assets/proj-scriptindia.png";
import resumePdf from "../../assets/Harshil_Resume_Vapi.pdf";
import meshdroidPdf from "../../assets/Meshdroid Technologies Completion.pdf";
import scriptIndiaPdf from "../../assets/Script_India_Completion.pdf";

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
/*  Data                                                                       */
/* -------------------------------------------------------------------------- */

const NAV = [
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const DEVICON =
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

const STACK = [
  { name: "React", icon: `${DEVICON}/react/react-original.svg`, cat: "Frontend" },
  { name: "JavaScript", icon: `${DEVICON}/javascript/javascript-original.svg`, cat: "Frontend" },
  { name: "HTML5", icon: `${DEVICON}/html5/html5-original.svg`, cat: "Frontend" },
  { name: "CSS3", icon: `${DEVICON}/css3/css3-original.svg`, cat: "Frontend" },
  { name: "Tailwind", icon: `${DEVICON}/tailwindcss/tailwindcss-original.svg`, cat: "Frontend" },
  { name: "Node.js", icon: `${DEVICON}/nodejs/nodejs-original.svg`, cat: "Backend" },
  { name: "Express", icon: `${DEVICON}/express/express-original.svg`, cat: "Backend" },
  { name: "MySQL", icon: `${DEVICON}/mysql/mysql-original.svg`, cat: "Backend" },
  { name: "PHP", icon: `${DEVICON}/php/php-original.svg`, cat: "Backend" },
  { name: "Python", icon: `${DEVICON}/python/python-original.svg`, cat: "Backend" },
  { name: "Git", icon: `${DEVICON}/git/git-original.svg`, cat: "Tools" },
  { name: "GitHub", icon: `${DEVICON}/github/github-original.svg`, cat: "Tools", invert: true },
];

const PROJECTS = [
  {
    n: "01",
    title: "Script India CRM",
    sub: "Comprehensive CRM overview",
    year: "2024",
    role: "Full-stack",
    stack: ["React", "JavaScript", "Tailwind CSS", "REST APIs"],
    blurb:
      "A complete CRM dashboard featuring lead management, task tracking, follow-ups, and interactive data visualization for enterprise operations.",
    href: "https://scriptindia-crm.vercel.app/",
    image: projScriptIndia,
  },
  {
    n: "02",
    title: "MD College",
    sub: "College management system",
    year: "2024",
    role: "Full-stack",
    stack: ["PHP", "MySQL", "JavaScript", "XAMPP"],
    blurb:
      "End-to-end student records platform with secure portals for teachers and students, marks entry, and admin tooling.",
    href: "https://meshdroid.com/Mtcollege/home.php",
    image: projMdCollege,
  },
  {
    n: "03",
    title: "Personal Portfolio",
    sub: "Self-directed",
    year: "2024",
    role: "Design + Build",
    stack: ["React", "Tailwind", "Framer Motion"],
    blurb:
      "Personal site exploring motion, type and editorial layout — the predecessor to the surface you're reading right now.",
    href: "https://harshill-portfolio.vercel.app/",
    image: projPortfolio,
  },
];

const EDUCATION = [
  {
    period: "2022 — 2026",
    school: "Asha M. Tarsadia Institute of Computer Science & Technology",
    degree: "B.Tech, Computer Science & Engineering",
    grade: "8.19 CGPA",
  },
  {
    period: "2020 — 2022",
    school: "Laxmi International School",
    degree: "Higher Secondary, Science (PCM + CS)",
    grade: "63%",
  },
  {
    period: "2019 — 2020",
    school: "Laxmi International School",
    degree: "Secondary School",
    grade: "80%",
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
      "Building production React interfaces — component systems, motion, and integrations with internal APIs. Collaborating with design on shipping polished UI features.",
    stack: ["React", "JavaScript", "Tailwind CSS", "REST APIs", "Git"],
    certificate: scriptIndiaPdf,
  },
  {
    period: "Jan — Apr 2024",
    company: "Meshdroid Technologies",
    domain: "meshdroid.com",
    location: "Navsari, India",
    role: "Web Developer Intern",
    body:
      "Built a College Management System covering authentication, marks entry and student records using PHP, MySQL and vanilla JavaScript.",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    certificate: meshdroidPdf,
  },
];

/* -------------------------------------------------------------------------- */
/*  Page                                                                       */
/* -------------------------------------------------------------------------- */

function Portfolio() {
  return (
    <main className="min-h-screen bg-background text-foreground antialiased">
      <Cursor />
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Stack />
      <Work />
      <Experience />
      <Education />
      <Contact />
      <Footer />
    </main>
  );
}

/* -------------------------------------------------------------------------- */
/*  Cursor — soft luminous spotlight                                           */
/* -------------------------------------------------------------------------- */

function Cursor() {
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const x = useSpring(mx, { stiffness: 80, damping: 20, mass: 0.5 });
  const y = useSpring(my, { stiffness: 80, damping: 20, mass: 0.5 });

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
      className="pointer-events-none fixed inset-0 z-0 hidden md:block"
      style={{
        background: useTransform(
          [x, y] as never,
          ([lx, ly]: number[]) =>
            `radial-gradient(600px circle at ${lx}px ${ly}px, oklch(0.68 0.21 255 / 0.10), transparent 60%)`,
        ),
      }}
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  Nav                                                                        */
/* -------------------------------------------------------------------------- */

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-border/60 bg-background/70 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 md:px-10">
        <a href="#top" className="group flex items-center gap-3">
          <span className="hidden text-sm font-medium tracking-tight sm:block">
            Harshil Patel
            <span className="ml-2 text-muted-foreground">— Web Developer</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-border bg-surface/40 px-1 py-1 backdrop-blur md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-1.5 text-sm text-muted-foreground transition hover:bg-surface-elevated hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="group inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:scale-[1.02] hover:shadow-[0_0_24px_oklch(0.68_0.21_255/0.5)]"
        >
          Let's talk
          <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
        </a>
      </div>
    </header>
  );
}

/* -------------------------------------------------------------------------- */
/*  Hero                                                                       */
/* -------------------------------------------------------------------------- */

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="grain relative isolate flex min-h-[100svh] items-end overflow-hidden px-6 pb-16 pt-40 md:px-10 md:pb-24"
    >
      {/* Background aurora */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
        className="absolute -top-40 left-1/2 -z-10 h-[600px] w-[1100px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, oklch(0.68 0.21 255 / 0.45), transparent), radial-gradient(closest-side at 30% 50%, oklch(0.55 0.24 280 / 0.35), transparent), radial-gradient(closest-side at 70% 50%, oklch(0.75 0.18 220 / 0.30), transparent)",
        }}
      />
      {/* Faint grid */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      <motion.div style={{ y, opacity }} className="mx-auto w-full max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          Available for new work — 2026
        </motion.div>

        <h1 className="mt-8 font-display text-[clamp(3.5rem,12vw,11rem)] font-semibold leading-[0.9] tracking-tight">
          <RevealText text="Harshil" />
          <br />
          <RevealText text="Patel." accent />
        </h1>

        <div className="mt-10 grid gap-10 md:grid-cols-12">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="md:col-span-5 md:col-start-1 text-lg leading-relaxed text-muted-foreground md:text-xl"
          >
            Web developer crafting fast, considered web experiences with{" "}
            <span className="text-foreground">React</span>, JavaScript and a deep
            love for interface design &amp; motion.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="md:col-span-5 md:col-start-8 flex flex-col items-start gap-4"
          >
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-4 text-base font-medium text-primary-foreground transition hover:scale-[1.02] hover:shadow-[0_0_24px_oklch(0.68_0.21_255/0.5)]"
              >
                Let's talk
                <ArrowUpRight className="h-5 w-5 transition group-hover:rotate-45" />
              </a>
              <a
                href={resumePdf}
                download
                className="group inline-flex items-center gap-3 rounded-full border border-border px-6 py-4 text-base font-medium transition hover:border-primary hover:text-primary"
              >
                <Download className="h-5 w-5" />
                Download Resume
              </a>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <SocialIcon href="https://github.com/HarshilDev10" label="GitHub">
                <Github className="h-5 w-5" />
              </SocialIcon>
              <SocialIcon
                href="https://www.linkedin.com/in/harshil-patell/"
                label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </SocialIcon>
              <SocialIcon href="https://instagram.com/" label="Instagram">
                <Instagram className="h-5 w-5" />
              </SocialIcon>
              <SocialIcon
                href="mailto:harshildeveloper10@gmail.com"
                label="Email"
              >
                <Mail className="h-5 w-5" />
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
        transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={`inline-block ${accent ? "text-primary" : ""}`}
        style={
          accent
            ? {
                backgroundImage:
                  "linear-gradient(135deg, oklch(0.72 0.21 255), oklch(0.55 0.24 280))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }
            : undefined
        }
      >
        {text}
      </motion.span>
    </span>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="grid h-12 w-12 place-items-center rounded-full border border-transparent transition hover:border-border hover:bg-surface hover:text-foreground"
    >
      {children}
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/*  Marquee — large running text                                               */
/* -------------------------------------------------------------------------- */

function Marquee() {
  const items = [
    "React",
    "Javascript",
    "Tailwind",
    "Node.js",
    "MySQL",
    "PHP",
    "CSS",
    "HTML",
    "Git",
    "Vercel",
  ];
  const doubled = [...items, ...items, ...items];
  return (
    <section
      aria-label="Skills marquee"
      className="relative overflow-hidden border-y border-border/60 bg-surface/30 py-6"
    >
      <div className="marquee flex w-max gap-12 whitespace-nowrap">
        {doubled.map((s, i) => (
          <span
            key={i}
            className="flex items-center gap-12 font-display text-3xl font-medium text-muted-foreground md:text-5xl"
          >
            {s}
            <Sparkles className="h-5 w-5 text-primary" />
          </span>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  About                                                                      */
/* -------------------------------------------------------------------------- */

function About() {
  return (
    <Section id="about" eyebrow="01 / About">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <h2 className="font-display text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">
            I build interfaces that feel{" "}
            <span
              style={{
                backgroundImage:
                  "linear-gradient(135deg, oklch(0.72 0.21 255), oklch(0.55 0.24 280))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              inevitable
            </span>{" "}
            — quietly precise, visibly considered, fast in the hand.
          </h2>
        </div>
        <div className="md:col-span-4 md:col-start-9 space-y-6 text-muted-foreground">
          <p>
            I'm a web developer based in Vapi, Gujarat, currently finishing a
            B.Tech in Computer Science. My work sits at the seam of design and
            engineering — React components, motion systems, design tokens, and
            the small details that separate a website from a product.
          </p>
          <p>
            I've shipped a comprehensive CRM platform during my internship at Script India, a college management system, an e-learning surface,
            and several personal experiments. I read more code than I write, and
            I redraw layouts more times than I'd like to admit.
          </p>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 pt-4 text-sm">
            <Fact k="Based in" v="Vapi, Gujarat" />
            <Fact k="Focus" v="Front-end · UI eng." />
            <Fact k="Currently" v="B.Tech CSE, final year" />
            <Fact k="Open to" v="Freelance · Full-time" />
          </dl>
        </div>
      </div>
    </Section>
  );
}

function Fact({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-muted-foreground/70">{k}</dt>
      <dd className="mt-1 text-foreground">{v}</dd>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Stack — icon grid                                                          */
/* -------------------------------------------------------------------------- */

function Stack() {
  return (
    <Section id="stack" eyebrow="02 / Tech Stack">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-display text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">
          Technical <span className="italic">Skills</span>
        </h2>
        <p className="max-w-sm text-sm text-muted-foreground">
          The libraries, languages and tools I reach for to ship clean,
          performant interfaces.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-4 md:grid-cols-6">
        {STACK.map((s, i) => (
          <motion.div
            key={s.name}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: (i % 6) * 0.04 }}
            className="group relative aspect-square bg-background p-6 transition hover:bg-surface"
          >
            <div className="flex h-full flex-col items-center justify-center gap-3">
              <img
                src={s.icon}
                alt={s.name}
                loading="lazy"
                width={48}
                height={48}
                className={`h-10 w-10 transition duration-500 group-hover:scale-110 md:h-12 md:w-12 ${
                  s.invert ? "invert" : ""
                }`}
              />
              <span className="text-xs text-muted-foreground transition group-hover:text-foreground">
                {s.name}
              </span>
            </div>
            <span
              aria-hidden
              className="absolute inset-x-4 bottom-3 h-px scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100"
            />
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Work — cards with image preview                                            */
/* -------------------------------------------------------------------------- */

function Work() {
  return (
    <Section id="work" eyebrow="03 / Selected Work">
      <div className="mb-12 flex items-end justify-between gap-6">
        <h2 className="font-display text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">
          Recent <span className="italic">projects</span>
        </h2>
        <span className="hidden text-sm text-muted-foreground md:block">
          {PROJECTS.length} of many — more on GitHub
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.n} project={p} index={i} feature={i === 2} />
        ))}
      </div>
    </Section>
  );
}

function ProjectCard({
  project,
  index,
  feature,
}: {
  project: (typeof PROJECTS)[number];
  index: number;
  feature?: boolean;
}) {
  return (
    <motion.a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-surface/40 transition hover:border-primary/40 hover:bg-surface ${
        feature ? "md:col-span-2" : ""
      }`}
    >
      <div className="relative overflow-hidden">
        <div className="aspect-[16/10] w-full overflow-hidden bg-black/20">
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            width={1280}
            height={800}
            className="h-full w-full object-contain p-2 md:p-4 transition duration-[1200ms] ease-out group-hover:scale-105"
          />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-background/0 to-background/0"
        />
        <span className="absolute right-4 top-4 rounded-full border border-border/60 bg-background/60 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground backdrop-blur">
          {project.year}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {project.n} · {project.role}
            </p>
            <h3 className="mt-2 font-display text-3xl font-medium leading-tight tracking-tight transition group-hover:text-primary md:text-4xl">
              {project.title}
            </h3>
          </div>
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
          </span>
        </div>
        <p className="text-sm text-muted-foreground md:text-base">{project.blurb}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {project.stack.map((s) => (
            <span
              key={s}
              className="rounded-full border border-border px-2.5 py-0.5 text-[11px] text-muted-foreground"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </motion.a>
  );
}

/* -------------------------------------------------------------------------- */
/*  Experience                                                                 */
/* -------------------------------------------------------------------------- */

function Experience() {
  return (
    <Section id="experience" eyebrow="04 / Experience">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="font-display text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">
            Where I've <span className="italic">worked</span>
          </h2>
          <p className="mt-6 max-w-sm text-muted-foreground">
            A short timeline of roles, internships and meaningful collaborations.
          </p>
        </div>

        <ol className="md:col-span-8 space-y-4">
          {EXPERIENCE.map((e, i) => (
            <motion.li
              key={e.company}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface/40 p-6 transition hover:border-primary/40 hover:bg-surface md:p-8"
            >
              {/* Hover sheen */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-primary/5 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full"
              />
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl border border-border bg-background">
                    <img
                      src={`https://www.google.com/s2/favicons?domain=${e.domain}&sz=128`}
                      alt={`${e.company} logo`}
                      loading="lazy"
                      width={32}
                      height={32}
                      className="h-7 w-7 object-contain"
                    />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-medium leading-tight tracking-tight md:text-3xl">
                      {e.company}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" /> {e.location} · {e.role}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {e.period}
                </span>
              </div>
              <p className="mt-5 text-muted-foreground">{e.body}</p>
              {e.certificate && (
                <div className="mt-4">
                  <a
                    href={e.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-primary hover:text-primary"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    View Certificate
                  </a>
                </div>
              )}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {e.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-border px-2.5 py-0.5 text-[11px] text-muted-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Education                                                                  */
/* -------------------------------------------------------------------------- */

function Education() {
  return (
    <Section id="education" eyebrow="05 / Education">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="font-display text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">
            What I've <span className="italic">studied</span>
          </h2>
        </div>
        <ul className="md:col-span-8 divide-y divide-border border-y border-border">
          {EDUCATION.map((ed) => (
            <li
              key={ed.school}
              className="grid grid-cols-12 items-baseline gap-4 py-6"
            >
              <span className="col-span-12 font-mono text-xs uppercase tracking-wider text-muted-foreground md:col-span-3">
                {ed.period}
              </span>
              <div className="col-span-12 md:col-span-7">
                <p className="font-display text-2xl font-medium leading-tight">
                  {ed.degree}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{ed.school}</p>
              </div>
              <span className="col-span-12 font-mono text-sm text-primary md:col-span-2 md:text-right">
                {ed.grade}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Contact                                                                    */
/* -------------------------------------------------------------------------- */

function ContactForm() {
  const [result, setResult] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setResult("Sending....");
    const formData = new FormData(event.currentTarget);
    formData.append("access_key", "f26864c1-d82b-476b-9b8f-c8d79bc3f57f");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (data.success) {
        setStatus("success");
        setResult("Form Submitted Successfully");
        (event.target as HTMLFormElement).reset();
      } else {
        setStatus("error");
        setResult(data.message || "Error");
      }
    } catch (err) {
      setStatus("error");
      setResult("Error");
    }
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-surface/40 p-8 backdrop-blur-xl md:p-10">
      <div className="mb-8 border-b border-border/60 pb-6 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
          <MessageSquare className="h-5 w-5" />
        </span>
        <div>
          <h3 className="font-display text-xl font-medium tracking-tight text-foreground">
            Send a Message
          </h3>
          <p className="text-xs text-muted-foreground">
            Got a project in mind or want to inquire? Drop me a line below.
          </p>
        </div>
      </div>

      <form onSubmit={onSubmit} className="space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="name" className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              <User className="h-3.5 w-3.5 text-primary" /> Name <span className="text-primary">*</span>
            </label>
            <input
              id="name"
              type="text"
              name="name"
              required
              placeholder="Harshil Patel"
              className="w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              <Mail className="h-3.5 w-3.5 text-primary" /> Email <span className="text-primary">*</span>
            </label>
            <input
              id="email"
              type="email"
              name="email"
              required
              placeholder="you@example.com"
              className="w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="subject" className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> Subject / Inquiry
          </label>
          <input
            id="subject"
            type="text"
            name="subject"
            placeholder="Web Development Inquiry / Freelance Project"
            className="w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="message" className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
            <MessageSquare className="h-3.5 w-3.5 text-primary" /> Message <span className="text-primary">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            placeholder="Tell me about your project, timeline, or goals..."
            className="w-full resize-none rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          ></textarea>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="group relative inline-flex items-center gap-3 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition hover:scale-[1.02] hover:shadow-[0_0_24px_oklch(0.68_0.21_255/0.5)] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending....
              </>
            ) : (
              <>
                Submit Form
                <Send className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </>
            )}
          </button>

          {result && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium ${
                status === "success"
                  ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                  : status === "error"
                  ? "border border-rose-500/30 bg-rose-500/10 text-rose-400"
                  : "border border-primary/30 bg-primary/10 text-primary"
              }`}
            >
              {status === "success" && <CheckCircle2 className="h-4 w-4 shrink-0" />}
              {status === "error" && <AlertCircle className="h-4 w-4 shrink-0" />}
              {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin shrink-0" />}
              <span>{result}</span>
            </motion.div>
          )}
        </div>
      </form>
    </div>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      className="grain relative overflow-hidden border-t border-border px-6 py-32 md:px-10 md:py-48"
    >
      <div
        aria-hidden
        className="absolute inset-x-0 -bottom-40 -z-10 mx-auto h-[500px] max-w-[900px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, oklch(0.68 0.21 255 / 0.6), transparent)",
        }}
      />
      <div className="mx-auto max-w-[1400px]">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
          06 / Contact
        </p>
        <h2 className="mt-8 font-display text-[clamp(3rem,10vw,8rem)] font-medium leading-[0.9] tracking-tight">
          Let's build
          <br />
          something{" "}
          <span
            style={{
              backgroundImage:
                "linear-gradient(135deg, oklch(0.72 0.21 255), oklch(0.55 0.24 280))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            good
          </span>
          .
        </h2>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-10">
            <div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Have a project idea, question, or looking for a developer to join your team? Feel free to send an inquiry form or reach out directly.
              </p>
              <a
                href="mailto:harshildeveloper10@gmail.com"
                className="group mt-6 inline-flex items-center gap-3 font-display text-xl font-medium tracking-tight transition hover:text-primary sm:text-2xl md:text-3xl"
              >
                harshildeveloper10@gmail.com
                <ArrowUpRight className="h-6 w-6 transition group-hover:rotate-45" />
              </a>
            </div>

            <ul className="space-y-4 text-muted-foreground">
              <ContactRow icon={<Phone className="h-4 w-4" />} href="tel:+919913098634">
                +91 99130 98634
              </ContactRow>
              <ContactRow
                icon={<Globe className="h-4 w-4" />}
                href="https://harshill-portfolio.vercel.app/"
              >
                harshill-portfolio.vercel.app
              </ContactRow>
              <ContactRow icon={<MapPin className="h-4 w-4" />}>
                Vapi, Gujarat — India
              </ContactRow>
            </ul>

            <div>
              <p className="text-xs font-mono uppercase tracking-[0.25em] text-muted-foreground">
                Elsewhere
              </p>
              <ul className="mt-4 divide-y divide-border border-y border-border">
                {[
                  { label: "GitHub", href: "https://github.com/HarshilDev10" },
                  {
                    label: "LinkedIn",
                    href: "https://www.linkedin.com/in/harshil-patell/",
                  },
                  { label: "Instagram", href: "https://instagram.com/" },
                  { label: "Email", href: "mailto:harshildeveloper10@gmail.com" },
                ].map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between py-3 transition hover:text-primary"
                    >
                      <span className="font-display text-xl font-medium tracking-tight">
                        {s.label}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground transition group-hover:rotate-45 group-hover:text-primary" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon,
  href,
  children,
}: {
  icon: React.ReactNode;
  href?: string;
  children: React.ReactNode;
}) {
  const inner = (
    <>
      <span className="grid h-8 w-8 place-items-center rounded-full border border-border">
        {icon}
      </span>
      {children}
    </>
  );
  return (
    <li className="flex items-center gap-3">
      {href ? (
        <a href={href} className="flex items-center gap-3 transition hover:text-foreground">
          {inner}
        </a>
      ) : (
        <span className="flex items-center gap-3">{inner}</span>
      )}
    </li>
  );
}

/* -------------------------------------------------------------------------- */
/*  Footer                                                                     */
/* -------------------------------------------------------------------------- */

function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10 md:px-10">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} Harshil Patel. All rights reserved.</p>
        <p className="font-mono uppercase tracking-[0.25em]">
          Designed &amp; built with care
        </p>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section primitive                                                          */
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
    <section id={id} className="relative px-6 py-24 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1400px]">
        <p className="mb-12 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
          {eyebrow}
        </p>
        {children}
      </div>
    </section>
  );
}
