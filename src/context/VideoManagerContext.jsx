import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

const VideoManagerContext = createContext(null);

export function VideoManagerProvider({ children }) {
  // Map of videoId -> { element: HTMLVideoElement, isInsideOverlay: boolean, isVisible: boolean, userPaused: boolean }
  const videosRef = useRef(new Map());
  // Currently unmuted video id (only ONE allowed at a time)
  const activeAudioIdRef = useRef(null);
  // Set of open overlay keys (e.g. 'menu', 'lightbox', 'product-modal')
  const overlaysRef = useRef(new Set());

  const hasBackgroundBlocker = useCallback(() => {
    return document.hidden || overlaysRef.current.size > 0;
  }, []);

  const safePlayMuted = useCallback((entry) => {
    const el = entry?.element;
    if (!el) return;
    if (document.hidden) return;
    if (!entry.isInsideOverlay && overlaysRef.current.size > 0) return;
    if (entry.userPaused) return;
    if (!entry.isVisible) return;

    el.muted = true;
    el.play().catch(() => {
      // Autoplay may be blocked on some devices until user gesture
    });
  }, []);

  const pauseAndMuteEntry = useCallback((entry) => {
    if (!entry?.element) return;
    entry.element.muted = true;
    if (!entry.element.paused) {
      entry.element.pause();
    }
    if (activeAudioIdRef.current === entry.id) {
      activeAudioIdRef.current = null;
    }
  }, []);

  const pauseAndMuteAll = useCallback(
    ({ exceptId = null, includeOverlayVideos = true } = {}) => {
      videosRef.current.forEach((entry, id) => {
        if (id === exceptId) return;
        if (!includeOverlayVideos && entry.isInsideOverlay) return;
        pauseAndMuteEntry(entry);
      });
    },
    [pauseAndMuteEntry]
  );

  const registerVideo = useCallback(
    (id, element, { isInsideOverlay = false } = {}) => {
      if (!element) return;
      const existing = videosRef.current.get(id);
      const entry = {
        id,
        element,
        isInsideOverlay,
        isVisible: existing?.isVisible ?? false,
        userPaused: existing?.userPaused ?? false,
      };
      // Always start muted
      element.muted = true;
      videosRef.current.set(id, entry);
      return () => {
        const current = videosRef.current.get(id);
        if (current && current.element === element) {
          pauseAndMuteEntry(current);
          videosRef.current.delete(id);
        }
      };
    },
    [pauseAndMuteEntry]
  );

  const setVideoVisibility = useCallback(
    (id, isVisible) => {
      const entry = videosRef.current.get(id);
      if (!entry) return;
      const wasVisible = entry.isVisible;
      entry.isVisible = isVisible;

      if (!isVisible) {
        // Hidden / covered: immediately pause and mute
        if (wasVisible || !entry.element.paused || !entry.element.muted) {
          pauseAndMuteEntry(entry);
        }
      } else if (!wasVisible) {
        // Just transitioned back into view: resume MUTED only (never auto-unmute, and never interrupt active sound while already visible)
        safePlayMuted(entry);
      }
    },
    [pauseAndMuteEntry, safePlayMuted]
  );

  const notifySourceReady = useCallback(
    (id) => {
      const entry = videosRef.current.get(id);
      if (!entry?.element) return;
      // Only trigger load/play once the src attribute is attached and the video is allowed to play
      if (entry.isVisible && !entry.userPaused && !hasBackgroundBlocker()) {
        safePlayMuted(entry);
      }
    },
    [hasBackgroundBlocker, safePlayMuted]
  );

  const muteAll = useCallback(({ exceptId = null } = {}) => {
    videosRef.current.forEach((entry, id) => {
      if (id === exceptId) return;
      if (entry?.element) {
        entry.element.muted = true;
      }
      if (activeAudioIdRef.current === id) {
        activeAudioIdRef.current = null;
      }
    });
  }, []);

  const requestUnmute = useCallback(
    (id) => {
      const entry = videosRef.current.get(id);
      if (!entry?.element) return;

      // Immediately mute every other video while letting visible ones keep playing silently
      muteAll({ exceptId: id });

      entry.userPaused = false;
      activeAudioIdRef.current = id;
      entry.element.muted = false;
      entry.element.play().catch(() => {
        // If browser refuses unmuted playback, fall back to muted truth
        if (entry.element) {
          entry.element.muted = true;
          if (activeAudioIdRef.current === id) {
            activeAudioIdRef.current = null;
          }
        }
      });
    },
    [muteAll]
  );

  const requestMute = useCallback((id) => {
    const entry = videosRef.current.get(id);
    if (!entry?.element) return;
    entry.element.muted = true;
    if (activeAudioIdRef.current === id) {
      activeAudioIdRef.current = null;
    }
  }, []);

  const requestPlay = useCallback(
    (id) => {
      const entry = videosRef.current.get(id);
      if (!entry?.element) return;
      entry.userPaused = false;
      // Never auto-enable sound on play; keep whatever current muted state is
      entry.element.play().catch(() => {});
    },
    []
  );

  const requestPause = useCallback((id) => {
    const entry = videosRef.current.get(id);
    if (!entry?.element) return;
    entry.userPaused = true;
    entry.element.muted = true;
    entry.element.pause();
    if (activeAudioIdRef.current === id) {
      activeAudioIdRef.current = null;
    }
  }, []);

  const setOverlayOpen = useCallback(
    (key, isOpen) => {
      const has = overlaysRef.current.has(key);
      if (isOpen && !has) {
        overlaysRef.current.add(key);
        // Pause & mute ALL background videos when any modal/menu/lightbox opens
        pauseAndMuteAll({ includeOverlayVideos: false });
      } else if (!isOpen && has) {
        overlaysRef.current.delete(key);
        // If all overlays closed & tab visible, resume visible background videos muted
        if (!hasBackgroundBlocker()) {
          videosRef.current.forEach((entry) => {
            if (!entry.isInsideOverlay && entry.isVisible && !entry.userPaused) {
              safePlayMuted(entry);
            }
          });
        }
      }
    },
    [hasBackgroundBlocker, pauseAndMuteAll, safePlayMuted]
  );

  // Global tab hidden / app background listener
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        pauseAndMuteAll({ includeOverlayVideos: true });
      } else if (overlaysRef.current.size === 0) {
        // Tab returned: resume ONLY visible background videos, ALWAYS muted
        videosRef.current.forEach((entry) => {
          if (!entry.isInsideOverlay && entry.isVisible && !entry.userPaused) {
            safePlayMuted(entry);
          }
        });
      }
    };

    const handlePageHide = () => {
      pauseAndMuteAll({ includeOverlayVideos: true });
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', handlePageHide);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', handlePageHide);
    };
  }, [pauseAndMuteAll, safePlayMuted]);

  const value = useMemo(
    () => ({
      registerVideo,
      setVideoVisibility,
      notifySourceReady,
      requestUnmute,
      requestMute,
      requestPlay,
      requestPause,
      setOverlayOpen,
      getActiveAudioId: () => activeAudioIdRef.current,
    }),
    [
      registerVideo,
      setVideoVisibility,
      notifySourceReady,
      requestUnmute,
      requestMute,
      requestPlay,
      requestPause,
      setOverlayOpen,
    ]
  );

  return (
    <VideoManagerContext.Provider value={value}>
      {children}
    </VideoManagerContext.Provider>
  );
}

