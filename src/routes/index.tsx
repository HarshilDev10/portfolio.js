import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowUpRight,
  Award,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Github,
  Instagram,
  Layers,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
} from "lucide-react";

import resumePdf from "../../assets/Harshil_Patel.pdf";
import {
  EDUCATION,
  EXPERIENCE,
  NAV,
  PROJECTS,
  STACK,
  STATS,
  type Project,
} from "@/components/portfolio/data";
import { MagneticWrap, ScrollProgressBar } from "@/components/portfolio/ThreeDPrimitives";
import { Hero3DStage } from "@/components/portfolio/Hero3DStage";
import { PinnedProjects3D } from "@/components/portfolio/PinnedProjects3D";
import { IntroCurtain } from "@/components/portfolio/IntroCurtain";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Harshil Patel" },
      {
        name: "description",
        content:
          "Portfolio of Harshil Patel — a Frontend Developer crafting clean, responsive websites and web applications with React.js and JavaScript.",
      },
      { property: "og:title", content: "Harshil Patel" },
      {
        property: "og:description",
        content:
          "Projects, technical skills, and experience of Harshil Patel, a Frontend Developer in Pune, India.",
      },
    ],
  }),
  component: Portfolio,
});

/* -------------------------------------------------------------------------- */
/*  Main Page                                                                  */
/* -------------------------------------------------------------------------- */

function Portfolio() {
  const [introStartedReveal, setIntroStartedReveal] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCert, setSelectedCert] = useState<{ title: string; url: string } | null>(null);

  return (
    <main className="relative min-h-screen bg-white text-[#0d0f12] antialiased selection:bg-[#0d0f12] selection:text-white">
      <IntroCurtain onRevealStart={() => setIntroStartedReveal(true)} />
      <Toaster position="bottom-right" theme="light" />
      <ScrollProgressBar />

      <Nav />

      <Hero ready={introStartedReveal} />
      <StatsStrip />
      <Marquee />

      <PinnedProjects3D onSelectProject={(p) => setSelectedProject(p)} />
      <About />
      <TechStackRows />
      <ExperienceSection onSelectCert={(title, url) => setSelectedCert({ title, url })} />
      <EducationSection />
      <ContactSection />
      <Footer />

      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <CertificateModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
    </main>
  );
}

