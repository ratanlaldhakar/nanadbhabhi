import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { BOUTIQUE_INFO, REELS } from '../data/boutiqueData';
import { useManagedVideo } from '../context/VideoManagerContext';
import { InstagramIcon } from './Icons';

function ReelCard({ reel, index, shouldReduceMotion }) {
  const { videoRef, isMuted, isPlaying, shouldLoad, toggleMute, togglePlay } =
    useManagedVideo(`reel-${reel.id}`);

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { y: 20 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.55,
        delay: shouldReduceMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="shrink-0 w-[72vw] sm:w-[300px] lg:w-auto flex flex-col snap-center snap-always will-change-transform"
    >
      <div
        onClick={togglePlay}
        className="group relative aspect-[9/16] overflow-hidden rounded-2xl border border-[#B89B55]/30 bg-[#FDFBF7] shadow-[0_12px_28px_rgba(43,39,35,0.08)] cursor-pointer"
      >
        <video
          ref={videoRef}
          src={shouldLoad ? reel.video : undefined}
          poster={reel.poster}
          loop
          muted
          playsInline
          preload="none"
          className="w-full h-full object-cover object-top"
        />

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#2B2723]/72 via-[#2B2723]/25 to-transparent"
          aria-hidden="true"
        />

        {/* Mute control (44px tap target, luxury glassmorphism, always synced with real state) */}
        <div className="absolute top-2.5 right-2.5 z-10">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute reel' : 'Mute reel'}
            className={`min-w-[44px] min-h-[44px] rounded-full backdrop-blur-md text-[#2B2723] flex items-center justify-center transition-all duration-300 cursor-pointer active:scale-95 ${
              isMuted
                ? 'bg-[#FDFBF7]/35 hover:bg-[#FDFBF7]/55 border border-[#FDFBF7]/60 shadow-[0_6px_20px_rgba(43,39,35,0.16),inset_0_1px_0_rgba(255,255,255,0.55)]'
                : 'bg-[#FDFBF7]/55 hover:bg-[#FDFBF7]/70 border border-[#B89B55]/80 shadow-[0_6px_22px_rgba(184,155,85,0.28),inset_0_1px_0_rgba(255,255,255,0.7)]'
            }`}
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#80672D]" />
            )}
          </button>
        </div>

        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#2B2723]/20">
            <span className="w-12 h-12 rounded-full bg-[#FDFBF7]/92 text-[#2B2723] flex items-center justify-center shadow-lg">
              <Play className="w-5 h-5 ml-0.5" />
            </span>
          </div>
        )}

        <div className="absolute inset-x-3.5 bottom-3.5 flex items-end justify-between gap-2 text-[#FDFBF7]">
          <div className="min-w-0">
            <p className="font-serif text-[17px] md:text-lg leading-snug line-clamp-2">
              {reel.title}
            </p>
            <p className="text-[11px] text-[#F6F0E4]/85 mt-0.5 truncate">
              {reel.handle}
            </p>
          </div>
          <span className="shrink-0 w-7 h-7 rounded-full bg-[#FDFBF7]/20 backdrop-blur-sm flex items-center justify-center">
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3.5 h-3.5 ml-0.5" />
            )}
          </span>
        </div>
      </div>

      <a
        href={reel.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1.5 min-h-[44px] inline-flex items-center justify-center gap-2 text-[11px] tracking-[0.16em] uppercase text-[#80672D] hover:text-[#2B2723] transition-colors"
      >
        <InstagramIcon className="w-3.5 h-3.5" />
        <span>Watch on Instagram</span>
      </a>
    </motion.article>
  );
}

export default function Reels() {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    Array.from(el.children).forEach((child, idx) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const dist = Math.abs(center - childCenter);
      if (dist < minDist) {
        minDist = dist;
        closest = idx;
      }
    });
    setActiveIndex(closest);
  };

  const scrollToReel = (idx) => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.children[idx];
    if (card) {
      el.scrollTo({
        left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2,
        behavior: 'smooth',
      });
      setActiveIndex(idx);
    }
  };

  return (
    <section
      id="reels"
      className="relative bg-[#FDFBF7] pt-10 pb-8 md:pt-14 md:pb-12 overflow-x-clip"
    >
      {/* Soft parting curtain reveal (transform scaleY only, never blocks clicks or hides peeking mobile reels) */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { scaleY: 1, opacity: 0.85 }}
        whileInView={{ scaleY: 0, opacity: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 z-20 origin-top bg-[#F6F0E4] will-change-transform"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto mb-7 md:mb-12"
        >
          <p className="text-[11px] tracking-[0.28em] md:tracking-[0.32em] uppercase text-[#80672D] inline-flex items-center gap-3 mb-2.5 md:mb-3">
            <span className="w-6 h-[1px] bg-[#B89B55]" />
            <span>In Motion</span>
            <span className="w-6 h-[1px] bg-[#B89B55]" />
          </p>
          <h2 className="font-serif text-[32px] md:text-[clamp(2.5rem,5vw,3.6rem)] leading-[1.08] text-[#2B2723]">
            Reels &amp; Highlights
          </h2>
          <p className="mt-2 md:mt-3 text-[15px] md:text-base text-[#2B2723]/75">
            Tap any reel to pause or unmute.
          </p>
        </motion.div>

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex lg:grid lg:grid-cols-5 gap-4 md:gap-5 overflow-x-auto overflow-y-hidden lg:overflow-visible no-scrollbar snap-x snap-mandatory -mx-5 px-[14vw] sm:px-[calc(50%-150px)] lg:mx-0 lg:px-0"
        >
          {REELS.map((reel, idx) => (
            <ReelCard
              key={reel.id}
              reel={reel}
              index={idx}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>

        {/* Mobile reel indicator dots so visitors see multiple reels immediately */}
        <div
          className="lg:hidden mt-3 flex items-center justify-center gap-1"
          aria-label="Reels navigation"
        >
          {REELS.map((reel, idx) => (
            <button
              key={reel.id}
              type="button"
              onClick={() => scrollToReel(idx)}
              aria-label={`View reel ${idx + 1}: ${reel.title}`}
              className="min-w-[24px] min-h-[28px] flex items-center justify-center cursor-pointer"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'w-6 bg-[#B89B55]' : 'w-1.5 bg-[#B89B55]/35'
                }`}
              />
            </button>
          ))}
        </div>

        <div className="mt-6 md:mt-12 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3">
          {BOUTIQUE_INFO.instagramLinks.map((ig) => (
            <a
              key={ig.url}
              href={ig.url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] inline-flex items-center justify-center gap-2.5 rounded-full border border-[#B89B55] bg-[#FDFBF7] hover:bg-[#B89B55] text-[#2B2723] px-6 py-3 text-[11px] font-medium tracking-[0.18em] uppercase transition-all duration-300"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>Follow {ig.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
