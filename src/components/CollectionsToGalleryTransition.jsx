import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

const MARQUEE_WORDS = [
  'Bridal',
  'Lehenga',
  'Saree',
  'Anarkali',
  'Party Wear',
  'Custom Made',
];

/**
 * Small crisp sewing needle SVG icon (node to bespoke tailoring).
 */
function NeedleIcon({ className = 'w-6 h-6' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Needle body */}
      <path
        d="M5 27 L25 7 C26.6 5.4 28.4 7.2 26.8 8.8 L6.8 28.8"
        stroke="#80672D"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Eye of the needle */}
      <ellipse
        cx="23.5"
        cy="8.5"
        rx="1.6"
        ry="3.2"
        transform="rotate(45 23.5 8.5)"
        stroke="#B89B55"
        strokeWidth="1"
      />
    </svg>
  );
}

function MarqueeTrack() {
  return (
    <div className="flex items-center shrink-0">
      {MARQUEE_WORDS.map((word, idx) => (
        <span key={word} className="inline-flex items-center shrink-0">
          <span
            className={`font-serif italic text-[28px] sm:text-[34px] md:text-[42px] leading-none px-4 sm:px-6 whitespace-nowrap ${
              idx % 2 === 0 ? 'text-[#80672D]' : 'text-[#2B2723]'
            }`}
          >
            {word}
          </span>
          <span
            aria-hidden="true"
            className="text-[#B89B55] text-[14px] md:text-[18px] leading-none select-none"
          >
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

export default function CollectionsToGalleryTransition() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  // Thread drawing progress tied directly to scroll
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.9', 'end 0.3'],
  });
  const threadProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const needleOpacity = useTransform(threadProgress, [0.15, 0.55], [0, 1]);
  const needleX = useTransform(threadProgress, [0, 1], [-18, 0]);

  // Continuous marquee that reverses direction smoothly with scroll direction
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  });
  const velocityFactor = useTransform(smoothVelocity, [-1200, 0, 1200], [-3, 0, 3], {
    clamp: true,
  });
  const directionRef = useRef(-1); // -1 = drifting left

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion) return;
    const vf = velocityFactor.get();
    if (vf < -0.05) {
      directionRef.current = 1; // scrolling up -> drift right
    } else if (vf > 0.05) {
      directionRef.current = -1; // scrolling down -> drift left
    }

    // Gentle base speed (% per second) + subtle boost from scroll velocity
    const speed = 2.6 + Math.abs(vf) * 1.4;
    let nextX = baseX.get() + directionRef.current * speed * (delta / 1000);

    // Seamless loop across two identical tracks (0% -> -50%)
    if (nextX <= -50) nextX += 50;
    if (nextX > 0) nextX -= 50;
    baseX.set(nextX);
  });

  const trackX = useTransform(baseX, (v) => `${v}%`);

  return (
    <div
      ref={sectionRef}
      className="relative bg-[#FDFBF7] pt-4 pb-8 md:pt-6 md:pb-12 overflow-x-clip"
    >
      {/* 1. Gold Thread Line Drawing Itself on Scroll + Small Needle Icon */}
      <div className="max-w-3xl mx-auto px-6 md:px-10 mb-8 md:mb-10 flex items-center justify-center gap-2">
        <svg
          viewBox="0 0 640 32"
          fill="none"
          aria-hidden="true"
          className="w-full h-7 overflow-visible"
        >
          {/* Subtle dashed guide track */}
          <path
            d="M4 16 C120 4, 210 28, 320 16 C430 4, 520 28, 636 16"
            stroke="#B89B55"
            strokeOpacity="0.18"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          {/* Animated gold thread */}
          <motion.path
            d="M4 16 C120 4, 210 28, 320 16 C430 4, 520 28, 636 16"
            stroke="#B89B55"
            strokeWidth="1.35"
            strokeLinecap="round"
            style={
              shouldReduceMotion
                ? { pathLength: 1 }
                : { pathLength: threadProgress }
            }
          />
        </svg>

        <motion.span
          style={
            shouldReduceMotion
              ? undefined
              : { opacity: needleOpacity, x: needleX }
          }
          className="shrink-0 -ml-2 -mt-2 will-change-transform"
        >
          <NeedleIcon className="w-6 h-6 md:w-7 md:h-7" />
        </motion.span>
      </div>

      {/* 2. Seamless Continuous Italic Serif Marquee Ribbon */}
      <div
        className="w-full overflow-hidden border-y border-[#B89B55]/40 bg-[#FDFBF7] py-4 md:py-5"
        aria-label="Bridal, Lehenga, Saree, Anarkali, Party Wear, Custom Made"
      >
        <motion.div
          style={shouldReduceMotion ? undefined : { x: trackX }}
          className="flex w-max will-change-transform"
        >
          <MarqueeTrack />
          <MarqueeTrack />
          <MarqueeTrack />
          <MarqueeTrack />
        </motion.div>
      </div>
    </div>
  );
}