/* -------------------------------------------------------------------------- */
/*  Header Navigation                                                          */
/* -------------------------------------------------------------------------- */

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-black/10 bg-white/90 py-3 backdrop-blur-xl"
          : "border-b border-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 md:px-10">
        <a href="#top" className="group flex items-center gap-3" data-testid="nav-brand">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#0d0f12] font-display text-base font-bold text-white transition duration-300 group-hover:bg-[#262a32]">
            H
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#0d0f12]" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-[#0d0f12]">Harshil Patel</span>
            <span className="font-mono text-[11px] text-[#525866]">Frontend Developer</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 rounded-full border border-black/10 bg-[#f4f5f7] px-2 py-1.5 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              id={item.id}
              data-testid={item.id}
              className="rounded-full px-3.5 py-1.5 text-xs font-medium text-[#525866] transition duration-200 hover:bg-white hover:text-[#0d0f12]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            data-testid="nav-cta-talk"
            className="group inline-flex items-center gap-1.5 rounded-full bg-[#0d0f12] px-4 py-2 text-xs font-semibold text-white transition duration-200 hover:bg-[#262a32]"
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-3.5 w-3.5 transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* Mobile Drawer */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open Mobile Menu"
                className="grid h-9 w-9 place-items-center rounded-xl border border-black/10 bg-[#f4f5f7] text-[#0d0f12] md:hidden cursor-pointer"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="border-black/10 bg-white text-[#0d0f12]">
              <SheetHeader>
                <SheetTitle className="text-left font-display text-lg font-bold text-[#0d0f12]">
                  Menu
                </SheetTitle>
              </SheetHeader>
              <div className="mt-8 flex flex-col gap-2.5">
                {NAV.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-xl border border-black/10 bg-[#f4f5f7] px-4 py-3 text-sm font-medium text-[#0d0f12] transition hover:border-[#0d0f12]"
                  >
                    {item.label}
                    <ChevronRight className="h-4 w-4 text-[#525866]" />
                  </a>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

/* -------------------------------------------------------------------------- */
/*  Split Hero + 3D Studio Portrait                                            */
/* -------------------------------------------------------------------------- */

function Hero({ ready }: { ready: boolean }) {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = heroRef.current;
      if (!el) return;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced || !ready) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.12 });

      tl.fromTo(".hero-badge", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 })
        .fromTo(
          ".hero-line",
          {
            y: 42,
            rotationX: -30,
            transformPerspective: 900,
            transformOrigin: "50% 100%",
            opacity: 0,
          },
          {
            y: 0,
            rotationX: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.12,
          },
          "-=0.2",
        )
        .fromTo(".hero-copy", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55 }, "-=0.35")
        .fromTo(
          ".hero-actions",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          "-=0.3",
        );

      gsap.to(".hero-left-col", {
        y: -36,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: heroRef, dependencies: [ready] },
  );

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative isolate flex min-h-[94svh] items-center overflow-hidden bg-white px-5 pb-14 pt-28 md:px-10 md:pt-32"
    >
      <div className="mx-auto grid w-full max-w-[1320px] items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column */}
        <div className="hero-left-col lg:col-span-6">
          <div className="hero-badge inline-flex items-center gap-2.5 rounded-full border border-black/12 bg-[#f4f5f7] px-3.5 py-1.5 text-xs font-semibold text-[#0d0f12]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0d0f12] opacity-40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0d0f12]" />
            </span>
            Open to Work · Pune, India
          </div>

          <h1
            className="mt-7 font-display text-[clamp(2.9rem,6.6vw,5.25rem)] font-bold leading-[1.0] tracking-tight text-[#0d0f12]"
            style={{ perspective: "900px" }}
          >
            <span className="hero-line block">Harshil Patel.</span>
            <span className="hero-line block text-[#6b7280]">Frontend Developer.</span>
          </h1>

          <p className="hero-copy mt-6 max-w-xl text-base leading-relaxed text-[#525866] md:text-lg">
            I craft clean, responsive websites and interactive web applications using{" "}
            <span className="font-semibold text-[#0d0f12]">React</span> and{" "}
            <span className="font-semibold text-[#0d0f12]">JavaScript</span>. Focused on reusable
            components, intuitive UX, and smooth performance on every screen.
          </p>

          <div className="hero-actions mt-8 flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-3.5">
              <MagneticWrap>
                <a
                  href="#contact"
                  data-testid="hero-cta-contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#0d0f12] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/15 transition duration-200 hover:bg-[#262a32]"
                >
                  Contact Me
                  <ArrowUpRight className="h-4 w-4 transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </MagneticWrap>

              <MagneticWrap strength={0.16}>
                <a
                  href={resumePdf}
                  download="Harshil_Patel.pdf"
                  data-testid="btn-download-resume"
                  className="group inline-flex items-center gap-2 rounded-full border border-black/15 bg-[#f4f5f7] px-6 py-3.5 text-sm font-semibold text-[#0d0f12] transition duration-200 hover:border-[#0d0f12] hover:bg-white"
                >
                  <Download className="h-4 w-4 transition duration-200 group-hover:translate-y-0.5" />
                  Download Resume
                </a>
              </MagneticWrap>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-1">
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
              <SocialIcon
                href="mailto:harshildeveloper10@gmail.com"
                label="Email"
                id="social-email"
              >
                <Mail className="h-4 w-4" />
              </SocialIcon>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive 3D Studio Portrait */}
        <div className="lg:col-span-6">
          <Hero3DStage ready={ready} />
        </div>
      </div>
    </section>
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
      className="grid h-10 w-10 place-items-center rounded-full border border-black/10 bg-[#f4f5f7] text-[#525866] transition duration-200 hover:-translate-y-0.5 hover:border-[#0d0f12] hover:bg-white hover:text-[#0d0f12]"
    >
      {children}
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/*  Key Numbers Strip (Hairline Grid — No Boxy Cards)                          */
/* -------------------------------------------------------------------------- */

