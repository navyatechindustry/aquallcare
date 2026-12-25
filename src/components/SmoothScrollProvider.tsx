"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

interface SmoothScrollContextValue {
  scrollToTop: () => void;
  scrollToElement: (target: string | HTMLElement) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

function getHeaderOffset(): number {
  if (typeof window === "undefined") return -88;
  return window.innerWidth < 768 ? -76 : -88;
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let rafId = 0;
    let observer: MutationObserver | null = null;

    const syncDialogPause = () => {
      if (!lenis) return;
      if (document.querySelector("dialog[open]")) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    const initLenis = () => {
      if (mediaQuery.matches || lenis) return;

      lenis = new Lenis({
        duration: 1.0,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        syncTouch: false,
      });
      lenisRef.current = lenis;
      syncDialogPause();

      const raf = (time: number) => {
        if (!lenis) return;
        lenis.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };
      rafId = window.requestAnimationFrame(raf);

      observer = new MutationObserver(syncDialogPause);
      observer.observe(document.body, {
        subtree: true,
        attributes: true,
        attributeFilter: ["open"],
      });
    };

    const destroyLenis = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
      lenisRef.current = null;
    };

    initLenis();

    const handleMotionChange = () => {
      if (mediaQuery.matches) {
        destroyLenis();
      } else {
        initLenis();
      }
    };

    mediaQuery.addEventListener("change", handleMotionChange);

    // Intercept same-page hash links so Lenis glides cleanly below the sticky navbar.
    const handleAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as Element | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (
        !anchor ||
        anchor.hasAttribute("download") ||
        (anchor.target && anchor.target !== "_self")
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname ||
        url.hash.length <= 1
      ) {
        return;
      }

      let id: string;
      try {
        id = decodeURIComponent(url.hash.slice(1));
      } catch {
        id = url.hash.slice(1);
      }

      const destination = document.getElementById(id);
      if (!destination) return;

      event.preventDefault();

      if (window.location.hash !== url.hash) {
        window.history.pushState(null, "", `${url.pathname}${url.search}${url.hash}`);
      }

      const performScroll = () => {
        const currentLenis = lenisRef.current;
        if (currentLenis) {
          if (!document.querySelector("dialog[open]")) {
            currentLenis.start();
          }
          currentLenis.scrollTo(destination, {
            offset: getHeaderOffset(),
          });
        } else {
          destination.scrollIntoView({ behavior: "auto", block: "start" });
        }

        if (id === "main-content") {
          destination.focus({ preventScroll: true });
        }
      };

      // Defer one frame when closing a modal/drawer (e.g. mobile nav links) so Lenis unlocks first.
      if (document.querySelector("dialog[open]")) {
        window.requestAnimationFrame(performScroll);
      } else {
        performScroll();
      }
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      mediaQuery.removeEventListener("change", handleMotionChange);
      destroyLenis();
    };
  }, []);

  // Reset scroll cleanly to the top on App Router navigation unless a #hash target exists.
  useEffect(() => {
    const hash = window.location.hash;

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      if (hash.length > 1) {
        const targetEl = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (targetEl && lenisRef.current) {
          window.requestAnimationFrame(() => {
            lenisRef.current?.scrollTo(targetEl, {
              offset: getHeaderOffset(),
              immediate: true,
            });
          });
        }
      }
      return;
    }

    if (hash.length > 1) {
      const targetEl = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (targetEl) {
        window.requestAnimationFrame(() => {
          if (lenisRef.current) {
            lenisRef.current.start();
            lenisRef.current.scrollTo(targetEl, {
              offset: getHeaderOffset(),
            });
          } else {
            targetEl.scrollIntoView({ behavior: "auto", block: "start" });
          }
        });
        return;
      }
    }

    if (lenisRef.current) {
      lenisRef.current.start();
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [pathname]);

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.start();
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  const scrollToElement = (target: string | HTMLElement) => {
    const el =
      typeof target === "string"
        ? document.getElementById(target.replace(/^#/, ""))
        : target;
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.start();
      lenisRef.current.scrollTo(el, { offset: getHeaderOffset() });
    } else {
      el.scrollIntoView({ behavior: "auto", block: "start" });
    }
  };

  return (
    <SmoothScrollContext.Provider value={{ scrollToTop, scrollToElement }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
