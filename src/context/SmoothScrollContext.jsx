import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import {
  ENABLE_SMOOTH_SCROLL,
  NAVBAR_SCROLL_OFFSET,
  SMOOTH_SCROLL_LERP,
} from '../config/smoothScroll';

const SmoothScrollContext = createContext(null);

function getNativeOffsetTop(target, offset = 0) {
  if (typeof target === 'number') return target;
  const el =
    typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return 0;
  return Math.max(0, el.getBoundingClientRect().top + window.scrollY + offset);
}

/**
 * Global Lenis smooth scrolling provider:
 * - Toggleable with one constant (ENABLE_SMOOTH_SCROLL in src/config/smoothScroll.js)
 * - Disabled automatically when prefers-reduced-motion: reduce is active
 * - Native touch scrolling preserved (syncTouch: false)
 * - Single requestAnimationFrame loop driving Lenis (keeps Framer Motion useScroll in sync)
 * - Reference-counted scroll lock for menus, drawers, bottom sheets & zoom viewers
 */
export function SmoothScrollProvider({ children }) {
  const lenisRef = useRef(null);
  const locksRef = useRef(new Set());

  useEffect(() => {
    const html = document.documentElement;
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');

    // When turned off via the single toggle switch, restore original native CSS smooth scroll
    if (!ENABLE_SMOOTH_SCROLL) {
      html.classList.add('native-smooth-scroll');
      html.classList.remove('lenis-active');
      return () => {
        html.classList.remove('native-smooth-scroll');
      };
    }

    html.classList.remove('native-smooth-scroll');

    let rafId = null;
    let lenis = null;

    const destroyLenis = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
      lenisRef.current = null;
      html.classList.remove('lenis-active');
    };

    const initLenis = () => {
      destroyLenis();
      if (mqReduce.matches) return;

      lenis = new Lenis({
        lerp: SMOOTH_SCROLL_LERP,
        smoothWheel: true,
        syncTouch: false, // Keep native momentum scrolling on touch devices
        autoRaf: false, // Single explicit rAF loop below
      });

      lenisRef.current = lenis;
      html.classList.add('lenis-active');

      // Honour any modal/menu locks that may already be open
      if (locksRef.current.size > 0) {
        lenis.stop();
      }

      const raf = (time) => {
        lenis?.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };
      rafId = window.requestAnimationFrame(raf);
    };

    initLenis();
    mqReduce.addEventListener('change', initLenis);

    return () => {
      mqReduce.removeEventListener('change', initLenis);
      destroyLenis();
    };
  }, []);

  const scrollTo = useCallback(
    (target, { immediate = false, offset = NAVBAR_SCROLL_OFFSET } = {}) => {
      const lenis = lenisRef.current;

      if (lenis) {
        if (typeof target === 'number') {
          lenis.scrollTo(target, { immediate, force: immediate });
        } else {
          const el =
            typeof target === 'string' ? document.querySelector(target) : target;
          if (el) {
            lenis.scrollTo(el, { offset, immediate, force: immediate });
          }
        }
        return;
      }

      // Fallback when Lenis is disabled or prefers-reduced-motion is on
      const top =
        typeof target === 'number'
          ? target
          : getNativeOffsetTop(target, offset);
      window.scrollTo({
        top,
        behavior: immediate ? 'auto' : 'smooth',
      });
    },
    []
  );

  const setScrollLocked = useCallback((key, isLocked) => {
    const locks = locksRef.current;
    if (isLocked) {
      locks.add(key);
    } else {
      locks.delete(key);
    }

    const locked = locks.size > 0;
    document.body.style.overflow = locked ? 'hidden' : '';

    const lenis = lenisRef.current;
    if (lenis) {
      if (locked) {
        lenis.stop();
      } else {
        lenis.start();
      }
    }
  }, []);

  const value = useMemo(
    () => ({
      scrollTo,
      setScrollLocked,
      isEnabled: ENABLE_SMOOTH_SCROLL,
    }),
    [scrollTo, setScrollLocked]
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

/**
 * Stop background scrolling (Lenis + body overflow) while an overlay,
 * menu, drawer, bottom sheet, or zoom viewer is open.
 */
export function useScrollLock(key, isOpen) {
  const ctx = useContext(SmoothScrollContext);
  useEffect(() => {
    if (!ctx) return;
    ctx.setScrollLocked(key, Boolean(isOpen));
    return () => {
      ctx.setScrollLocked(key, false);
    };
  }, [ctx, key, isOpen]);
}