function StatsStrip() {
  const stripRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = stripRef.current;
      if (!el) return;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(".stat-cell", {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });

      const nums = el.querySelectorAll<HTMLElement>("[data-target]");
      nums.forEach((node) => {
        const target = parseFloat(node.dataset.target || "0");
        const decimals = parseInt(node.dataset.decimals || "0", 10);
        const prefix = node.dataset.prefix || "";
        const suffix = node.dataset.suffix || "";
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,
          duration: 1.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            node.textContent = `${prefix}${counter.val.toFixed(decimals)}${suffix}`;
          },
        });
      });
    },
    { scope: stripRef },
  );

  return (
    <section
      ref={stripRef}
      className="relative z-20 border-y border-black/10 bg-[#f4f5f7]"
      aria-label="Key numbers"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-2 divide-x divide-y divide-black/10 md:grid-cols-4 md:divide-y-0">
        {STATS.map((stat) => (
          <div key={stat.label} className="stat-cell px-6 py-7 md:px-8 md:py-9">
            <span
              data-target={stat.value}
              data-decimals={stat.decimals}
              data-prefix={stat.prefix || ""}
              data-suffix={stat.suffix}
              className="font-display text-3xl font-bold tracking-tight text-[#0d0f12] md:text-4xl"
            >
              {stat.prefix || ""}
              {stat.value.toFixed(stat.decimals)}
              {stat.suffix}
            </span>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#0d0f12]">
              {stat.label}
            </p>
            <p className="mt-0.5 text-xs text-[#525866]">{stat.sub}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Skills Marquee                                                             */
/* -------------------------------------------------------------------------- */

function Marquee() {
  const items = [
    "React",
    "JavaScript",
    "Node.js",
    "Express.js",
    "MySQL",
    "Tailwind CSS",
    "REST APIs",
    "JWT Auth",
    "Socket.io",
    "Git & GitHub",
    "Vercel",
  ];
  const repeated = [...items, ...items, ...items];

  return (
    <section
      aria-label="Tools I use"
      className="relative overflow-hidden border-b border-black/10 bg-white py-4"
    >
      <div className="marquee flex w-max gap-10 whitespace-nowrap">
        {repeated.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-display text-lg font-semibold text-[#0d0f12]/80 md:text-xl"
          >
            {item}
            <span className="h-1.5 w-1.5 rounded-full bg-[#0d0f12]" />
          </span>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  About Section (Asymmetric Editorial Split — No Boxy Cards)                 */
/* -------------------------------------------------------------------------- */

function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(".about-reveal", {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <Section id="about" eyebrow="About Me" className="border-t border-black/10 bg-white">
      <div ref={sectionRef} className="grid gap-10 md:grid-cols-12 md:gap-14">
        <div className="about-reveal md:col-span-6">
          <h2 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-[#0d0f12] md:text-5xl">
            I turn ideas into <span className="text-[#6b7280]">clean, working</span> websites.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#525866]">
            I focus on clean layouts, fast page loads, and designs that work easily on both phones
            and laptops.
          </p>
        </div>

        <div className="about-reveal space-y-6 text-base leading-relaxed text-[#525866] md:col-span-6">
          <p>
            I am Harshil Patel, a Frontend Developer and B.Tech Computer Science graduate (2026)
            based in Pune, Maharashtra. I engineer responsive, user-friendly interfaces using
            React.js, JavaScript (ES6+), TypeScript, HTML5, CSS3, Tailwind CSS, React Hooks, and
            RESTful API integration.
          </p>
          <p>
            During my internships at <strong className="text-[#0d0f12]">Script India</strong> and{" "}
            <strong className="text-[#0d0f12]">MeshDroid Technologies</strong>, I contributed to
            interactive CRM dashboards with real-time notifications, engineered a College Management
            System, and delivered a live commercial client website with on-page SEO and production
            deployment.
          </p>

          {/* Clean Hairline Facts Table */}
          <dl className="divide-y divide-black/10 border-y border-black/10">
            <div className="flex items-center justify-between py-3">
              <dt className="font-mono text-xs uppercase tracking-wider text-[#525866]">City</dt>
              <dd className="text-sm font-semibold text-[#0d0f12]">Pune, Maharashtra, India</dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="font-mono text-xs uppercase tracking-wider text-[#525866]">Study</dt>
              <dd className="text-sm font-semibold text-[#0d0f12]">
                B.Tech CSE Graduate (2022–2026)
              </dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="font-mono text-xs uppercase tracking-wider text-[#525866]">Focus</dt>
              <dd className="text-sm font-semibold text-[#0d0f12]">Websites &amp; Web Apps</dd>
            </div>
            <div className="flex items-center justify-between py-3">
              <dt className="font-mono text-xs uppercase tracking-wider text-[#525866]">Status</dt>
              <dd className="text-sm font-semibold text-[#0d0f12]">Open for Jobs &amp; Projects</dd>
            </div>
          </dl>
        </div>
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Skills Section (Bold Clean Rows — No Boxy Cards)                           */
/* -------------------------------------------------------------------------- */

function TechStackRows() {
  const [activeTab, setActiveTab] = useState<"All" | "Frontend" | "Backend" | "Tools">("All");
  const listRef = useRef<HTMLDivElement>(null);

  const filtered = activeTab === "All" ? STACK : STACK.filter((s) => s.cat === activeTab);

  useGSAP(
    () => {
      const list = listRef.current;
      if (!list) return;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.fromTo(
        ".skill-row-item",
        {
          opacity: 0,
          y: 14,
          rotationX: -16,
          transformPerspective: 900,
        },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 0.42,
          stagger: 0.035,
          ease: "power3.out",
          clearProps: "transform",
        },
      );
    },
    { scope: listRef, dependencies: [activeTab] },
  );

  return (
    <Section id="stack" eyebrow="My Skills" className="border-t border-black/10 bg-[#f4f5f7]">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#0d0f12] md:text-5xl">
            Tools I <span className="text-[#6b7280]">Work With</span>
          </h2>
          <p className="mt-2 max-w-lg text-sm text-[#525866]">
            Core languages, frameworks, and tools I use to engineer responsive web applications end
            to end.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-black/10 bg-white p-1.5">
          {(["All", "Frontend", "Backend", "Tools"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              data-testid={`stack-tab-${tab.toLowerCase()}`}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition duration-200 cursor-pointer ${
                activeTab === tab
                  ? "bg-[#0d0f12] text-white"
                  : "text-[#525866] hover:bg-[#f4f5f7] hover:text-[#0d0f12]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Clean Index Rows */}
      <div ref={listRef} className="divide-y divide-black/10 border-y border-black/10">
        {filtered.map((s, idx) => (
          <div
            key={s.name}
            className="skill-row-item group grid grid-cols-12 items-center gap-4 px-2 py-4 transition duration-200 hover:bg-white sm:px-4 md:py-5"
          >
            <div className="col-span-2 flex items-center gap-3 sm:col-span-1">
              <span className="font-mono text-xs text-[#525866]">
                {String(idx + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="col-span-7 flex items-center gap-3.5 sm:col-span-4">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-black/10 bg-white transition duration-300 group-hover:scale-110 group-hover:border-black/30">
                <img
                  src={s.icon}
                  alt={s.name}
                  loading="lazy"
                  width={26}
                  height={26}
                  className="h-6 w-6 object-contain"
                />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#0d0f12] md:text-lg">
                  {s.name}
                </h3>
                <span className="font-mono text-[11px] uppercase text-[#525866]">{s.cat}</span>
              </div>
            </div>

            <p className="col-span-12 hidden text-sm text-[#525866] sm:col-span-5 sm:block">
              {s.desc}
            </p>

            <div className="col-span-3 flex justify-end sm:col-span-2">
              <span className="rounded-full border border-black/12 bg-white px-3 py-1 font-mono text-[11px] font-semibold text-[#0d0f12]">
                {s.level}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Work Experience (Clean Editorial Rows + Scroll-Drawn Rail)                 */
/* -------------------------------------------------------------------------- */

function ExperienceSection({
  onSelectCert,
}: {
  onSelectCert: (title: string, url: string) => void;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.to(".exp-rail-fill", {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
          end: "bottom 75%",
          scrub: true,
        },
      });

      gsap.from(".exp-row-item", {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <Section id="experience" eyebrow="Experience" className="border-t border-black/10 bg-white">
      <div ref={sectionRef} className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#0d0f12] md:text-5xl">
            Where I <span className="text-[#6b7280]">Worked</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#525866]">
            Hands-on internships delivering production websites, dashboards, REST APIs, and
            relational databases.
          </p>
        </div>

        <div className="relative pl-6 sm:pl-8 lg:col-span-8">
          {/* Vertical Scroll-Drawn Black Rail */}
          <div
            aria-hidden
            className="absolute bottom-4 left-1.5 top-4 w-[2px] bg-black/10 sm:left-2"
          >
            <div
              style={{ transform: "scaleY(0)", transformOrigin: "top center" }}
              className="exp-rail-fill h-full w-full bg-[#0d0f12]"
            />
          </div>

          <div className="divide-y divide-black/10 border-y border-black/10">
            {EXPERIENCE.map((item, i) => (
              <div key={item.company} className="exp-row-item relative py-7 md:py-8">
                <span
                  aria-hidden
                  className="absolute -left-[22px] top-9 h-3 w-3 rounded-full border-2 border-[#0d0f12] bg-white sm:-left-[28px]"
                />
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#525866]">
                      {item.period}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#0d0f12]">
                      {item.company}
                    </h3>
                    <p className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-[#525866]">
                      <MapPin className="h-3.5 w-3.5 text-[#0d0f12]" /> {item.location} ·{" "}
                      <span className="font-semibold text-[#0d0f12]">{item.role}</span>
                    </p>
                  </div>

                  {item.certificate && (
                    <button
                      type="button"
                      onClick={() => onSelectCert(item.certTitle, item.certificate)}
                      data-testid={`cert-button-${i}`}
                      className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-[#f4f5f7] px-4 py-2 text-xs font-semibold text-[#0d0f12] transition hover:bg-[#0d0f12] hover:text-white cursor-pointer"
                    >
                      <Award className="h-3.5 w-3.5" /> See Certificate
                    </button>
                  )}
                </div>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#525866]">{item.body}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-black/10 bg-[#f4f5f7] px-2.5 py-1 font-mono text-[11px] text-[#0d0f12]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Education Section (Clean Hairline Rows)                                    */
/* -------------------------------------------------------------------------- */

function EducationSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(".edu-row-item", {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <Section id="education" eyebrow="Education" className="border-t border-black/10 bg-[#f4f5f7]">
      <div ref={sectionRef} className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#0d0f12] md:text-5xl">
            School &amp; <span className="text-[#6b7280]">College</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#525866]">
            My college degree and school studies.
          </p>
        </div>

        <div className="divide-y divide-black/10 border-y border-black/10 lg:col-span-8">
          {EDUCATION.map((edu) => (
            <div key={edu.degree} className="edu-row-item py-6 md:py-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-semibold text-[#525866]">
                    {edu.period}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#0d0f12]">
                    {edu.degree}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#525866]">{edu.school}</p>
                </div>
                <span className="rounded-full border border-black/12 bg-white px-3.5 py-1 font-mono text-xs font-bold text-[#0d0f12]">
                  {edu.grade}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#525866]">{edu.details}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Contact Section (Clean Monochrome Light & Crisp Form)                      */
/* -------------------------------------------------------------------------- */

function ContactSection() {
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const nameId = useId();
  const emailId = useId();
  const subjectId = useId();
  const messageId = useId();

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(".contact-reveal", {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: sectionRef },
  );

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("harshildeveloper10@gmail.com");
    setCopiedEmail(true);
    toast.success("Email copied!");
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
        toast.success("Message sent! Harshil will reply soon.");
        (e.target as HTMLFormElement).reset();
      } else {
        toast.error(data.message || "Could not send message. Please try again.");
      }
    } catch {
      toast.error("Network error. Please email directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative z-20 overflow-hidden border-t border-black/10 bg-white px-5 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-[1320px]">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#525866]">
          Contact Me
        </p>
        <h2 className="contact-reveal mt-3 font-display text-[clamp(2.3rem,6vw,4.75rem)] font-bold leading-[1.03] tracking-tight text-[#0d0f12]">
          Let&apos;s work <span className="text-[#6b7280]">together.</span>
        </h2>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Info Side */}
          <div className="contact-reveal space-y-6 lg:col-span-5">
            <p className="text-base leading-relaxed text-[#525866]">
              Have a job opening, a website project, or just want to say hi? Send me a quick message
              and I will get back to you.
            </p>

            <div className="divide-y divide-black/10 border-y border-black/10">
              <button
                type="button"
                onClick={handleCopyEmail}
                data-testid="btn-copy-email"
                className="group flex w-full items-center justify-between py-4 text-left transition hover:text-[#0d0f12] cursor-pointer"
              >
                <div>
                  <span className="block font-mono text-[11px] uppercase text-[#525866]">
                    Email (Click to copy)
                  </span>
                  <span className="mt-0.5 block text-sm font-semibold text-[#0d0f12]">
                    harshildeveloper10@gmail.com
                  </span>
                </div>
                {copiedEmail ? (
                  <Check className="h-4 w-4 text-[#0d0f12]" />
                ) : (
                  <Copy className="h-4 w-4 text-[#525866] transition group-hover:text-[#0d0f12]" />
                )}
              </button>

              <a
                href="tel:+919913098634"
                className="flex items-center gap-3.5 py-4 transition hover:opacity-80"
              >
                <Phone className="h-4 w-4 text-[#0d0f12]" />
                <span className="text-sm font-semibold text-[#0d0f12]">+91 99130 98634</span>
              </a>

              <div className="flex items-center gap-3.5 py-4">
                <MapPin className="h-4 w-4 text-[#0d0f12]" />
                <span className="text-sm font-semibold text-[#0d0f12]">
                  Pune, Maharashtra — India
                </span>
              </div>
            </div>
          </div>

          {/* Crisp Light Grey Studio Form */}
          <div className="contact-reveal lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-2xl border border-black/10 bg-[#f4f5f7] p-6 text-[#0d0f12] md:p-9"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor={nameId}
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#525866]"
                  >
                    Your Name <span className="text-[#0d0f12]">*</span>
                  </label>
                  <input
                    id={nameId}
                    type="text"
                    name="name"
                    required
                    data-testid="contact-form-name"
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-black/12 bg-white px-4 py-3 text-sm text-[#0d0f12] placeholder:text-[#7c8492] focus:border-[#0d0f12] focus:outline-none focus:ring-1 focus:ring-[#0d0f12]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor={emailId}
                    className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#525866]"
                  >
                    Your Email <span className="text-[#0d0f12]">*</span>
                  </label>
                  <input
                    id={emailId}
                    type="email"
                    name="email"
                    required
                    data-testid="contact-form-email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-black/12 bg-white px-4 py-3 text-sm text-[#0d0f12] placeholder:text-[#7c8492] focus:border-[#0d0f12] focus:outline-none focus:ring-1 focus:ring-[#0d0f12]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor={subjectId}
                  className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#525866]"
                >
                  Subject
                </label>
                <input
                  id={subjectId}
                  type="text"
                  name="subject"
                  data-testid="contact-form-subject"
                  placeholder="Job opening or website project"
                  className="w-full rounded-xl border border-black/12 bg-white px-4 py-3 text-sm text-[#0d0f12] placeholder:text-[#7c8492] focus:border-[#0d0f12] focus:outline-none focus:ring-1 focus:ring-[#0d0f12]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor={messageId}
                  className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#525866]"
                >
                  Your Message <span className="text-[#0d0f12]">*</span>
                </label>
                <textarea
                  id={messageId}
                  name="message"
                  rows={4}
                  required
                  data-testid="contact-form-message"
                  placeholder="Tell me a little about what you need..."
                  className="w-full resize-none rounded-xl border border-black/12 bg-white px-4 py-3 text-sm text-[#0d0f12] placeholder:text-[#7c8492] focus:border-[#0d0f12] focus:outline-none focus:ring-1 focus:ring-[#0d0f12]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                data-testid="contact-form-submit"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#0d0f12] py-3.5 text-sm font-semibold text-white transition duration-200 hover:bg-[#262a32] disabled:opacity-60 cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="h-4 w-4 transition group-hover:translate-x-0.5" />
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
    <footer className="relative z-20 border-t border-black/10 bg-[#0d0f12] px-5 py-7 text-neutral-300 md:px-10">
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 text-xs">
        <p>© {new Date().getFullYear()} Harshil Patel. All rights reserved.</p>
        <p className="font-mono text-white">Engineered with React &amp; GSAP</p>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section Wrapper                                                            */
/* -------------------------------------------------------------------------- */

function Section({
  id,
  eyebrow,
  className = "",
  children,
}: {
  id: string;
  eyebrow: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`relative z-20 px-5 py-20 md:px-10 md:py-24 ${className}`}>
      <div className="mx-auto max-w-[1320px]">
        <p className="mb-5 font-mono text-xs font-semibold uppercase tracking-widest text-[#525866]">
          {eyebrow}
        </p>
        {children}
      </div>
    </section>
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
  const [activeView, setActiveView] = useState<"preview" | "architecture">("preview");

  useEffect(() => {
    setActiveView("preview");
  }, [project]);

  if (!project) return null;

  const isArchitecture = activeView === "architecture";

  return (
    <Dialog open={!!project} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto border-black/12 bg-white text-[#0d0f12]">
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#0d0f12] px-3 py-1 font-mono text-xs font-bold text-white">
              {project.n} · {project.role}
            </span>
            <span className="font-mono text-xs text-[#525866]">{project.year}</span>
          </div>
          <DialogTitle className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0d0f12] md:text-3xl">
            {project.title}
          </DialogTitle>
          <DialogDescription className="text-sm text-[#525866]">{project.sub}</DialogDescription>
        </DialogHeader>

        <div className="mt-3 space-y-6">
          {/* Preview / System Architecture Switcher */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1 rounded-full border border-black/10 bg-[#f4f5f7] p-1">
                <button
                  type="button"
                  onClick={() => setActiveView("preview")}
                  data-testid="modal-tab-preview"
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    !isArchitecture
                      ? "bg-[#0d0f12] text-white"
                      : "text-[#525866] hover:text-[#0d0f12]"
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" />
                  Live UI Preview
                </button>
                <button
                  type="button"
                  onClick={() => setActiveView("architecture")}
                  data-testid="modal-tab-architecture"
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    isArchitecture
                      ? "bg-[#0d0f12] text-white"
                      : "text-[#525866] hover:text-[#0d0f12]"
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  System Architecture
                </button>
              </div>

              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="modal-open-live-site"
                className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-3.5 py-1.5 font-mono text-xs font-semibold text-[#0d0f12] transition hover:border-[#0d0f12] hover:bg-[#f4f5f7]"
              >
                Open Live Website <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div
              className={`relative aspect-[16/9] overflow-hidden rounded-xl border border-black/10 ${
                isArchitecture ? "bg-white" : "bg-[#f4f5f7]"
              }`}
            >
              <img
                src={isArchitecture ? project.architectureImage : project.image}
                alt={
                  isArchitecture
                    ? `${project.title} System Architecture Diagram`
                    : `${project.title} Live Preview`
                }
                width={1200}
                height={675}
                className={`h-full w-full object-contain ${isArchitecture ? "p-1" : ""}`}
              />
            </div>

            <p className="rounded-lg border border-black/8 bg-[#f4f5f7] px-3.5 py-2.5 text-xs leading-relaxed text-[#525866]">
              <strong className="font-mono uppercase tracking-wider text-[#0d0f12]">
                Architecture:{" "}
              </strong>
              {project.architectureSummary}
            </p>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-[#0d0f12]">About This Project</h4>
            <p className="mt-2 text-sm leading-relaxed text-[#525866]">{project.deepBlurb}</p>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-[#0d0f12]">
              Concepts Used &amp; Where Applied
            </h4>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {project.concepts.map((item, idx) => (
                <div
                  key={item.concept}
                  className="rounded-xl border border-black/10 bg-[#f4f5f7]/70 p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h5 className="font-display text-sm font-bold text-[#0d0f12]">
                      {item.concept}
                    </h5>
                    <span className="shrink-0 font-mono text-[10px] font-bold text-[#525866]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-1.5 inline-block rounded-md border border-black/10 bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-[#0d0f12]">
                    Where: {item.where}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#525866]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-[#0d0f12]">Key Highlights</h4>
            <ul className="mt-3 space-y-2">
              {project.features.map((feat, idx) => (
                <li key={idx} className="flex items-center gap-2.5 text-sm text-[#525866]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0d0f12]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#525866]">
              Technologies Used
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((st) => (
                <span
                  key={st}
                  className="rounded-md border border-black/10 bg-[#f4f5f7] px-3 py-1 font-mono text-xs text-[#0d0f12]"
                >
                  {st}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4 border-t border-black/10 pt-4">
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0d0f12] py-3 text-sm font-semibold text-white transition hover:bg-[#262a32]"
            >
              Open Live Site <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* -------------------------------------------------------------------------- */
/*  Certificate Modal                                                          */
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
      <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto border-black/12 bg-white text-[#0d0f12]">
        <DialogHeader>
          <DialogTitle className="font-display text-xl font-bold text-[#0d0f12]">
            {cert.title}
          </DialogTitle>
          <DialogDescription className="text-xs text-[#525866]">
            Internship completion certificate
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 flex flex-col items-center gap-4">
          <div className="h-[65vh] w-full overflow-hidden rounded-xl border border-black/10 bg-[#f4f5f7]">
            <iframe src={cert.url} title={cert.title} className="h-full w-full border-none" />
          </div>

          <div className="flex items-center gap-3">
            <a
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0d0f12] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#262a32]"
            >
              Open PDF in New Tab <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
