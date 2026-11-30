import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Volume2, VolumeX } from "lucide-react";
import {
  isIntroAudioRunning,
  playCurtainSound,
  playKeystrokeSound,
  preloadKeystrokes,
  unlockIntroAudio,
} from "./introAudio";

const LEAD_TEXT = "Welcome to the world of a ";
const ACCENT_WORD = "developer";
const TAIL_TEXT = ".";
const FULL_TEXT = LEAD_TEXT + ACCENT_WORD + TAIL_TEXT;

/**
 * Pure monochrome two-layer 3D split curtain loader.
 * Waits briefly for the keystroke audio buffer to decode so letter 1 and
 * keystroke 1 fire together in exact 1-to-1 sync.
 */
export function IntroCurtain({
  onRevealStart,
  onComplete,
}: {
  onRevealStart?: () => void;
  onComplete?: () => void;
}) {
  const [dismissed, setDismissed] = useState(false);
  const [audioBufferReady, setAudioBufferReady] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [audioUnlocked, setAudioUnlocked] = useState(false);

  const soundEnabledRef = useRef(true);
  soundEnabledRef.current = soundEnabled;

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
  const tailSpanRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const percentTextRef = useRef<HTMLSpanElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  // Preload & decode audio before starting typing (max 250ms wait so page never hangs)
  useEffect(() => {
    if (dismissed) return;
    let cancelled = false;

    const tryUnlock = async () => {
      if (!soundEnabledRef.current) return;
      const ok = await unlockIntroAudio();
      if (ok && !cancelled) setAudioUnlocked(true);
    };

    const fallbackTimer = window.setTimeout(() => {
      if (!cancelled) setAudioBufferReady(true);
    }, 250);

    preloadKeystrokes().finally(() => {
      window.clearTimeout(fallbackTimer);
      if (!cancelled) setAudioBufferReady(true);
    });
    tryUnlock();

    const onGesture = () => {
      tryUnlock();
    };
    window.addEventListener("pointerdown", onGesture, { passive: true });
    window.addEventListener("keydown", onGesture, { passive: true });
    window.addEventListener("touchstart", onGesture, { passive: true });

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
      window.removeEventListener("pointerdown", onGesture);
      window.removeEventListener("keydown", onGesture);
      window.removeEventListener("touchstart", onGesture);
    };
  }, [dismissed]);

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

  const toggleSound = async () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEnabledRef.current = next;
    if (next) {
      const ok = await unlockIntroAudio();
      setAudioUnlocked(ok);
      if (ok) playKeystrokeSound(false, true);
    }
  };

  const handleSkip = async () => {
    if (dismissed) return;
    tlRef.current?.kill();
    onRevealStart?.();

    if (soundEnabledRef.current) {
      await unlockIntroAudio();
      playCurtainSound(0.55);
    }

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

      if (!audioBufferReady) return;

      if (cursor) {
        gsap.to(cursor, {
          opacity: 0,
          duration: 0.45,
          repeat: -1,
          yoyo: true,
          ease: "steps(1)",
        });
      }

      const tl = gsap.timeline({ onComplete: finishIntro });
      tlRef.current = tl;

      tl.from([header, footer, center], {
        opacity: 0,
        y: 10,
        duration: 0.22,
        ease: "power2.out",
      });

      // Start typing right after UI fade-in so sound and letter 1 start together
      let typingTime = 0.24;
      for (let i = 1; i <= FULL_TEXT.length; i++) {
        const ch = FULL_TEXT[i - 1];
        const isSpace = ch === " ";
        const isDot = ch === ".";
        const step = isSpace ? 0.085 : isDot ? 0.075 : 0.045 + ((i * 7) % 5) * 0.004;

        tl.call(
          () => {
            const leadCount = Math.min(i, LEAD_TEXT.length);
            const accentEnd = LEAD_TEXT.length + ACCENT_WORD.length;
            const accentCount = Math.max(0, Math.min(i, accentEnd) - LEAD_TEXT.length);
            const tailCount = Math.max(0, i - accentEnd);

            if (leadSpanRef.current) {
              leadSpanRef.current.textContent = LEAD_TEXT.slice(0, leadCount);
            }
            if (accentSpanRef.current) {
              accentSpanRef.current.textContent = ACCENT_WORD.slice(0, accentCount);
            }
            if (tailSpanRef.current) {
              tailSpanRef.current.textContent = TAIL_TEXT.slice(0, tailCount);
            }
            const pct = Math.round((i / FULL_TEXT.length) * 100);
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${pct / 100})`;
            }
            if (percentTextRef.current) {
              percentTextRef.current.textContent = `${String(pct).padStart(3, "0")}%`;
            }

            if (soundEnabledRef.current && isIntroAudioRunning()) {
              playKeystrokeSound(isSpace, i > LEAD_TEXT.length);
            }
          },
          [],
          typingTime,
        );

        typingTime += step;
      }

      if (seam) {
        tl.to(
          seam,
          {
            scaleY: 1,
            duration: 0.35,
            ease: "power3.inOut",
          },
          typingTime + 0.08,
        );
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
            onStart: () => {
              if (soundEnabledRef.current && isIntroAudioRunning()) {
                playCurtainSound(0.85);
              }
            },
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
    { scope: rootRef, dependencies: [audioBufferReady] },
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
          <span
            ref={accentSpanRef}
            style={{ fontFamily: '"Dancing Script", cursive' }}
            className="text-[1.16em] font-bold italic tracking-normal text-neutral-300"
          />
          <span ref={tailSpanRef} />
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

      {/* Bottom Bar + Sound Toggle & Skip */}
      <div
        ref={footerBarRef}
        className="relative z-20 flex items-center justify-between gap-4 px-6 py-6 md:px-12"
      >
        <span className="font-mono text-xs text-neutral-500">Pune, Maharashtra · India</span>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleSound}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 font-mono text-xs text-neutral-200 transition hover:border-white hover:text-white cursor-pointer"
            aria-label={soundEnabled ? "Mute intro sound" : "Enable intro sound"}
          >
            {soundEnabled ? (
              <>
                <Volume2 className="h-3.5 w-3.5" />
                <span>{audioUnlocked ? "Sound On" : "Tap for Sound"}</span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5 text-neutral-400" />
                <span className="text-neutral-400">Muted</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleSkip}
            className="rounded-full border border-white/20 px-4 py-1.5 font-mono text-xs text-neutral-200 transition hover:border-white hover:text-white cursor-pointer"
          >
            Skip →
          </button>
        </div>
      </div>
    </div>
  );
}
