"use client";

import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

interface HeroSlide {
  src: string;
  caption: string;
  alt: string;
}

const HERO_SLIDES: readonly HeroSlide[] = [
  {
    src: "/images/hero/hero-1.jpg",
    caption: "Pre-Filter Housing Flush & Spun Service",
    alt: "Aqua All Care technician servicing an external 10-inch pre-filter housing beside a wall-mounted RO water purifier in a Mumbai kitchen",
  },
  {
    src: "/images/hero/hero-2.jpg",
    caption: "Pre- & Post-Service Digital TDS Check",
    alt: "Aqua All Care technician checking purified RO water quality with a handheld digital TDS meter in Mumbai",
  },
  {
    src: "/images/hero/hero-3.jpg",
    caption: "Genuine QR-Verified Filter Replacement",
    alt: "Certified technician installing a factory-sealed QR-verified inline filter cartridge inside a modern wall-mounted RO purifier in Mumbai",
  },
  {
    src: "/images/hero/hero-4.jpg",
    caption: "Complete Multi-Stage RO Filter Overhaul",
    alt: "Aqua All Care technician inspecting dual inline sediment and carbon RO stages with digital TDS meter and calibrated tool roll",
  },
  {
    src: "/images/hero/hero-5.jpg",
    caption: "Commercial Cooler & Dispenser RO Service",
    alt: "Technician servicing a stainless-steel commercial water cooler and multi-stage RO filtration unit in a Mumbai workplace",
  },
  {
    src: "/images/hero/hero-6.jpg",
    caption: "Booster Pump, SMPS & Electrical Check",
    alt: "Certified RO specialist testing a 24V high-pressure booster pump and solenoid wiring inside a wall-mounted purifier",
  },
  {
    src: "/images/hero/hero-7.jpg",
    caption: "80 GPD Membrane & Post-Carbon Service",
    alt: "Aqua All Care Mumbai technician fitting a genuine inline RO membrane cartridge on a domestic wall-mounted water purifier",
  },
  {
    src: "/images/hero/hero-8.jpg",
    caption: "Commercial 50 LPH RO Plant Maintenance",
    alt: "Water technician calibrating pressure gauges and flow controls on a 50 LPH commercial stainless-steel RO plant in Mumbai",
  },
  {
    src: "/images/hero/hero-9.jpg",
    caption: "Under-Sink & Modular Kitchen RO Service",
    alt: "Technician connecting food-grade RO tubing and hydro-pneumatic tank inside a modular under-sink kitchen cabinet in Mumbai",
  },
] as const;

const SLIDE_INTERVAL_MS = 3500;
const TRANSITION_MS = 700;

interface SlideTransition {
  from: number;
  to: number;
  dir: 1 | -1;
  sliding: boolean;
}

