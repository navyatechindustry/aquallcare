"use client";

import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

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

// Append clone of slide 0 for seamless right-to-left infinite wrap-around
const TRACK_SLIDES = [...HERO_SLIDES, HERO_SLIDES[0]] as const;
const TOTAL_REAL_SLIDES = HERO_SLIDES.length;
const SLIDE_INTERVAL_MS = 2000;
const TRANSITION_DURATION_MS = 550;

export function HeroImageSlider() {
  const [index, setIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);
  const [isTouching, setIsTouching] = useState(false);
  const [intervalResetNonce, setIntervalResetNonce] = useState(0);
  const [userAnnouncement, setUserAnnouncement] = useState("");

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const activeDotIndex = index % TOTAL_REAL_SLIDES;
  const activeSlide = HERO_SLIDES[activeDotIndex];

  // Re-enable CSS transition one frame after snapping from cloned slide 9 -> real slide 0
  useEffect(() => {
    if (isAnimating) return;

    let innerRaf = 0;
    const outerRaf = window.requestAnimationFrame(() => {
      innerRaf = window.requestAnimationFrame(() => {
        setIsAnimating(true);
      });
    });

    return () => {
      window.cancelAnimationFrame(outerRaf);
      if (innerRaf) window.cancelAnimationFrame(innerRaf);
    };
  }, [isAnimating]);

  // Fail-safe timer reset when reaching cloned first slide at end of track
  useEffect(() => {
    if (index !== TOTAL_REAL_SLIDES) return;

    const resetTimer = window.setTimeout(() => {
      setIsAnimating(false);
      setIndex(0);
    }, TRANSITION_DURATION_MS + 15);

    return () => window.clearTimeout(resetTimer);
  }, [index]);

  // Continuous 2-second right-to-left auto-play timer (pauses only during active mobile touch drag)
  useEffect(() => {
    if (isTouching) return;

    const timer = window.setInterval(() => {
      setIsAnimating(true);
      setIndex((prev) => (prev >= TOTAL_REAL_SLIDES ? 1 : prev + 1));
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isTouching, intervalResetNonce]);

  const jumpToSlide = useCallback((targetIdx: number, announce = true) => {
    const normalized =
      ((targetIdx % TOTAL_REAL_SLIDES) + TOTAL_REAL_SLIDES) % TOTAL_REAL_SLIDES;

    setIsAnimating(true);
    setIndex(normalized);
    setIntervalResetNonce((n) => n + 1);

    if (announce) {
      setUserAnnouncement(
        `Slide ${normalized + 1} of ${TOTAL_REAL_SLIDES}: ${HERO_SLIDES[normalized].caption}`
      );
    }
  }, []);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    setIsTouching(true);
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    setIsTouching(false);
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = e.changedTouches[0];
    if (!start || !touch) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      if (deltaX < 0) {
        // Swipe left: advance seamlessly right-to-left (uses clone when on last slide)
        setIsAnimating(true);
        setIndex((prev) => (prev >= TOTAL_REAL_SLIDES ? 1 : prev + 1));
        setIntervalResetNonce((n) => n + 1);
      } else {
        // Swipe right: move to previous real slide
        jumpToSlide(activeDotIndex - 1, true);
      }
    }
  };

  const handleTouchCancel = () => {
    setIsTouching(false);
    touchStartRef.current = null;
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Aqua All Care Mumbai RO field service gallery"
      className="overflow-hidden rounded-xl border border-[#DCDAC8] bg-white"
    >
      <div
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#F0EFE0]/50 touch-pan-y select-none"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchCancel}
      >
        <div
          className="flex w-full h-full will-change-transform"
          style={{
            transform: `translateX(-${index * 100}%)`,
            transition: isAnimating
              ? "transform 550ms cubic-bezier(0.22, 1, 0.36, 1)"
              : "none",
          }}
        >
          {TRACK_SLIDES.map((slide, idx) => {
            const isClone = idx === TOTAL_REAL_SLIDES;
            const isActiveReal = !isClone && idx === activeDotIndex;

            return (
              <div
                key={isClone ? "clone-slide-0" : slide.src}
                role={isClone ? undefined : "group"}
                aria-roledescription={isClone ? undefined : "slide"}
                aria-label={
                  isClone ? undefined : `${idx + 1} of ${TOTAL_REAL_SLIDES}`
                }
                aria-hidden={isClone ? true : !isActiveReal}
                className="shrink-0 w-full h-full relative"
              >
                <Image
                  src={slide.src}
                  alt={isClone ? "" : slide.alt}
                  fill
                  priority={idx === 0}
                  fetchPriority={idx === 0 ? "high" : "low"}
                  loading={idx === 0 ? undefined : "eager"}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-full object-cover object-top"
                  draggable={false}
                />
              </div>
            );
          })}
        </div>

        {/* Subtle Progress Pill Dots Overlay */}
        <nav
          aria-label="Choose field service photo"
          className="absolute bottom-3 left-1/2 z-30 -translate-x-1/2 flex items-center gap-0.5 rounded-full bg-[#0B2545]/45 px-2 py-0.5 backdrop-blur-xs"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeDotIndex;

            return (
              <button
                key={slide.src}
                type="button"
                aria-current={isActive ? "true" : undefined}
                aria-label={`Slide ${idx + 1} of ${TOTAL_REAL_SLIDES}: ${slide.caption}`}
                onClick={() => jumpToSlide(idx, true)}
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

      {/* Live region announces only manual slide selections */}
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
