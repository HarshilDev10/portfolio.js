import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Eye } from "lucide-react";
import { PROJECTS, type Project } from "./data";
import { DepthCard3D } from "./ThreeDPrimitives";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Desktop: GSAP ScrollTrigger Pinned 3D Project Deck.
 * Mobile/Tablet: Clean vertical 3D depth cards.
 */
export function PinnedProjects3D({ onSelectProject }: { onSelectProject: (p: Project) => void }) {
  const desktopPinRef = useRef<HTMLDivElement>(null);
  const stageTiltRef = useRef<HTMLDivElement>(null);
  const mobileListRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = PROJECTS[activeIndex];

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      const mm = gsap.matchMedia();

      // Desktop pinned 3D deck
      mm.add("(min-width: 1024px)", () => {
        const container = desktopPinRef.current;
        if (!container) return;

        const cards = gsap.utils.toArray<HTMLElement>(".deck-card-3d", container);
        if (cards.length < 3) return;

        // Set initial 3D stack positions
        gsap.set(cards[0], { x: 0, y: 0, z: 0, rotationY: 0, rotationX: 0, scale: 1, opacity: 1 });
        gsap.set(cards[1], {
          x: 90,
          y: 28,
          z: -160,
          rotationY: -20,
          rotationX: 6,
          scale: 0.9,
          opacity: 0,
        });
        gsap.set(cards[2], {
          x: 110,
          y: 40,
          z: -240,
          rotationY: -24,
          rotationX: 8,
          scale: 0.84,
          opacity: 0,
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: "top 80px",
            end: "+=1900",
            pin: true,
            scrub: 0.65,
            anticipatePin: 1,
            onUpdate: (self) => {
              const p = self.progress;
              const next = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
              setActiveIndex((prev) => (prev === next ? prev : next));
            },
          },
        });

        triggerRef.current = tl.scrollTrigger || null;

        // Transition 1 -> 2 in 3D space
        tl.to(
          cards[0],
          {
            x: -80,
            y: -24,
            z: -220,
            rotationY: 20,
            rotationX: -8,
            scale: 0.86,
            opacity: 0,
            duration: 1,
            ease: "power2.inOut",
          },
          0.1,
        ).to(
          cards[1],
          {
            x: 0,
            y: 0,
            z: 0,
            rotationY: 0,
            rotationX: 0,
            scale: 1,
            opacity: 1,
            duration: 1,
            ease: "power2.inOut",
          },
          0.1,
        );

        // Transition 2 -> 3 in 3D space
        tl.to(
          cards[1],
          {
            x: -80,
            y: -24,
            z: -220,
            rotationY: 20,
            rotationX: -8,
            scale: 0.86,
            opacity: 0,
            duration: 1,
            ease: "power2.inOut",
          },
          1.3,
        ).to(
          cards[2],
          {
            x: 0,
            y: 0,
            z: 0,
            rotationY: 0,
            rotationX: 0,
            scale: 1,
            opacity: 1,
            duration: 1,
            ease: "power2.inOut",
          },
          1.3,
        );

        // Subtle interactive mouse tilt on the 3D deck container
        const stage = stageTiltRef.current;
        if (stage) {
          const rX = gsap.quickTo(stage, "rotationX", { duration: 0.5, ease: "power3.out" });
          const rY = gsap.quickTo(stage, "rotationY", { duration: 0.5, ease: "power3.out" });

          const onMove = (e: MouseEvent) => {
            const rect = stage.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width;
            const py = (e.clientY - rect.top) / rect.height;
            rX((0.5 - py) * 9);
            rY((px - 0.5) * 12);
          };
          const onLeave = () => {
            rX(0);
            rY(0);
          };
          stage.addEventListener("mousemove", onMove);
          stage.addEventListener("mouseleave", onLeave);

          return () => {
            stage.removeEventListener("mousemove", onMove);
            stage.removeEventListener("mouseleave", onLeave);
          };
        }
      });

      // Mobile/tablet clean scroll reveal
      mm.add("(max-width: 1023px)", () => {
        const list = mobileListRef.current;
        if (!list) return;
        gsap.from(".mobile-project-card", {
          y: 28,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: list,
            start: "top 82%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: desktopPinRef },
  );

  const jumpToProject = (idx: number) => {
    const st = triggerRef.current;
    if (!st) {
      setActiveIndex(idx);
      return;
    }
    const targets = [0.05, 0.52, 0.95];
    const scrollTarget = st.start + (st.end - st.start) * targets[idx];
    window.scrollTo({ top: scrollTarget, behavior: "smooth" });
  };

  return (
    <section id="work" className="relative z-20 border-t border-black/10 bg-[#f4f5f7]">
      {/* Desktop Pinned 3D Scroll Showcase */}
      <div
        ref={desktopPinRef}
        className="mx-auto hidden min-h-[calc(100svh-80px)] max-w-[1320px] flex-col justify-center px-10 py-14 lg:flex"
      >
        <div className="mb-8 flex items-end justify-between border-b border-black/10 pb-5">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#525866]">
              My Work
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#0d0f12]">
              Featured Projects
            </h2>
          </div>

          {/* Interactive Step Tabs */}
          <div className="flex items-center gap-2">
            {PROJECTS.map((proj, idx) => (
              <button
                key={proj.n}
                type="button"
                onClick={() => jumpToProject(idx)}
                className={`rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition cursor-pointer ${
                  activeIndex === idx
                    ? "bg-[#0d0f12] text-white"
                    : "border border-black/12 bg-white text-[#525866] hover:border-black/30 hover:text-[#0d0f12]"
                }`}
              >
                {proj.n} · {proj.title.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-12 items-center gap-12">
          {/* Left Pinned Details */}
          <div className="col-span-5 space-y-6">
            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="rounded-full bg-[#0d0f12] px-3 py-1 font-semibold text-white">
                {activeProject.n} / 03
              </span>
              <span className="text-[#525866]">{activeProject.role}</span>
              <span className="text-[#525866]">· {activeProject.year}</span>
            </div>

            <div>
              <h3 className="font-display text-4xl font-bold tracking-tight text-[#0d0f12]">
                {activeProject.title}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-[#525866]">{activeProject.sub}</p>
            </div>

            <p className="text-base leading-relaxed text-[#525866]">{activeProject.blurb}</p>

            <div className="flex flex-wrap gap-2">
              {activeProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-black/10 bg-white px-3 py-1 font-mono text-xs text-[#0d0f12]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onSelectProject(activeProject)}
                data-testid={`project-inspect-${activeIndex}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#0d0f12] px-6 py-3 text-xs font-semibold text-white transition hover:bg-[#262a32] cursor-pointer"
              >
                <Eye className="h-4 w-4" /> View Details
              </button>
              <a
                href={activeProject.href}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={`project-demo-${activeIndex}`}
                className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-6 py-3 text-xs font-semibold text-[#0d0f12] transition hover:border-[#0d0f12]"
              >
                Visit Site <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right 3D Stacked Deck Stage */}
          <div
            ref={stageTiltRef}
            className="col-span-7 relative h-[430px]"
            style={{ perspective: "1400px", transformStyle: "preserve-3d" }}
          >
            {PROJECTS.map((project, i) => (
              <div
                key={project.n}
                data-testid={`project-card-${i}`}
                style={{
                  transformStyle: "preserve-3d",
                  pointerEvents: activeIndex === i ? "auto" : "none",
                }}
                className="deck-card-3d absolute inset-0 flex flex-col overflow-hidden rounded-2xl border border-black/12 bg-white shadow-2xl"
              >
                <div className="relative flex-1 overflow-hidden bg-[#f4f5f7]">
                  <img
                    src={project.image}
                    alt={`${project.title} Preview`}
                    width={1000}
                    height={625}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex shrink-0 items-center justify-between border-t border-black/10 bg-white px-6 py-4">
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#525866]">
                      {project.n} · {project.year}
                    </span>
                    <p className="font-display text-lg font-bold text-[#0d0f12]">{project.title}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="rounded-full bg-[#0d0f12] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#262a32] cursor-pointer"
                  >
                    Open Project
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Clean Stacked Layout */}
      <div ref={mobileListRef} className="mx-auto max-w-[1320px] px-5 py-16 lg:hidden">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#525866]">
          My Work
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0d0f12]">
          Featured Projects
        </h2>
        <p className="mt-2 text-sm text-[#525866]">
          Production websites and full-stack web applications I engineered and deployed.
        </p>

        <div className="mt-8 space-y-6">
          {PROJECTS.map((project) => (
            <div key={project.n} className="mobile-project-card">
              <DepthCard3D
                intensity={6}
                lift={6}
                className="swiss-panel overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[16/10] bg-[#eaecef]">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 font-mono text-xs font-semibold text-[#0d0f12]">
                    {project.year}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between font-mono text-xs text-[#525866]">
                    <span>{project.n}</span>
                    <span className="font-semibold text-[#0d0f12]">{project.role}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#0d0f12]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#525866]">{project.blurb}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-black/10 bg-[#f4f5f7] px-2.5 py-1 font-mono text-[11px] text-[#0d0f12]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center gap-2.5 border-t border-black/10 pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0d0f12] py-2.5 text-xs font-semibold text-white cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" /> View Details
                    </button>
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="grid h-10 w-10 place-items-center rounded-full border border-black/15 bg-[#f4f5f7] text-[#0d0f12]"
                      aria-label={`Visit ${project.title}`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </DepthCard3D>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
