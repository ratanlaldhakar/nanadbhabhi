import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { MapPin, Scissors, Sparkles } from 'lucide-react';
import {
  ABOUT_CONTENT,
  STORY_MODEL_IMAGE as STORY_MODEL_SRC,
  isPlaceholderText,
} from '../data/boutiqueData';

const DESKTOP_HIGHLIGHT_CARDS = [
  {
    icon: Scissors,
    title: 'Custom Fitting',
    line: 'Tailored to your exact measurements and drape.',
  },
  {
    icon: Sparkles,
    title: 'Fabric & Embroidery',
    line: 'Curated weaves, zari accents, and fine handwork.',
  },
  {
    icon: MapPin,
    title: 'Visit in Bapu Nagar',
    line: 'Personal styling consultations in Bhilwara.',
  },
];

/**
 * Delicate Rajasthani mandala / jaali filigree corner ornament (pure SVG linework).
 */
function JaaliMandalaCorner() {
  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      aria-hidden="true"
      className="hidden md:block pointer-events-none select-none absolute -top-20 -right-20 w-[26.25rem] lg:w-[31.25rem] h-[26.25rem] lg:h-[31.25rem] text-[#B89B55] opacity-[0.11]"
    >
      <circle cx="180" cy="180" r="168" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="180" cy="180" r="144" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 5" />
      <circle cx="180" cy="180" r="118" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="180" cy="180" r="88" stroke="currentColor" strokeWidth="0.6" />
      <circle cx="180" cy="180" r="56" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="180" cy="180" r="26" stroke="currentColor" strokeWidth="0.6" />
      {/* 12 symmetrical petal arches */}
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 30} 180 180)`}>
          <path
            d="M180 12 C196 42, 206 62, 180 92 C154 62, 164 42, 180 12 Z"
            stroke="currentColor"
            strokeWidth="0.7"
          />
          <path
            d="M180 62 C192 84, 198 100, 180 124 C162 100, 168 84, 180 62 Z"
            stroke="currentColor"
            strokeWidth="0.55"
          />
          <circle cx="180" cy="36" r="2.2" fill="currentColor" />
          <line x1="180" y1="124" x2="180" y2="154" stroke="currentColor" strokeWidth="0.5" />
        </g>
      ))}
      {/* Subtle diamond lattice */}
      {Array.from({ length: 6 }).map((_, i) => (
        <rect
          key={`sq-${i}`}
          x="102"
          y="102"
          width="156"
          height="156"
          transform={`rotate(${i * 15} 180 180)`}
          stroke="currentColor"
          strokeWidth="0.35"
        />
      ))}
    </svg>
  );
}

/**
 * 3D Pop-Out Arch visual for the Our Story section.
 * Uses two pixel-locked layers of the same transparent-background PNG:
 * - Lower layer clipped cleanly to the arch's bottom and side edges
 * - Upper layer free to break out (head above the arch, shoulders & upper pallu)
 */
function StoryPopOutArch({ archStyle, modelStyle, size = 'mobile' }) {
  const modelImgClasses =
    'pointer-events-none select-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[108%] w-auto max-w-none object-contain object-bottom';

  const outerClasses =
    size === 'desktop'
      ? 'relative mx-auto lg:mx-0 pt-[4.375rem] pb-4 flex justify-center'
      : 'relative mx-auto w-[85%] max-w-[330px] pt-[16%] pb-4';

  const archBoxClasses =
    size === 'desktop'
      ? 'relative h-[62vh] lg:h-[68vh] max-h-[40rem] min-h-[27.5rem] aspect-[4/4.5]'
      : 'relative w-full aspect-[4/4.5]';

  return (
    <div className={outerClasses}>
      {/* Tall arch coordinate container proportioned harmoniously for the cutout (864×972) */}
      <div className={archBoxClasses}>
        {/* Layer 1: Thin antique gold outline offset 14px outside the arch (moves slower) */}
        <motion.div
          style={archStyle}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[14px] rounded-t-full border border-[#B89B55]/75 will-change-transform"
        />

        {/* Layer 2: Tall arch frame with champagne gold to ivory gradient + soft depth shadow */}
        <motion.div
          style={archStyle}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-t-full overflow-hidden border border-[#B89B55]/40 shadow-[0_22px_52px_rgba(43,39,35,0.09)] will-change-transform"
        >
          <div
            className="w-full h-full"
            style={{
              background:
                'linear-gradient(180deg, #E6D2A2 0%, #F1E3C3 42%, #F9F3E6 80%, #FDFBF7 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 28%, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 64%)',
            }}
          />
          <div className="absolute bottom-0 inset-x-0 h-14 bg-gradient-to-t from-[#2B2723]/14 via-[#2B2723]/5 to-transparent" />
        </motion.div>

        {/* Layer 3: Model parallax wrapper — rises slightly faster than the arch */}
        <motion.div
          style={modelStyle}
          className="absolute inset-0 z-10 will-change-transform pointer-events-none"
        >
          {/* Lower half: clipped cleanly at bottom edge and left/right sides of the arch */}
          <div
            className="absolute inset-0"
            style={{ clipPath: 'inset(46% 0% 0% 0%)' }}
          >
            <img
              src={STORY_MODEL_SRC}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className={modelImgClasses}
              style={{
                filter: 'drop-shadow(0 16px 24px rgba(43, 39, 35, 0.18))',
              }}
            />
          </div>

          {/* Upper half: head, shoulders & upper pallu break out freely */}
          <div
            className="absolute inset-0"
            style={{ clipPath: 'inset(-35% -28% 54% -28%)' }}
          >
            <img
              src={STORY_MODEL_SRC}
              alt="NB – Nanad Bhabhi bridal & ethnic couture model"
              loading="lazy"
              className={modelImgClasses}
              style={{
                filter: 'drop-shadow(0 16px 24px rgba(43, 39, 35, 0.18))',
              }}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function About() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const visibleParagraphs = ABOUT_CONTENT.paragraphs.filter(
    (text) => !isPlaceholderText(text)
  );

  // Scroll-scrubbed sequential reveal (works naturally forward AND in reverse)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start 0.18'],
  });

  // Full-section parallax progress for the 3D pop-out depth effect
  const { scrollYProgress: parallaxProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Sequence: 1) label -> 2) heading -> 3) photo -> 4) text (transform & opacity only)
  const labelOpacity = useTransform(scrollYProgress, [0.04, 0.34], [0, 1]);
  const labelY = useTransform(scrollYProgress, [0.04, 0.34], [18, 0]);

  const headingOpacity = useTransform(scrollYProgress, [0.14, 0.46], [0, 1]);
  const headingY = useTransform(scrollYProgress, [0.14, 0.46], [22, 0]);

  const photoOpacity = useTransform(scrollYProgress, [0.24, 0.62], [0, 1]);
  const photoY = useTransform(scrollYProgress, [0.24, 0.62], [28, 0]);

  const textOpacity = useTransform(scrollYProgress, [0.36, 0.74], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.36, 0.74], [22, 0]);

  // Subtle parallax: model rises more than the arch for convincing 3D depth
  const archY = useTransform(parallaxProgress, [0, 1], [14, -14]);
  const modelY = useTransform(parallaxProgress, [0, 1], [28, -32]);

  // Subtle exit parallax as Collections slides up over Our Story (reversible on scroll)
  const { scrollYProgress: exitProgress } = useScroll({
    target: sectionRef,
    offset: ['end end', 'end start'],
  });
  const exitY = useTransform(exitProgress, [0, 1], [0, -44]);
  const exitOpacity = useTransform(exitProgress, [0, 1], [1, 0.7]);

  const labelStyle = shouldReduceMotion ? undefined : { opacity: labelOpacity, y: labelY };
  const headingStyle = shouldReduceMotion ? undefined : { opacity: headingOpacity, y: headingY };
  const photoStyle = shouldReduceMotion ? undefined : { opacity: photoOpacity, y: photoY };
  const textStyle = shouldReduceMotion ? undefined : { opacity: textOpacity, y: textY };
  const archStyle = shouldReduceMotion ? undefined : { y: archY };
  const modelStyle = shouldReduceMotion ? undefined : { y: modelY };
  const exitStyle = shouldReduceMotion ? undefined : { y: exitY, opacity: exitOpacity };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-10 bg-[#F6F0E4] min-h-[100svh] md:min-h-[100vh] flex items-center pt-20 pb-24 md:pt-[6.25rem] md:pb-[9.5rem] overflow-x-clip"
    >
      {/* Soft faded top edge sliding seamlessly up over the sticky Hero */}
      <div
        className="pointer-events-none absolute -top-10 md:-top-12 inset-x-0 h-10 md:h-12"
        style={{
          background:
            'linear-gradient(180deg, rgba(246,240,228,0) 0%, rgba(246,240,228,0.6) 58%, #F6F0E4 100%)',
        }}
        aria-hidden="true"
      />

      {/* DESKTOP ONLY: Decorative Rajasthani jaali / mandala corner ornament clipped cleanly inside Our Story */}
      <div
        className="hidden md:block pointer-events-none select-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <JaaliMandalaCorner />
      </div>

      <motion.div
        style={exitStyle}
        className="relative z-10 max-w-7xl md:max-w-[82.5rem] mx-auto w-full px-4 md:px-10 lg:px-14 will-change-transform"
      >
        {/* MOBILE ONLY (<768px): UNCHANGED */}
        <div className="md:hidden text-center">
          {/* 1. Label */}
          <motion.p
            style={labelStyle}
            className="text-[10.5px] tracking-[0.3em] uppercase text-[#80672D] inline-flex items-center justify-center gap-3 will-change-transform"
          >
            <span className="w-7 h-[1px] bg-[#B89B55]" />
            <span>Our Story</span>
            <span className="w-7 h-[1px] bg-[#B89B55]" />
          </motion.p>

          {/* 2. Heading */}
          <motion.h2
            style={headingStyle}
            className="mt-2.5 font-serif text-[32px] leading-[1.1] text-[#2B2723] will-change-transform"
          >
            <span className="block">Crafted with Grace,</span>
            <span className="block italic text-[#5A0F24]">Tailored for You</span>
          </motion.h2>

          {/* 3. 3D Pop-Out Arch Model */}
          <motion.div style={photoStyle} className="mt-5 will-change-transform">
            <StoryPopOutArch archStyle={archStyle} modelStyle={modelStyle} size="mobile" />
          </motion.div>

          {/* 4. Text, diamond divider & highlights */}
          <motion.div style={textStyle} className="will-change-transform">
            <div className="mt-5 space-y-2.5 mx-auto">
              <p className="font-serif italic text-[19px] leading-[1.32] text-[#2B2723] max-w-xs mx-auto">
                An ethnic, bridal and party wear boutique in Bapu Nagar, Bhilwara.
              </p>
              <p className="text-[clamp(9.5px,2.75vw,13px)] leading-snug text-[#2B2723]/80 whitespace-nowrap">
                Thoughtful customisation and timeless silhouettes for every occasion.
              </p>
            </div>

            <div
              className="my-6 flex items-center justify-center gap-3 max-w-[210px] mx-auto"
              aria-hidden="true"
            >
              <span className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-[#B89B55]" />
              <span className="w-1.5 h-1.5 rotate-45 bg-[#B89B55] shrink-0" />
              <span className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-[#B89B55]" />
            </div>

            <div className="grid grid-cols-3 divide-x divide-[#B89B55]/50">
              <div className="px-1.5 flex items-center justify-center">
                <p className="font-serif text-[15px] leading-tight text-[#2B2723]">
                  Made to Measure
                </p>
              </div>
              <div className="px-1.5 flex items-center justify-center">
                <p className="font-serif text-[15px] leading-tight text-[#2B2723]">
                  Bridal &amp; Festive
                </p>
              </div>
              <div className="px-1.5 flex items-center justify-center">
                <p className="font-serif text-[15px] leading-tight text-[#2B2723]">
                  Bapu Nagar
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* DESKTOP (>=768px): Richer, fuller 1320px composition */}
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* 3. Larger 3D Pop-Out Arch Model (~75vh feel) */}
          <motion.div
            style={photoStyle}
            className="lg:col-span-6 relative will-change-transform flex justify-center"
          >
            <StoryPopOutArch archStyle={archStyle} modelStyle={modelStyle} size="desktop" />
          </motion.div>

          {/* Story Copy */}
          <div className="lg:col-span-6">
            {/* 1. Label */}
            <motion.p
              style={labelStyle}
              className="text-[11px] tracking-[0.34em] uppercase text-[#80672D] flex items-center gap-3 mb-5 will-change-transform"
            >
              <span className="w-10 h-[1px] bg-[#B89B55]" />
              <span>{ABOUT_CONTENT.eyebrow}</span>
            </motion.p>

            {/* 2. Heading (64px on large desktop) */}
            <motion.h2
              style={headingStyle}
              className="font-serif md:text-[3.25rem] lg:text-[4rem] leading-[1.06] text-[#2B2723] will-change-transform"
            >
              {ABOUT_CONTENT.heading}
            </motion.h2>

            {/* 4. Body Text (18px) + 3 Highlight Cards */}
            <motion.div style={textStyle} className="will-change-transform">
              <div className="mt-7 space-y-4 text-[1.125rem] leading-[1.68] text-[#2B2723]/80 max-w-xl">
                {visibleParagraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </div>

              <div className="gold-rule my-9" />

              {/* Three luxury highlight cards with thin gold line icons */}
              <div className="grid grid-cols-3 gap-4 lg:gap-5">
                {DESKTOP_HIGHLIGHT_CARDS.map(({ icon: Icon, title, line }) => (
                  <div
                    key={title}
                    className="bg-[#FDFBF7]/75 border border-[#B89B55]/30 hover:border-[#B89B55]/65 rounded-xl p-4 lg:p-5 transition-colors duration-300 shadow-[0_8px_24px_rgba(43,39,35,0.03)]"
                  >
                    <Icon
                      className="w-5 h-5 text-[#80672D] mb-3"
                      strokeWidth={1.35}
                    />
                    <h3 className="font-serif text-[1.1875rem] leading-snug text-[#2B2723]">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-[#2B2723]/70">
                      {line}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
