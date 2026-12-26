import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Play } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/boutiqueData';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { NAVBAR_SCROLL_OFFSET } from '../config/smoothScroll';

// Repeat existing gallery frames so the tilted film strip spans seamlessly on ultrawide screens
const STRIP_FRAMES = [...GALLERY_ITEMS, ...GALLERY_ITEMS, ...GALLERY_ITEMS.slice(0, 4)];

function SprocketRow() {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-between gap-4 px-3 py-1.5 w-full"
    >
      {Array.from({ length: 42 }).map((_, i) => (
        <span
          key={i}
          className="shrink-0 w-3.5 h-2 rounded-[2px] border border-[#B89B55]/55 bg-[#FDFBF7]/60"
        />
      ))}
    </div>
  );
}

export default function GalleryToReelsTransition() {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const smoothScroll = useSmoothScroll();

  // Scroll-scrubbed sideways glide (reverses naturally when scrolling up)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const stripX = useTransform(scrollYProgress, [0, 1], ['-8%', '4%']);

  const scrollToReels = () => {
    smoothScroll?.scrollTo('#reels', { offset: NAVBAR_SCROLL_OFFSET });
  };

  return (
    <div
      ref={containerRef}
      className="relative bg-gradient-to-b from-[#F6F0E4] via-[#F6F0E4] to-[#FDFBF7] py-10 md:py-14 overflow-x-clip"
    >
      {/* Tilted 2deg Film-Strip Band */}
      <div className="relative -rotate-2 -mx-6 md:-mx-10 border-y border-[#B89B55]/55 bg-[#EFE6D2] shadow-[0_14px_38px_rgba(43,39,35,0.06)] overflow-hidden">
        <SprocketRow />

        <motion.div
          style={shouldReduceMotion ? undefined : { x: stripX }}
          className="flex items-center gap-3 md:gap-4 py-2 px-2 w-max will-change-transform"
        >
          {STRIP_FRAMES.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="shrink-0 w-[72px] sm:w-[88px] md:w-[104px] aspect-[3/4] overflow-hidden rounded-t-[44px] rounded-b-[4px] border border-[#B89B55]/35 bg-[#FDFBF7]"
            >
              <img
                src={item.src}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>
          ))}
        </motion.div>

        <SprocketRow />
      </div>

      {/* Centred Round Gold Play Button with Slowly Rotating Text */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <button
          type="button"
          onClick={scrollToReels}
          aria-label="Watch Our Reels"
          className="pointer-events-auto relative w-[112px] h-[112px] md:w-[126px] md:h-[126px] flex items-center justify-center rounded-full bg-[#FDFBF7]/92 backdrop-blur-md border border-[#B89B55]/45 shadow-[0_14px_36px_rgba(43,39,35,0.14)] cursor-pointer group active:scale-95 transition-transform"
        >
          {/* Slowly Rotating Circular Text */}
          <motion.svg
            viewBox="0 0 120 120"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full"
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          >
            <defs>
              <path
                id="reels-badge-circle"
                d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
              />
            </defs>
            <text
              fill="#80672D"
              fontSize="8.8"
              fontWeight="500"
              letterSpacing="2.6"
              className="uppercase font-sans"
            >
              <textPath href="#reels-badge-circle" startOffset="0%">
                WATCH OUR REELS • WATCH OUR REELS •
              </textPath>
            </text>
          </motion.svg>

          {/* Center Round Gold Play Icon */}
          <span className="relative z-10 w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#B89B55] group-hover:bg-[#a98d49] text-[#2B2723] flex items-center justify-center shadow-[0_8px_20px_rgba(184,155,85,0.38)] transition-colors">
            <Play className="w-5 h-5 ml-0.5 fill-current" />
          </span>
        </button>
      </div>
    </div>
  );
}
