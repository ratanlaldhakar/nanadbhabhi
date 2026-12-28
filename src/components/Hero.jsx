import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { BOUTIQUE_INFO, HERO_MEDIA, buildWhatsAppLink } from '../data/boutiqueData';
import { useManagedVideo } from '../context/VideoManagerContext';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { WhatsAppIcon } from './Icons';

/**
 * Tracks a stable viewport height so mobile address-bar show/hide
 * never causes scroll-linked parallax jumps.
 */
function useStableViewportHeight() {
  const [height, setHeight] = useState(() =>
    typeof window === 'undefined' ? 800 : window.innerHeight
  );

  useEffect(() => {
    let lastWidth = window.innerWidth;
    const onResize = () => {
      // Only recompute on width/orientation change, ignoring mobile URL-bar height shifts
      if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        setHeight(window.innerHeight);
      }
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return height;
}

export default function Hero() {
  const mobileVideo = useManagedVideo('hero-mobile', { observeVisibility: false });
  const desktopVideo = useManagedVideo('hero-desktop', { observeVisibility: false });
  const shouldReduceMotion = useReducedMotion();
  const smoothScroll = useSmoothScroll();
  const vh = useStableViewportHeight();

  // Keep Hero video playing (and allow sound to continue) while transitioning,
  // and mute & pause it ONLY once the second section (#about) fully covers the screen.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    let rafId = null;

    const updateHeroVisibility = () => {
      const isDesktop = mq.matches;
      const aboutEl = document.getElementById('about');
      // Considered fully arrived once Our Story's top edge reaches the top of the viewport
      const aboutFullyCovering = aboutEl
        ? aboutEl.getBoundingClientRect().top <= 16
        : false;
      const activeVisible = !aboutFullyCovering;

      desktopVideo.setVisibility(isDesktop && activeVisible);
      mobileVideo.setVisibility(!isDesktop && activeVisible);
    };

    const onScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        updateHeroVisibility();
      });
    };

    updateHeroVisibility();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    mq.addEventListener('change', updateHeroVisibility);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      mq.removeEventListener('change', updateHeroVisibility);
    };
  }, [desktopVideo.setVisibility, mobileVideo.setVisibility]);

  // Scroll-tied progress from 0 (top) to 1 (hero scrolled past by ~1 viewport height)
  const { scrollY } = useScroll();
  const progress = useTransform(scrollY, [0, Math.max(vh, 560)], [0, 1], {
    clamp: true,
  });

  // GPU-only transform & opacity animations (reversible naturally on scroll)
  const mediaScale = useTransform(progress, [0, 1], [1, 1.08]);
  const textY = useTransform(progress, [0, 0.85], [0, -56]);
  const textOpacity = useTransform(progress, [0, 0.55], [1, 0]);
  const scrollHintOpacity = useTransform(progress, [0, 0.14], [1, 0]);

  const mediaStyle = shouldReduceMotion ? undefined : { scale: mediaScale };
  const textStyle = shouldReduceMotion
    ? undefined
    : { y: textY, opacity: textOpacity };
  const scrollHintStyle = shouldReduceMotion
    ? undefined
    : { opacity: scrollHintOpacity };

  return (
    <section
      id="top"
      className="sticky top-0 z-0 min-h-[100svh] h-[100svh] w-full flex items-end md:items-center bg-[#FDFBF7] overflow-hidden md:pt-20 md:pb-14"
    >
      {/* MOBILE (<768px): Full-screen background video with soft zoom & seamless fade into #F6F0E4 */}
      <div className="md:hidden absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <motion.div
          style={mediaStyle}
          className="w-full h-full will-change-transform origin-center"
        >
          <video
            ref={mobileVideo.videoRef}
            src={mobileVideo.shouldLoad ? HERO_MEDIA.mobileHeroVideo : undefined}
            poster={HERO_MEDIA.mobileHeroPoster}
            loop
            muted
            playsInline
            preload="none"
            className="w-full h-full object-cover object-top"
          />
        </motion.div>
        {/* Tall seamless gradient fading softly into Our Story's soft ivory (#F6F0E4) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(253,251,247,0.22) 0%, rgba(253,251,247,0.03) 34%, rgba(246,240,228,0.45) 62%, rgba(246,240,228,0.88) 84%, #F6F0E4 100%)',
          }}
        />
      </div>

      {/* MOBILE Mute / Unmute button (below floating rounded header, glassmorphism) */}
      <button
        type="button"
        onClick={mobileVideo.toggleMute}
        aria-label={mobileVideo.isMuted ? 'Unmute background video' : 'Mute background video'}
        className={`md:hidden absolute top-[80px] right-4 z-30 min-w-[44px] min-h-[44px] rounded-full backdrop-blur-md text-[#2B2723] flex items-center justify-center active:scale-95 transition-all duration-300 cursor-pointer ${
          mobileVideo.isMuted
            ? 'bg-[#FDFBF7]/35 hover:bg-[#FDFBF7]/55 border border-[#FDFBF7]/60 shadow-[0_6px_20px_rgba(43,39,35,0.16),inset_0_1px_0_rgba(255,255,255,0.55)]'
            : 'bg-[#FDFBF7]/55 hover:bg-[#FDFBF7]/70 border border-[#B89B55]/80 shadow-[0_6px_22px_rgba(184,155,85,0.28),inset_0_1px_0_rgba(255,255,255,0.7)]'
        }`}
      >
        {mobileVideo.isMuted ? (
          <VolumeX className="w-[18px] h-[18px]" />
        ) : (
          <Volume2 className="w-[18px] h-[18px] text-[#80672D]" />
        )}
      </button>

      {/* MOBILE CONTENT (<768px): Moves up & fades out on scroll */}
      <motion.div
        style={textStyle}
        className="md:hidden relative z-20 w-full px-5 pb-10 pt-20 text-center will-change-transform"
      >
        <p className="font-serif italic text-[20px] text-[#5A0F24] leading-snug">
          “{BOUTIQUE_INFO.tagline}”
        </p>
        <h1 className="font-serif text-[34px] leading-[1.08] text-[#2B2723] tracking-[0.02em] mt-1">
          Ethnic &amp; Bridal Couture
        </h1>
        <p className="text-[11px] tracking-[0.26em] uppercase text-[#80672D] mt-2">
          {BOUTIQUE_INFO.locationShort}
        </p>

        {/* Side-by-side compact buttons (clickable & min 44px tap target) */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-3 max-w-sm mx-auto">
          <Link
            to="/collections"
            className="min-h-[46px] inline-flex items-center justify-center rounded-full bg-[#B89B55] hover:bg-[#a98d49] text-[#2B2723] px-2.5 sm:px-3 py-2.5 text-[10.5px] sm:text-[11px] font-medium tracking-[0.1em] sm:tracking-[0.14em] uppercase whitespace-nowrap transition-colors shadow-[0_8px_22px_rgba(184,155,85,0.28)]"
          >
            View Collection
          </Link>
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[46px] inline-flex items-center justify-center gap-1.5 rounded-full border border-[#B89B55] bg-[#FDFBF7]/90 hover:bg-[#F6F0E4] text-[#2B2723] px-2.5 sm:px-3 py-2.5 text-[10.5px] sm:text-[11px] font-medium tracking-[0.1em] sm:tracking-[0.14em] uppercase whitespace-nowrap transition-colors"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#80672D] shrink-0" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </motion.div>

      {/* DESKTOP (>=768px): Ambient radial glow */}
      <div
        className="hidden md:block pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 80% 25%, rgba(246, 240, 228, 0.95) 0%, rgba(253, 251, 247, 0.4) 52%, rgba(253, 251, 247, 1) 100%)',
        }}
      />

      {/* Decorative gold border aligned to navbar center; bottom edge softly dissolves so no hard partition appears */}
      <div
        className="hidden md:block pointer-events-none absolute top-[2.9375rem] inset-x-6 lg:inset-x-8 bottom-0 rounded-t-3xl border-t border-x border-[#B89B55]/30"
        style={{
          maskImage: 'linear-gradient(180deg, black 0%, black 62%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(180deg, black 0%, black 62%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Tall soft bottom fade into #F6F0E4 (Desktop seamless transition) */}
      <div
        className="hidden md:block pointer-events-none absolute inset-x-0 bottom-0 h-44 z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(246,240,228,0) 0%, rgba(246,240,228,0.52) 55%, #F6F0E4 100%)',
        }}
        aria-hidden="true"
      />

      <div className="hidden md:grid relative z-20 max-w-7xl mx-auto w-full px-10 lg:px-16 grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-10">
        {/* Left: Editorial Copy (moves up & fades out on scroll) */}
        <motion.div
          style={textStyle}
          className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start will-change-transform"
        >
          <img
            src={BOUTIQUE_INFO.logo}
            alt="NB – Nanad Bhabhi gold monogram"
            className="h-24 md:h-28 w-auto object-contain mb-5"
          />

          <p className="text-xs tracking-[0.34em] uppercase text-[#80672D] mb-3 flex items-center gap-3">
            <span className="w-6 h-[1px] bg-[#B89B55]" />
            <span>{BOUTIQUE_INFO.subTagline}</span>
            <span className="w-6 h-[1px] bg-[#B89B55] lg:hidden" />
          </p>

          <h1 className="font-serif text-[clamp(2.8rem,7vw,5.4rem)] leading-[1.02] text-[#2B2723] tracking-[0.02em]">
            NB – Nanad Bhabhi
          </h1>

          <p className="font-serif italic text-[clamp(1.35rem,3vw,2.15rem)] text-[#5A0F24] mt-3">
            “{BOUTIQUE_INFO.tagline}”
          </p>

          <p className="max-w-lg text-base text-[#2B2723]/75 leading-relaxed mt-5">
            Custom-crafted bridal lehengas, timeless sarees, cholis, and party wear
            from Bapu Nagar, Bhilwara. Browse our showcase and message us directly
            on WhatsApp for personal styling and custom orders.
          </p>

          <div className="mt-9 flex flex-row items-center gap-3.5">
            <Link
              to="/collections"
              className="inline-flex items-center justify-center rounded-full bg-[#B89B55] hover:bg-[#a98d49] text-[#2B2723] px-8 py-4 text-xs font-medium tracking-[0.22em] uppercase transition-all duration-300 shadow-[0_10px_28px_rgba(184,155,85,0.28)]"
            >
              View Collection
            </Link>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#B89B55] bg-[#FDFBF7]/80 hover:bg-[#F6F0E4] text-[#2B2723] px-8 py-4 text-xs font-medium tracking-[0.22em] uppercase transition-all duration-300"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#80672D]" />
              <span>WhatsApp Us</span>
            </a>
          </div>

          <p className="mt-6 text-[11px] tracking-[0.2em] uppercase text-[#80672D]">
            {BOUTIQUE_INFO.locationShort}
          </p>
        </motion.div>

        {/* Right: Taller Full-Height Editorial Video Showcase (gently zooms 1 → 1.08 on scroll) */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative h-[72vh] max-h-[40.625rem] min-h-[30rem] aspect-[9/16]">
            <div
              className="hidden sm:block absolute -top-3.5 -right-3.5 -bottom-3.5 left-5 border border-[#B89B55]/45 rounded-t-[12.5rem] rounded-b-2xl"
              style={{
                maskImage: 'linear-gradient(180deg, black 0%, black 76%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(180deg, black 0%, black 76%, transparent 100%)',
              }}
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-t-[12.5rem] rounded-b-2xl w-full h-full bg-[#F6F0E4] border border-[#B89B55]/25">
              <motion.div
                style={mediaStyle}
                className="w-full h-full will-change-transform origin-center"
              >
                <video
                  ref={desktopVideo.videoRef}
                  src={desktopVideo.shouldLoad ? HERO_MEDIA.featuredVideo : undefined}
                  poster={HERO_MEDIA.featuredPoster}
                  loop
                  muted
                  playsInline
                  preload="none"
                  className="w-full h-full object-cover object-center"
                />
              </motion.div>
              <button
                type="button"
                onClick={desktopVideo.toggleMute}
                aria-label={desktopVideo.isMuted ? 'Unmute video' : 'Mute video'}
                className={`absolute bottom-11 right-3.5 z-10 w-10 h-10 rounded-full backdrop-blur-md text-[#2B2723] flex items-center justify-center transition-all duration-300 cursor-pointer active:scale-95 ${
                  desktopVideo.isMuted
                    ? 'bg-[#FDFBF7]/35 hover:bg-[#FDFBF7]/55 border border-[#FDFBF7]/60 shadow-[0_6px_20px_rgba(43,39,35,0.16),inset_0_1px_0_rgba(255,255,255,0.55)]'
                    : 'bg-[#FDFBF7]/55 hover:bg-[#FDFBF7]/70 border border-[#B89B55]/80 shadow-[0_6px_22px_rgba(184,155,85,0.28),inset_0_1px_0_rgba(255,255,255,0.7)]'
                }`}
              >
                {desktopVideo.isMuted ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4 text-[#80672D]" />
                )}
              </button>
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F6F0E4]/90 via-[#F6F0E4]/30 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-3.5 inset-x-4 lg:inset-x-5 flex items-center justify-between gap-2 text-[11px] lg:text-[0.6875rem] tracking-[0.16em] lg:tracking-[0.2em] uppercase text-[#2B2723] whitespace-nowrap">
                <span>Custom Creations</span>
                <span className="text-[#80672D]">NB Atelier</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Scroll indicator with animated gold mouse — desktop only, sits cleanly ABOVE the soft fade cloud */}
      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          smoothScroll?.scrollTo('#about', { offset: 0 });
        }}
        style={scrollHintStyle}
        aria-label="Scroll to Our Story"
        className="hidden md:flex flex-col items-center gap-2 absolute bottom-12 left-1/2 -translate-x-1/2 text-[#80672D] hover:text-[#2B2723] transition-colors z-30"
      >
        <span className="text-[11px] font-medium tracking-[0.34em] uppercase">
          Scroll
        </span>
        <span className="relative w-[1.375rem] h-[2.125rem] rounded-full border-[1.5px] border-[#B89B55] flex justify-center pt-1.5">
          <motion.span
            className="w-[3px] h-[6px] rounded-full bg-[#80672D] block"
            animate={
              shouldReduceMotion
                ? undefined
                : { y: [0, 10, 10], opacity: [1, 1, 0] }
            }
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.a>
    </section>
  );
}
