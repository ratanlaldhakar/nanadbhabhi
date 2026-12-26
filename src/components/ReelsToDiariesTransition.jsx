import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { POLAROID_MEDIA } from '../data/boutiqueData';

const POLAROID_ITEMS = [
  {
    src: POLAROID_MEDIA.diary4,
    alt: 'NB client moment',
    desktopOnly: true,
    z: 10,
    xStart: 0,
    xEnd: -270,
    yEnd: 22,
    rStart: -5,
    rEnd: -12,
  },
  {
    src: POLAROID_MEDIA.diary1,
    alt: 'In-studio tailoring moment',
    desktopOnly: false,
    z: 20,
    xStart: 0,
    xEndDesktop: -138,
    xEndMobile: -92,
    yEnd: 8,
    rStart: -2.5,
    rEnd: -6.5,
  },
  {
    src: POLAROID_MEDIA.diary2,
    alt: 'NB family celebration moment',
    desktopOnly: false,
    z: 30,
    xStart: 0,
    xEndDesktop: 0,
    xEndMobile: 0,
    yEnd: 0,
    rStart: 0,
    rEnd: 0,
  },
  {
    src: POLAROID_MEDIA.diary3,
    alt: 'Happy NB client handover',
    desktopOnly: false,
    z: 20,
    xStart: 0,
    xEndDesktop: 138,
    xEndMobile: 92,
    yEnd: 8,
    rStart: 2.5,
    rEnd: 6.5,
  },
  {
    src: POLAROID_MEDIA.south1,
    alt: 'NB bridal portrait',
    desktopOnly: true,
    z: 10,
    xStart: 0,
    xEnd: 270,
    yEnd: 22,
    rStart: 5,
    rEnd: 12,
  },
];

function PolaroidCard({ item, progress, shouldReduceMotion, isMobileLayout = false }) {
  const targetX = isMobileLayout
    ? item.xEndMobile ?? 0
    : item.xEndDesktop ?? item.xEnd ?? 0;

  const x = useTransform(progress, [0.1, 0.85], [item.xStart, targetX]);
  const y = useTransform(progress, [0.1, 0.85], [0, item.yEnd]);
  const rotate = useTransform(progress, [0.1, 0.85], [item.rStart, item.rEnd]);

  const animStyle = shouldReduceMotion
    ? { x: targetX, y: item.yEnd, rotate: item.rEnd, zIndex: item.z }
    : { x, y, rotate, zIndex: item.z };

  return (
    <motion.div
      style={animStyle}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform"
    >
      <div className="bg-[#FDFBF7] p-1.5 pb-5 md:p-2 md:pb-6 rounded-[3px] border border-[#B89B55]/25 shadow-[0_14px_34px_rgba(43,39,35,0.12)] w-[112px] sm:w-[134px] md:w-[164px]">
        <div className="aspect-[3/4] overflow-hidden bg-[#F6F0E4]">
          <img
            src={item.src}
            alt={item.alt}
            loading="lazy"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function ReelsToDiariesTransition() {
  const bandRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ['start 0.92', 'center 0.45'],
  });

  const lineProgress = useTransform(scrollYProgress, [0.45, 0.95], [0, 1]);

  return (
    <div
      ref={bandRef}
      className="relative bg-[#FDFBF7] pt-6 pb-8 md:pt-8 md:pb-12 overflow-x-clip"
    >
      <div className="max-w-5xl mx-auto px-5 text-center">
        {/* Desktop: 5 Polaroids fanning out on scroll */}
        <div className="hidden md:block relative h-[270px] w-full">
          {POLAROID_ITEMS.map((item, idx) => (
            <PolaroidCard
              key={`desk-${idx}`}
              item={item}
              progress={scrollYProgress}
              shouldReduceMotion={shouldReduceMotion}
              isMobileLayout={false}
            />
          ))}
        </div>

        {/* Mobile: 3 Polaroids fanning out on scroll */}
        <div className="md:hidden relative h-[205px] w-full">
          {POLAROID_ITEMS.filter((item) => !item.desktopOnly).map((item, idx) => (
            <PolaroidCard
              key={`mob-${idx}`}
              item={item}
              progress={scrollYProgress}
              shouldReduceMotion={shouldReduceMotion}
              isMobileLayout={true}
            />
          ))}
        </div>

        {/* Italic serif line + self-drawing gold SVG underline */}
        <div className="mt-4 md:mt-5 inline-flex flex-col items-center">
          <p className="font-serif italic text-[22px] sm:text-[26px] md:text-[32px] text-[#2B2723] leading-snug">
            Moments our clients cherish
          </p>
          <svg
            viewBox="0 0 260 12"
            fill="none"
            aria-hidden="true"
            className="w-[180px] sm:w-[220px] md:w-[250px] h-3 mt-1 overflow-visible"
          >
            <motion.path
              d="M2 7 Q130 1 258 7"
              stroke="#B89B55"
              strokeWidth="1.4"
              strokeLinecap="round"
              style={
                shouldReduceMotion
                  ? { pathLength: 1 }
                  : { pathLength: lineProgress }
              }
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
