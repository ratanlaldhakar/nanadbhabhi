import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { NAVBAR_SCROLL_OFFSET } from '../config/smoothScroll';

const scrollPositions = new Map();

/**
 * Manages SPA scroll behaviour cleanly (synced with Lenis when active):
 * - Saves scroll Y per history key as you scroll away
 * - Restores saved scroll Y on browser Back/Forward (POP)
 * - Scrolls smoothly with navbar offset to #hash targets (e.g. /#gallery)
 * - Opens new pages cleanly at the top (PUSH/REPLACE)
 */
export default function ScrollManager() {
  const location = useLocation();
  const navType = useNavigationType();
  const smoothScroll = useSmoothScroll();
  const prevPathRef = useRef(location.pathname);

  useEffect(() => {
    const saveCurrent = () => {
      scrollPositions.set(location.key, window.scrollY);
    };
    window.addEventListener('scroll', saveCurrent, { passive: true });
    return () => {
      saveCurrent();
      window.removeEventListener('scroll', saveCurrent);
    };
  }, [location.key]);

  useEffect(() => {
    const isSamePath = prevPathRef.current === location.pathname;
    prevPathRef.current = location.pathname;

    if (location.hash) {
      const targetSelector = location.hash;
      // Small delay so the route transition mounts the section first
      const timer = window.setTimeout(() => {
        smoothScroll?.scrollTo(targetSelector, { offset: NAVBAR_SCROLL_OFFSET });
      }, 140);
      return () => window.clearTimeout(timer);
    }

    if (navType === 'POP') {
      const saved = scrollPositions.get(location.key);
      if (typeof saved === 'number') {
        const timer = window.setTimeout(() => {
          smoothScroll?.scrollTo(saved, { immediate: true });
        }, 70);
        return () => window.clearTimeout(timer);
      }
      return;
    }

    if (!isSamePath) {
      // Only jump to top when pathname changed (keep position when updating ?category= query!)
      smoothScroll?.scrollTo(0, { immediate: true });
    }
  }, [location.pathname, location.hash, location.key, navType, smoothScroll]);

  return null;
}
