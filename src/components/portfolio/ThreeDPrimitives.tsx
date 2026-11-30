import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Interactive 3D tilt frame powered by GSAP quickTo.
 * Tilts smoothly in 3D space as the pointer moves across it.
 */
export function DepthCard3D({
  children,
  className = "",
  intensity = 8,
  lift = 8,
  "data-testid": testId,
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
  lift?: number;
  "data-testid"?: string;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const outer = outerRef.current;
      const inner = innerRef.current;
      const sheen = sheenRef.current;
      if (!outer || !inner) return;

      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isTouch = window.matchMedia("(pointer: coarse)").matches;
      if (prefersReduced || isTouch) return;

      const rotX = gsap.quickTo(inner, "rotationX", { duration: 0.45, ease: "power3.out" });
      const rotY = gsap.quickTo(inner, "rotationY", { duration: 0.45, ease: "power3.out" });
      const posZ = gsap.quickTo(inner, "z", { duration: 0.45, ease: "power3.out" });
      const posY = gsap.quickTo(inner, "y", { duration: 0.45, ease: "power3.out" });

      const onMove = (e: MouseEvent) => {
        const rect = outer.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;

        rotX((0.5 - py) * intensity * 2);
        rotY((px - 0.5) * intensity * 2);
        posZ(lift);
        posY(-4);

        if (sheen) {
          sheen.style.opacity = "1";
          sheen.style.background = `radial-gradient(380px circle at ${px * 100}% ${py * 100}%, rgba(13, 15, 18, 0.06), transparent 65%)`;
        }
      };

      const onLeave = () => {
        rotX(0);
        rotY(0);
        posZ(0);
        posY(0);
        if (sheen) sheen.style.opacity = "0";
      };

      outer.addEventListener("mousemove", onMove);
      outer.addEventListener("mouseleave", onLeave);

      return () => {
        outer.removeEventListener("mousemove", onMove);
        outer.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: outerRef, dependencies: [intensity, lift] },
  );

  return (
    <div ref={outerRef} data-testid={testId} style={{ perspective: "1100px" }} className="h-full">
      <div
        ref={innerRef}
        style={{ transformStyle: "preserve-3d" }}
        className={`relative h-full transition-shadow duration-300 ${className}`}
      >
        <div
          ref={sheenRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300"
        />
        {children}
      </div>
    </div>
  );
}

/**
 * Subtle GSAP magnetic pull for primary buttons.
 */
export function MagneticWrap({
  children,
  strength = 0.22,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = wrapRef.current;
      if (!el) return;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isTouch = window.matchMedia("(pointer: coarse)").matches;
      if (prefersReduced || isTouch) return;

      const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });

      const onMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        xTo((e.clientX - (rect.left + rect.width / 2)) * strength);
        yTo((e.clientY - (rect.top + rect.height / 2)) * strength);
      };

      const onLeave = () => {
        xTo(0);
        yTo(0);
      };

      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);

      return () => {
        el.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: wrapRef, dependencies: [strength] },
  );

  return (
    <div ref={wrapRef} className={`inline-block ${className}`}>
      {children}
    </div>
  );
}

/**
 * Top scroll progress rail in crisp Forest Green.
 */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const bar = barRef.current;
    if (!bar) return;

    gsap.to(bar, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.15,
      },
    });
  });

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] bg-black/5"
    >
      <div
        ref={barRef}
        style={{ transform: "scaleX(0)", transformOrigin: "left center" }}
        className="h-full w-full bg-[#0d0f12]"
      />
    </div>
  );
}
