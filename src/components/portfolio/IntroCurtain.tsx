import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const LEAD_TEXT = "Welcome to the world of a ";
const ACCENT_WORD = "developer.";
const FULL_TEXT = LEAD_TEXT + ACCENT_WORD;

/**
 * Pure monochrome two-layer 3D split curtain loader.
 * Smooth 60fps GSAP typing (zero React re-renders per frame) followed by
 * a crisp vertical seam line and dual-layer charcoal/silver curtain reveal.
 */
export function IntroCurtain({
  onRevealStart,
  onComplete,
}: {
  onRevealStart?: () => void;
  onComplete?: () => void;
}) {
  const [dismissed, setDismissed] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const leftBgRef = useRef<HTMLDivElement>(null);
  const rightBgRef = useRef<HTMLDivElement>(null);
  const leftWipeRef = useRef<HTMLDivElement>(null);
  const rightWipeRef = useRef<HTMLDivElement>(null);
  const seamLineRef = useRef<HTMLDivElement>(null);
  const headerBarRef = useRef<HTMLDivElement>(null);
  const footerBarRef = useRef<HTMLDivElement>(null);
  const centerBoxRef = useRef<HTMLDivElement>(null);
  const leadSpanRef = useRef<HTMLSpanElement>(null);
  const accentSpanRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const percentTextRef = useRef<HTMLSpanElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (dismissed) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [dismissed]);

  const finishIntro = () => {
    setDismissed(true);
    document.body.style.overflow = "";
    onComplete?.();
  };

  const handleSkip = () => {
    if (dismissed) return;
    tlRef.current?.kill();
    onRevealStart?.();

    const left = leftBgRef.current;
    const right = rightBgRef.current;
    const leftW = leftWipeRef.current;
    const rightW = rightWipeRef.current;
    const center = centerBoxRef.current;
    const header = headerBarRef.current;
    const footer = footerBarRef.current;
    const seam = seamLineRef.current;

    if (!left || !right) {
      finishIntro();
      return;
    }

    const skipTl = gsap.timeline({ onComplete: finishIntro });
    skipTl
      .to([center, header, footer, seam], {
        opacity: 0,
        duration: 0.18,
        ease: "power2.out",
      })
      .to(
        [left, leftW],
        { xPercent: -105, duration: 0.5, stagger: 0.04, ease: "power4.inOut" },
        0.05,
      )
      .to(
        [right, rightW],
        { xPercent: 105, duration: 0.5, stagger: 0.04, ease: "power4.inOut" },
        0.05,
      );
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !dismissed) {
        handleSkip();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dismissed]);

  useGSAP(
    () => {
      const root = rootRef.current;
      const left = leftBgRef.current;
      const right = rightBgRef.current;
      const leftW = leftWipeRef.current;
      const rightW = rightWipeRef.current;
      const seam = seamLineRef.current;
      const center = centerBoxRef.current;
      const header = headerBarRef.current;
      const footer = footerBarRef.current;
      const cursor = cursorRef.current;

      if (!root || !left || !right || !center) return;

      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) {
        onRevealStart?.();
        finishIntro();
        return;
      }

      if (cursor) {
        gsap.to(cursor, {
          opacity: 0,
          duration: 0.45,
          repeat: -1,
          yoyo: true,
          ease: "steps(1)",
        });
      }

      const state = { chars: 0, progress: 0 };
      const tl = gsap.timeline({ onComplete: finishIntro });
      tlRef.current = tl;

      tl.from([header, footer, center], {
        opacity: 0,
        y: 12,
        duration: 0.35,
        stagger: 0.05,
        ease: "power2.out",
      });

      tl.to(
        state,
        {
          chars: FULL_TEXT.length,
          progress: 100,
          duration: 1.45,
          ease: "none",
          onUpdate: () => {
            const count = Math.round(state.chars);
            const leadCount = Math.min(count, LEAD_TEXT.length);
            const accentCount = Math.max(0, count - LEAD_TEXT.length);

            if (leadSpanRef.current) {
              leadSpanRef.current.textContent = LEAD_TEXT.slice(0, leadCount);
            }
            if (accentSpanRef.current) {
              accentSpanRef.current.textContent = ACCENT_WORD.slice(0, accentCount);
            }
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${state.progress / 100})`;
            }
            if (percentTextRef.current) {
              percentTextRef.current.textContent = `${String(Math.round(state.progress)).padStart(3, "0")}%`;
            }
          },
        },
        "-=0.1",
      );

      if (seam) {
        tl.to(seam, {
          scaleY: 1,
          duration: 0.35,
          ease: "power3.inOut",
        });
      }

      tl.to({}, { duration: 0.22 });

      tl.to([center, header, footer], {
        opacity: 0,
        y: -18,
        duration: 0.3,
        ease: "power3.in",
        onStart: () => {
          onRevealStart?.();
        },
      });

      tl.to(seam, { opacity: 0, duration: 0.15 }, "-=0.05")
        .to(
          left,
          {
            xPercent: -102,
            rotationY: -5,
            transformOrigin: "left center",
            duration: 0.85,
            ease: "power4.inOut",
          },
          "<",
        )
        .to(
          right,
          {
            xPercent: 102,
            rotationY: 5,
            transformOrigin: "right center",
            duration: 0.85,
            ease: "power4.inOut",
          },
          "<",
        )
        .to(
          leftW,
          {
            xPercent: -104,
            duration: 0.85,
            ease: "power4.inOut",
          },
          "<+0.07",
        )
        .to(
          rightW,
          {
            xPercent: 104,
            duration: 0.85,
            ease: "power4.inOut",
          },
          "<",
        );
    },
    { scope: rootRef },
  );

  if (dismissed) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      style={{ perspective: "1400px" }}
      className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden"
    >
      {/* Trailing Cool Grey Wipe Layers */}
      <div ref={leftWipeRef} aria-hidden className="absolute inset-y-0 left-0 w-1/2 bg-[#d5d8de]" />
      <div
        ref={rightWipeRef}
        aria-hidden
        className="absolute inset-y-0 right-0 w-1/2 bg-[#d5d8de]"
      />

      {/* Primary Matte Black Split Curtains */}
      <div
        ref={leftBgRef}
        className="absolute inset-y-0 left-0 w-1/2 border-r border-white/10 bg-[#0d0f12]"
      >
        <div aria-hidden className="absolute inset-y-0 left-1/2 w-px bg-white/[0.05]" />
      </div>
      <div
        ref={rightBgRef}
        className="absolute inset-y-0 right-0 w-1/2 border-l border-white/10 bg-[#0d0f12]"
      >
        <div aria-hidden className="absolute inset-y-0 right-1/2 w-px bg-white/[0.05]" />
      </div>

      {/* Center Vertical White Split Line */}
      <div
        ref={seamLineRef}
        aria-hidden
        style={{ transform: "scaleY(0)", transformOrigin: "center center" }}
        className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-[2px] -translate-x-1/2 bg-white"
      />

      {/* Top Architectural Header Strip */}
      <div
        ref={headerBarRef}
        className="relative z-20 flex items-center justify-between px-6 py-6 md:px-12"
      >
        <div className="flex items-center gap-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-white font-display text-xs font-bold text-[#0d0f12]">
            H
          </span>
          <span className="font-mono text-xs uppercase tracking-wider text-neutral-300">
            Harshil Patel
          </span>
        </div>
        <span className="font-mono text-xs text-neutral-400">PORTFOLIO / 2026</span>
      </div>

      {/* Center Typing Stage */}
      <div
        ref={centerBoxRef}
        className="relative z-20 mx-auto flex w-full max-w-4xl flex-col items-start px-6 md:px-12"
      >
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
          00 / Welcome
        </p>

        <h2 className="min-h-[2.6em] font-display text-3xl font-bold leading-[1.15] tracking-tight text-white sm:min-h-[1.3em] sm:text-5xl md:text-6xl">
          <span ref={leadSpanRef} />
          <span ref={accentSpanRef} className="text-neutral-400" />
          <span
            ref={cursorRef}
            aria-hidden
            className="ml-1 inline-block h-[0.88em] w-[4px] translate-y-[0.08em] bg-white"
          />
        </h2>

        {/* Sleek Hairline Progress */}
        <div className="mt-10 w-full">
          <div className="h-[2px] w-full overflow-hidden bg-white/15">
            <div
              ref={progressBarRef}
              style={{ transform: "scaleX(0)", transformOrigin: "left center" }}
              className="h-full w-full bg-white"
            />
          </div>
          <div className="mt-3 flex items-center justify-between font-mono text-xs text-neutral-400">
            <span>Loading portfolio</span>
            <span ref={percentTextRef} className="text-white">
              000%
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Bar + Skip */}
      <div
        ref={footerBarRef}
        className="relative z-20 flex items-center justify-between px-6 py-6 md:px-12"
      >
        <span className="font-mono text-xs text-neutral-500">Pune, Maharashtra · India</span>
        <button
          type="button"
          onClick={handleSkip}
          className="rounded-full border border-white/20 px-4 py-1.5 font-mono text-xs text-neutral-200 transition hover:border-white hover:text-white cursor-pointer"
        >
          Skip →
        </button>
      </div>
    </div>
  );
}
