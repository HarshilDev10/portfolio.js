import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MapPin, Sparkles } from "lucide-react";
import { harshilPortrait } from "./data";

/**
 * Interactive 3D Portrait Frame for the Hero section.
 * Pure monochrome black, white, and cool grey depth framing around Harshil's studio portrait.
 */
export function Hero3DStage({ ready = true }: { ready?: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const cubeRef = useRef<HTMLDivElement>(null);
  const badgeTopRef = useRef<HTMLDivElement>(null);
  const badgeBottomRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const stage = stageRef.current;
      const rig = rigRef.current;
      const cube = cubeRef.current;
      const badgeTop = badgeTopRef.current;
      const badgeBottom = badgeBottomRef.current;
      const sheen = sheenRef.current;
      if (!stage || !rig) return;

      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!prefersReduced && ready) {
        gsap.fromTo(
          rig,
          {
            opacity: 0,
            y: 36,
            z: -70,
            rotationX: 10,
            rotationY: -14,
          },
          {
            opacity: 1,
            y: 0,
            z: 0,
            rotationX: 3,
            rotationY: -6,
            duration: 0.95,
            delay: 0.12,
            ease: "power3.out",
          },
        );
      }

      if (cube && !prefersReduced) {
        gsap.to(cube, {
          rotationX: 360,
          rotationY: 360,
          duration: 15,
          repeat: -1,
          ease: "none",
        });
      }

      if (badgeTop && !prefersReduced) {
        gsap.to(badgeTop, {
          y: -7,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      if (badgeBottom && !prefersReduced) {
        gsap.to(badgeBottom, {
          y: 7,
          duration: 3.1,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 0.35,
        });
      }

      const isTouch = window.matchMedia("(pointer: coarse)").matches;
      if (prefersReduced || isTouch) return;

      const rotX = gsap.quickTo(rig, "rotationX", { duration: 0.55, ease: "power3.out" });
      const rotY = gsap.quickTo(rig, "rotationY", { duration: 0.55, ease: "power3.out" });
      const shiftX = gsap.quickTo(rig, "x", { duration: 0.55, ease: "power3.out" });
      const shiftY = gsap.quickTo(rig, "y", { duration: 0.55, ease: "power3.out" });

      gsap.set(rig, { rotationX: 3, rotationY: -6 });

      const onMove = (e: MouseEvent) => {
        const rect = stage.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;

        rotX((0.5 - py) * 14);
        rotY((px - 0.5) * 18);
        shiftX((px - 0.5) * 8);
        shiftY((py - 0.5) * 8);

        if (sheen) {
          sheen.style.opacity = "1";
          sheen.style.background = `radial-gradient(360px circle at ${px * 100}% ${py * 100}%, rgba(255, 255, 255, 0.25), transparent 65%)`;
        }
      };

      const onLeave = () => {
        rotX(3);
        rotY(-6);
        shiftX(0);
        shiftY(0);
        if (sheen) sheen.style.opacity = "0";
      };

      stage.addEventListener("mousemove", onMove);
      stage.addEventListener("mouseleave", onLeave);

      return () => {
        stage.removeEventListener("mousemove", onMove);
        stage.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: stageRef, dependencies: [ready] },
  );

  return (
    <div
      ref={stageRef}
      className="relative flex w-full items-center justify-center py-6 md:py-8"
      style={{ perspective: "1300px" }}
    >
      <div
        ref={rigRef}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-full max-w-[430px]"
      >
        {/* Back Depth Layer: Jet Black Architectural Offset Block */}
        <div
          aria-hidden
          style={{ transform: "translateZ(-34px) translate(16px, 16px)" }}
          className="pointer-events-none absolute inset-0 rounded-2xl bg-[#0d0f12]"
        />

        {/* Subtle Hairline Frame Behind */}
        <div
          aria-hidden
          style={{ transform: "translateZ(-18px) translate(-12px, -12px)" }}
          className="pointer-events-none absolute inset-0 rounded-2xl border border-black/15"
        />

        {/* Middle Layer: Studio Portrait */}
        <div
          style={{ transform: "translateZ(0px)" }}
          className="swiss-panel relative overflow-hidden rounded-2xl bg-[#eaecef]"
        >
          <div
            ref={sheenRef}
            aria-hidden
            className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300"
          />
          <div className="aspect-[4/4.35] w-full overflow-hidden">
            <img
              src={harshilPortrait}
              alt="Harshil Patel — Frontend Developer"
              width={860}
              height={935}
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="flex items-center justify-between border-t border-black/10 bg-white px-5 py-3.5">
            <div>
              <p className="font-display text-sm font-bold text-[#0d0f12]">Harshil Patel</p>
              <p className="flex items-center gap-1 text-xs text-[#525866]">
                <MapPin className="h-3 w-3 text-[#0d0f12]" /> Pune, India
              </p>
            </div>
            <span className="rounded-full border border-black/10 bg-[#f4f5f7] px-3 py-1 font-mono text-[11px] font-semibold text-[#0d0f12]">
              Frontend Developer
            </span>
          </div>
        </div>

        {/* Floating Top-Right 3D Rotating Cube Badge */}
        <div
          ref={badgeTopRef}
          aria-hidden
          style={{ transform: "translateZ(48px)", transformStyle: "preserve-3d" }}
          className="pointer-events-none absolute -right-5 -top-5 hidden sm:flex items-center gap-3 rounded-xl border border-black/12 bg-white px-3.5 py-2.5 shadow-xl"
        >
          <div className="relative h-7 w-7" style={{ perspective: "400px" }}>
            <div
              ref={cubeRef}
              style={{ transformStyle: "preserve-3d" }}
              className="relative h-full w-full"
            >
              <CubeFace transform="translateZ(12px)" />
              <CubeFace transform="rotateY(180deg) translateZ(12px)" />
              <CubeFace transform="rotateY(90deg) translateZ(12px)" />
              <CubeFace transform="rotateY(-90deg) translateZ(12px)" />
              <CubeFace transform="rotateX(90deg) translateZ(12px)" />
              <CubeFace transform="rotateX(-90deg) translateZ(12px)" />
            </div>
          </div>
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#525866]">
              React &amp; JS
            </p>
            <p className="text-xs font-semibold text-[#0d0f12]">Developer</p>
          </div>
        </div>

        {/* Floating Bottom-Left 3D Tag */}
        <div
          ref={badgeBottomRef}
          style={{ transform: "translateZ(42px)" }}
          className="pointer-events-none absolute bottom-24 -left-10 hidden sm:flex items-center gap-2.5 rounded-xl border border-black/10 bg-[#0d0f12] px-4 py-2.5 text-white shadow-xl"
        >
          <Sparkles className="h-4 w-4 text-neutral-300" />
          <div>
            <p className="text-xs font-semibold">2 Internships · 8.38 CGPA</p>
            <p className="text-[11px] text-neutral-400">Open for Work</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CubeFace({ transform }: { transform: string }) {
  return (
    <div
      style={{ transform }}
      className="absolute inset-0 rounded-[3px] border border-[#0d0f12] bg-[#0d0f12]/10"
    />
  );
}
