"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import Lenis from "lenis";

interface LenisContextValue {
  lenis: Lenis | null;
}

const LenisContext = createContext<LenisContextValue>({ lenis: null });

/**
 * Access the Lenis smooth-scroll instance.
 *
 * Returns `null` when smooth scrolling is disabled (for example while
 * `prefers-reduced-motion` is active or before the provider has mounted).
 * Safe to call from event handlers, `onOpenChange`, etc.
 */
export function useLenis(): Lenis | null {
  return useContext(LenisContext).lenis;
}

/**
 * Read the fixed-header height from the `--header-height` CSS variable so
 * in-page anchor links land just below the header. Falls back to `0` when
 * there is no fixed header or the variable is not set.
 */
function readHeaderHeight(): number {
  if (typeof document === "undefined") return 0;
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--header-height")
    .trim();
  const value = raw ? parseFloat(raw) : 0;
  return Number.isFinite(value) ? value : 0;
}

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export default function SmoothScrollProvider({
  children,
}: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const rafRef = useRef<ReturnType<typeof requestAnimationFrame> | null>(null);
  const mqRef = useRef<MediaQueryList | null>(null);
  const mqHandlerRef = useRef<((e: MediaQueryListEvent) => void) | null>(null);

  const headerHeight = useCallback(readHeaderHeight, []);

  /** Scroll to an in-page anchor and update the URL hash when done. */
  const scrollToAnchor = useCallback(
    (href: string) => {
      const lenis = lenisRef.current;
      if (!lenis) return;
      const id = href.slice(1);
      if (!id) return; // bare "#"
      const el = document.getElementById(id);
      if (!el) return; // target does not exist
      lenis.scrollTo(el, {
        offset: -headerHeight(),
        duration: 1.2,
        onComplete: () => {
          if (typeof history.pushState === "function") {
            history.pushState(null, "", `#${id}`);
          }
        },
      });
    },
    [headerHeight]
  );

  /** Capture-phase click handler for in-page anchor links. */
  const handleClick = useCallback(
    (e: MouseEvent) => {
      const lenis = lenisRef.current;
      if (!lenis) return; // reduced motion: let the browser scroll natively

      const target = e.target as HTMLElement | null;
      if (!target) return;
      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || !href.startsWith("#") || href === "#") return;

      e.preventDefault();
      scrollToAnchor(href);
    },
    [scrollToAnchor]
  );

  /** Tear Lenis down completely (instance, rAF loop, <html> classes). */
  const destroyLenis = useCallback(() => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.destroy();
      lenisRef.current = null;
    }
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (typeof document !== "undefined") {
      document.documentElement.classList.remove(
        "lenis",
        "lenis-smooth",
        "lenis-stopped"
      );
    }
  }, []);

  /** Initialise Lenis and drive it via requestAnimationFrame. */
  const initLenis = useCallback(() => {
    const lenis = new Lenis({
      wrapper: window,
      content: document.documentElement,
      eventsTarget: window,
      smoothWheel: true,
      syncTouch: false, // leave touch scrolling native on mobile
      touchMultiplier: 1.5,
      duration: 1.1,
      easing: (t: number) =>
        Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      lerp: 0.1,
      autoRaf: false, // driven manually by the requestAnimationFrame loop below
    });

    lenisRef.current = lenis;
    // Lenis manages `lenis` / `lenis-smooth` / `lenis-stopped` on <html>
    // itself; ensure the base classes are present immediately.
    if (typeof document !== "undefined") {
      document.documentElement.classList.add("lenis", "lenis-smooth");
    }

    const loop = (time: number) => {
      lenis.raf(time);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    // In-page anchor links (capture phase so we run before Next.js Link).
    document.addEventListener("click", handleClick, { capture: true });
  }, [handleClick]);

  /** React live to prefers-reduced-motion changes. */
  const handleReducedMotionChange = useCallback(
    (e: MediaQueryListEvent) => {
      if (e.matches) {
        // Reduced motion enabled: tear Lenis down entirely.
        destroyLenis();
      } else {
        // Reduced motion disabled: bring Lenis up live.
        initLenis();
      }
    },
    [initLenis, destroyLenis]
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Skip initialisation entirely when reduced motion is preferred.
    if (mq.matches) {
      return undefined;
    }

    initLenis();

    mqRef.current = mq;
    mqHandlerRef.current = handleReducedMotionChange;
    mq.addEventListener("change", handleReducedMotionChange);

    return () => {
      mq.removeEventListener("change", handleReducedMotionChange);
      mqRef.current = null;
      mqHandlerRef.current = null;
      destroyLenis();
    };
    // `initLenis`, `destroyLenis` and `handleReducedMotionChange` are
    // referentially stable (their dependencies are stable), so this effect
    // runs once per mount and cleanly tears down under Strict Mode.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <LenisContext.Provider value={{ lenis: lenisRef.current }}>{children}</LenisContext.Provider>;
}