/**
 * Notify the VideoManager whenever a modal, lightbox, or menu is open.
 */
export function useVideoOverlay(key, isOpen) {
  const ctx = useContext(VideoManagerContext);
  useEffect(() => {
    if (!ctx) return;
    ctx.setOverlayOpen(key, Boolean(isOpen));
    return () => {
      ctx.setOverlayOpen(key, false);
    };
  }, [ctx, key, isOpen]);
}

/**
 * Shared hook for every <video> across the site:
 * - Only one video can have sound at a time (unmuting pauses & mutes all others)
 * - IntersectionObserver pauses & mutes when < 50% visible (vertical or horizontal)
 * - Resumes muted when back in view (never auto-unmutes)
 * - Syncs icon state directly from real DOM events (play, pause, volumechange)
 */
export function useManagedVideo(
  id,
  { isInsideOverlay = false, observeVisibility = true, loadMargin = '300px' } = {}
) {
  const ctx = useContext(VideoManagerContext);
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !ctx) return;

    // Enforce muted & playsInline defaults
    el.muted = true;
    el.playsInline = true;

    const unregister = ctx.registerVideo(id, el, { isInsideOverlay });

    // Sync React UI state strictly with real DOM video state
    const syncState = () => {
      const actuallyMuted = el.muted || el.volume === 0;
      setIsMuted(actuallyMuted);
      setIsPlaying(!el.paused && !el.ended);
      // If user unmuted via native <video controls>, enforce single-audio rule
      if (!actuallyMuted && ctx.getActiveAudioId() !== id) {
        ctx.requestUnmute(id);
      }
    };
    syncState();

    el.addEventListener('play', syncState);
    el.addEventListener('playing', syncState);
    el.addEventListener('pause', syncState);
    el.addEventListener('ended', syncState);
    el.addEventListener('volumechange', syncState);

    // Near-screen lazy loader: attach video src only once close to viewport (stays loaded once triggered)
    let loadObserver = null;
    if (observeVisibility) {
      loadObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setShouldLoad(true);
              loadObserver?.disconnect();
              loadObserver = null;
              break;
            }
          }
        },
        { rootMargin: loadMargin, threshold: 0 }
      );
      loadObserver.observe(el);
    }

    // Observe visibility against viewport (handles vertical scroll AND horizontal swipe)
    let observer = null;
    if (observeVisibility) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const visible = entry.isIntersecting && entry.intersectionRatio >= 0.5;
            if (visible) {
              setShouldLoad(true);
            }
            ctx.setVideoVisibility(id, visible);
          }
        },
        { threshold: [0, 0.25, 0.5, 0.75, 1] }
      );
      observer.observe(el);
    }

    return () => {
      if (loadObserver) loadObserver.disconnect();
      if (observer) observer.disconnect();
      el.removeEventListener('play', syncState);
      el.removeEventListener('playing', syncState);
      el.removeEventListener('pause', syncState);
      el.removeEventListener('ended', syncState);
      el.removeEventListener('volumechange', syncState);
      if (unregister) unregister();
    };
  }, [ctx, id, isInsideOverlay, observeVisibility, loadMargin]);

  // Trigger muted playback once lazy src attaches while video is already visible
  useEffect(() => {
    if (!shouldLoad || !ctx) return;
    ctx.notifySourceReady(id);
  }, [shouldLoad, ctx, id]);

  const setVisibility = useCallback(
    (visible) => {
      if (!ctx) return;
      if (visible) {
        setShouldLoad(true);
      }
      ctx.setVideoVisibility(id, visible);
    },
    [ctx, id]
  );

  const toggleMute = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      const el = videoRef.current;
      if (!el || !ctx) return;
      setShouldLoad(true);
      if (el.muted) {
        ctx.requestUnmute(id);
      } else {
        ctx.requestMute(id);
      }
    },
    [ctx, id]
  );

  const togglePlay = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      const el = videoRef.current;
      if (!el || !ctx) return;
      setShouldLoad(true);
      if (el.paused) {
        ctx.requestPlay(id);
      } else {
        ctx.requestPause(id);
      }
    },
    [ctx, id]
  );

  return {
    videoRef,
    isMuted,
    isPlaying,
    shouldLoad,
    toggleMute,
    togglePlay,
    setVisibility,
  };
}