function subscribeReducedMotion(listener: () => void) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", listener);
  return () => mq.removeEventListener("change", listener);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function HeroImageSlider() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const [current, setCurrent] = useState(0);
  const [transition, setTransition] = useState<SlideTransition | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [interactionNonce, setInteractionNonce] = useState(0);
  const [userAnnouncement, setUserAnnouncement] = useState("");

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const displayIndex = transition ? transition.to : current;
  const activeSlide = HERO_SLIDES[displayIndex];
  const nextUpcomingIndex = (displayIndex + 1) % HERO_SLIDES.length;

  const navigateTo = useCallback(
    (targetIdx: number, dir: 1 | -1 = 1, announce = false) => {
      const len = HERO_SLIDES.length;
      const normalized = ((targetIdx % len) + len) % len;
      const fromIndex = transition ? transition.to : current;

      if (normalized === fromIndex) return;

      if (announce) {
        setUserAnnouncement(
          `Slide ${normalized + 1} of ${len}: ${HERO_SLIDES[normalized].caption}`
        );
      }
      setInteractionNonce((n) => n + 1);

      if (prefersReducedMotion) {
        setTransition(null);
        setCurrent(normalized);
        return;
      }

      setTransition({
        from: fromIndex,
        to: normalized,
        dir,
        sliding: false,
      });
    },
    [current, prefersReducedMotion, transition]
  );

  // Trigger two animation frames so the incoming offscreen transform commits before animating.
  useEffect(() => {
    if (!transition || transition.sliding) return;

    let innerRaf = 0;
    const outerRaf = window.requestAnimationFrame(() => {
      innerRaf = window.requestAnimationFrame(() => {
        setTransition((prev) =>
          prev && !prev.sliding ? { ...prev, sliding: true } : prev
        );
      });
    });

    return () => {
      window.cancelAnimationFrame(outerRaf);
      if (innerRaf) window.cancelAnimationFrame(innerRaf);
    };
  }, [transition]);

  // Complete slide transition smoothly and clear exiting slide state cleanly.
  useEffect(() => {
    if (!transition || !transition.sliding) return;

    const timer = window.setTimeout(() => {
      setCurrent(transition.to);
      setTransition(null);
    }, TRANSITION_MS + 30);

    return () => window.clearTimeout(timer);
  }, [transition]);

  // Auto-advance every 3.5s from right to left unless paused on hover or reduced motion.
  useEffect(() => {
    if (prefersReducedMotion || isHovered) return;

    const interval = window.setInterval(() => {
      if (document.hidden) return;
      navigateTo(displayIndex + 1, 1, false);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(interval);
  }, [displayIndex, interactionNonce, isHovered, navigateTo, prefersReducedMotion]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = e.changedTouches[0];
    if (!start || !touch) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    // Require clear horizontal intent so vertical scrolling stays untouched.
    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      if (deltaX < 0) {
        navigateTo(displayIndex + 1, 1, true);
      } else {
        navigateTo(displayIndex - 1, -1, true);
      }
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Aqua All Care Mumbai RO field service gallery"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="overflow-hidden rounded-xl border border-[#DCDAC8] bg-white"
    >
      <div
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#F0EFE0]/50 touch-pan-y select-none"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isIncoming = transition?.to === idx;
          const isExiting = transition?.from === idx;
          const isResting = !transition && current === idx;
          const isVisible = isIncoming || isExiting || isResting;

          let translateX = "100%";
          let withTransition = false;
          let zClass = "z-0";

          if (transition) {
            if (isIncoming) {
              zClass = "z-20";
              if (transition.sliding) {
                translateX = "0%";
                withTransition = true;
              } else {
                translateX = transition.dir === 1 ? "100%" : "-100%";
                withTransition = false;
              }
            } else if (isExiting) {
              zClass = "z-10";
              if (transition.sliding) {
                translateX = transition.dir === 1 ? "-100%" : "100%";
                withTransition = true;
              } else {
                translateX = "0%";
                withTransition = false;
              }
            }
          } else if (isResting) {
            zClass = "z-10";
            translateX = "0%";
          }

          return (
            <div
              key={slide.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${HERO_SLIDES.length}`}
              aria-hidden={!isVisible}
              className={`absolute inset-0 will-change-transform ${zClass} ${
                withTransition
                  ? "transition-transform duration-700 ease-in-out"
                  : ""
              } ${isVisible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
              style={{ transform: `translate3d(${translateX}, 0, 0)` }}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={idx === 0}
                fetchPriority={idx === 0 ? "high" : "low"}
                loading={
                  idx === 0
                    ? undefined
                    : idx === displayIndex || idx === nextUpcomingIndex
                      ? "eager"
                      : "lazy"
                }
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-full w-full object-cover object-center"
                draggable={false}
              />
            </div>
          );
        })}

        {/* Subtle Progress Pill Dots Overlay */}
        <nav
          aria-label="Choose field service photo"
          className="absolute bottom-3 left-1/2 z-30 -translate-x-1/2 flex items-center gap-0.5 rounded-full bg-[#0B2545]/45 px-2 py-0.5 backdrop-blur-xs"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === displayIndex;
            const dir: 1 | -1 = idx >= displayIndex ? 1 : -1;

            return (
              <button
                key={slide.src}
                type="button"
                aria-current={isActive ? "true" : undefined}
                aria-label={`Slide ${idx + 1} of ${HERO_SLIDES.length}: ${slide.caption}`}
                onClick={() => navigateTo(idx, dir, true)}
                className="inline-flex min-h-6 min-w-6 items-center justify-center rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#83D7EA]"
              >
                <span
                  aria-hidden="true"
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-5 bg-[#83D7EA] ring-1 ring-white/80"
                      : "w-1.5 bg-white/75 hover:bg-white"
                  }`}
                />
              </button>
            );
          })}
        </nav>
      </div>

      {/* Live region announces only user-initiated slide jumps */}
      <p className="sr-only" role="status" aria-live="polite">
        {userAnnouncement}
      </p>

      <div className="min-h-[58px] sm:min-h-[50px] border-t border-[#DCDAC8] bg-white px-4 sm:px-5 py-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-[#304B8E] min-w-0 sm:truncate">
          {activeSlide.caption}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#83D7EA]/25 px-2.5 py-0.5 font-semibold text-[#304B8E] shrink-0">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Mumbai Field Standard
        </span>
      </div>
    </div>
  );
}
