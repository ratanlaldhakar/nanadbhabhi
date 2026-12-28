import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import {
  COLLECTION_CATEGORIES,
  PRODUCTS,
  isPlaceholderText,
} from '../data/boutiqueData';

const ITEMS_PER_PAGE = 8;
const PEAK_FROM_BOTTOM_RATIO = (80 - 13) / 80; // Exact peak of M0,48 Q720,-22 1440,48 inside viewBox 0 0 1440 80

/**
 * Product card with scroll-linked opacity & transform reveal (one by one, reverses on scroll up).
 */
function LookbookCard({ product, idx, shouldReduceMotion }) {
  const cardRef = useRef(null);
  const isMiddleColDesktop = idx % 4 === 1 || idx % 4 === 2;
  const serial = String(idx + 1).padStart(2, '0');

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 0.98', 'start 0.62'],
  });

  // Gentle column stagger while staying strictly tied to scroll position
  const colDelay = Math.min(idx % 4, 3) * 0.1;
  const cardOpacity = useTransform(scrollYProgress, [colDelay, Math.min(colDelay + 0.6, 1)], [0, 1]);
  const cardY = useTransform(scrollYProgress, [colDelay, Math.min(colDelay + 0.6, 1)], [30, 0]);

  return (
    <motion.article
      ref={cardRef}
      layout
      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      transition={{
        layout: { type: 'spring', stiffness: 280, damping: 30 },
      }}
      className={`group flex flex-col ${
        isMiddleColDesktop ? 'lg:translate-y-12' : ''
      }`}
    >
      <motion.div
        style={shouldReduceMotion ? undefined : { opacity: cardOpacity, y: cardY }}
        className="will-change-transform"
      >
        <Link
          to={`/collections/${product.id}`}
          className="flex flex-col focus:outline-none"
        >
          {/* Tall 3:4 Arched Image Frame */}
          <div className="relative overflow-hidden rounded-t-[11.25rem] rounded-b-sm bg-[#F6F0E4] aspect-[3/4]">
            <div className="relative w-full h-full">
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                className={`w-full h-full object-cover transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 ${
                  product.imagePosition || 'object-top'
                } ${product.secondaryImage ? 'group-hover:opacity-0' : ''}`}
              />

              {product.secondaryImage && (
                <img
                  src={product.secondaryImage}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-top opacity-0 transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:scale-105"
                />
              )}
            </div>

            {/* Soft gradient + sliding "View Details" button on desktop hover */}
            <div className="hidden md:flex absolute inset-x-0 bottom-0 pt-14 pb-5 px-4 bg-gradient-to-t from-[#FDFBF7]/92 via-[#FDFBF7]/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 items-end justify-center">
              <span className="translate-y-3 group-hover:translate-y-0 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center justify-center rounded-full bg-[#FDFBF7]/92 backdrop-blur-sm border border-[#B89B55]/55 px-5 py-2 text-[10px] font-medium tracking-[0.22em] uppercase text-[#2B2723] shadow-[0_6px_18px_rgba(43,39,35,0.1)]">
                View Details
              </span>
            </div>
          </div>

          {/* Minimal Lookbook Caption: Serial, Serif Title, Colour */}
          <div className="pt-3.5 md:pt-4 flex flex-col items-start">
            <span className="text-[10px] tracking-[0.26em] text-[#80672D] font-medium">
              {serial}
            </span>
            <h3 className="mt-1 font-serif text-[17px] md:text-[1.3125rem] text-[#2B2723] group-hover:text-[#80672D] transition-colors leading-snug line-clamp-2">
              {product.name}
            </h3>
            {!isPlaceholderText(product.colours) && (
              <p className="mt-0.5 text-[11px] md:text-[12px] tracking-[0.06em] text-[#2B2723]/60 truncate w-full">
                {product.colours}
              </p>
            )}
          </div>
        </Link>
      </motion.div>
    </motion.article>
  );
}

export default function Collections() {
  const sectionRef = useRef(null);
  const archRef = useRef(null);
  const headerRef = useRef(null);
  const [archHeight, setArchHeight] = useState(64);
  const [activeCategory, setActiveCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const shouldReduceMotion = useReducedMotion();

  // Track exact arch wrapper height so the centre gold diamond stays pinned to the curve peak on all widths
  useEffect(() => {
    const el = archRef.current;
    if (!el) return;
    const measure = () => setArchHeight(el.getBoundingClientRect().height || 64);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Scroll-scrubbed curve flattening + centre-out antique gold stroke drawing
  const { scrollYProgress: curveProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.96', 'start 0.18'],
  });

  // Deeper curve -> gentler curve using GPU scaleY (bottom origin stays flush with #FDFBF7 below)
  const curveScaleY = useTransform(curveProgress, [0, 1], [1.45, 0.85]);
  // Gold diamond pops at peak first, then thin gold line draws outward from centre to both sides
  const diamondOpacity = useTransform(curveProgress, [0.06, 0.24], [0, 1]);
  const diamondScale = useTransform(curveProgress, [0.06, 0.28], [0.2, 1]);
  const diamondY = useTransform(
    curveScaleY,
    (sy) => PEAK_FROM_BOTTOM_RATIO * archHeight * (1 - sy)
  );
  const goldLineLength = useTransform(curveProgress, [0.16, 0.88], [0, 1]);

  // Subtle upward slide of Collections content over Our Story (reversible on scroll)
  const sectionSlideY = useTransform(curveProgress, [0, 1], [26, 0]);

  // Sequential scroll-linked header & filter tabs reveal (reverses smoothly when scrolling up)
  const { scrollYProgress: headerProgress } = useScroll({
    target: headerRef,
    offset: ['start 0.95', 'start 0.28'],
  });

  const labelOpacity = useTransform(headerProgress, [0.02, 0.3], [0, 1]);
  const labelY = useTransform(headerProgress, [0.02, 0.3], [16, 0]);

  const titleOpacity = useTransform(headerProgress, [0.14, 0.44], [0, 1]);
  const titleY = useTransform(headerProgress, [0.14, 0.44], [22, 0]);

  const descOpacity = useTransform(headerProgress, [0.28, 0.58], [0, 1]);
  const descY = useTransform(headerProgress, [0.28, 0.58], [16, 0]);

  const tabsOpacity = useTransform(headerProgress, [0.44, 0.78], [0, 1]);
  const tabsY = useTransform(headerProgress, [0.44, 0.78], [14, 0]);

  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter(
          (item) =>
            item.category === activeCategory ||
            (item.tags && item.tags.includes(activeCategory))
        );

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const remainingCount = filteredProducts.length - visibleProducts.length;

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setVisibleCount(ITEMS_PER_PAGE);
  };

  return (
    <section
      ref={sectionRef}
      id="collections"
      className="relative z-20 -mt-14 md:-mt-24 bg-transparent overflow-x-clip"
    >
      {/* Seamless Arch-Shaped Top Edge: Our Story (#F6F0E4) shows directly behind with NO flat strip or hard line */}
      <div
        ref={archRef}
        className="relative w-full h-11 sm:h-14 md:h-16 lg:h-[4.625rem] mb-[-1px] pointer-events-none"
        aria-hidden="true"
      >
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : { scaleY: curveScaleY, transformOrigin: 'bottom center' }
          }
          className="absolute inset-0 will-change-transform"
        >
          <svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            className="block w-full h-full overflow-visible"
          >
            {/* Warm white arch surface matching #FDFBF7 below */}
            <path
              d="M0,81 L0,48 Q720,-22 1440,48 L1440,81 Z"
              fill="#FDFBF7"
            />
            {/* Thin antique gold curve drawing outward from exact centre (720,13) to LEFT edge */}
            <motion.path
              d="M720,13 Q360,13 0,48"
              fill="none"
              stroke="#B89B55"
              strokeWidth="1.4"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={shouldReduceMotion ? { pathLength: 1 } : { pathLength: goldLineLength }}
            />
            {/* Thin antique gold curve drawing outward from exact centre (720,13) to RIGHT edge */}
            <motion.path
              d="M720,13 Q1080,13 1440,48"
              fill="none"
              stroke="#B89B55"
              strokeWidth="1.4"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={shouldReduceMotion ? { pathLength: 1 } : { pathLength: goldLineLength }}
            />
          </svg>
        </motion.div>

        {/* Small crisp gold diamond pinned to the exact curve peak (never warped by SVG aspect ratio) */}
        <motion.span
          style={
            shouldReduceMotion
              ? { top: `${(13 / 80) * 100}%` }
              : {
                  top: `${(13 / 80) * 100}%`,
                  y: diamondY,
                  opacity: diamondOpacity,
                  scale: diamondScale,
                }
          }
          className="absolute left-1/2 -ml-[4px] -mt-[4px] w-2 h-2 rotate-45 bg-[#B89B55] shadow-[0_0_8px_rgba(184,155,85,0.45)] will-change-transform"
        />
      </div>

      {/* Main Lookbook Content (glides up slightly over Our Story as you scroll) */}
      <div className="bg-[#FDFBF7] pt-6 pb-10 md:pt-10 md:pb-14">
        <motion.div
          style={shouldReduceMotion ? undefined : { y: sectionSlideY }}
          className="will-change-transform"
        >
          <div ref={headerRef} className="max-w-[87.5rem] mx-auto px-5 md:px-8 lg:px-14">
            {/* Header: scroll-linked sequential reveal (Label -> Heading -> Text) */}
            <div className="text-center max-w-2xl mx-auto">
              <motion.p
                style={shouldReduceMotion ? undefined : { opacity: labelOpacity, y: labelY }}
                className="text-[11px] tracking-[0.32em] uppercase text-[#80672D] inline-flex items-center gap-3 mb-3 will-change-transform"
              >
                <span className="w-7 h-[1px] bg-[#B89B55]" />
                <span>The Lookbook</span>
                <span className="w-7 h-[1px] bg-[#B89B55]" />
              </motion.p>

              <motion.h2
                style={shouldReduceMotion ? undefined : { opacity: titleOpacity, y: titleY }}
                className="font-serif text-[36px] md:text-[3.5rem] lg:text-[4rem] leading-[1.05] text-[#2B2723] will-change-transform"
              >
                Our <span className="italic text-[#5A0F24]">Collections</span>
              </motion.h2>

              <motion.p
                style={shouldReduceMotion ? undefined : { opacity: descOpacity, y: descY }}
                className="mt-3 text-[15px] md:text-[1.0625rem] text-[#2B2723]/70 will-change-transform"
              >
                Curated bridal, ethnic, and party wear — tap any silhouette for details
                and custom WhatsApp enquiries.
              </motion.p>
            </div>
          </div>

          {/* Minimal Text Filter Tabs with Sliding Gold Underline (normal page flow) */}
          <motion.div
            style={shouldReduceMotion ? undefined : { opacity: tabsOpacity, y: tabsY }}
            className="mt-7 md:mt-10 bg-[#FDFBF7] border-b border-[#B89B55]/18 will-change-transform"
          >
            <div className="max-w-[87.5rem] mx-auto px-5 md:px-8 lg:px-14">
              <div
                className="flex items-center justify-start sm:justify-center gap-6 md:gap-9 overflow-x-auto no-scrollbar"
                role="tablist"
                aria-label="Filter collection by category"
              >
                {COLLECTION_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleCategoryChange(category)}
                      className={`relative shrink-0 min-h-[46px] py-3.5 text-[11px] md:text-[12px] tracking-[0.22em] uppercase transition-colors cursor-pointer ${
                        isActive
                          ? 'text-[#2B2723] font-medium'
                          : 'text-[#2B2723]/55 hover:text-[#80672D]'
                      }`}
                    >
                      <span>{category}</span>
                      {isActive && (
                        <motion.span
                          layoutId="collections-active-tab"
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 380, damping: 34 }
                          }
                          className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#B89B55]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Editorial Lookbook Grid */}
          <div className="max-w-[87.5rem] mx-auto px-5 md:px-8 lg:px-14">
            <motion.div
              layout
              className="mt-8 md:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 md:gap-x-7 md:gap-y-12 lg:pb-12"
            >
              <AnimatePresence mode="popLayout">
                {visibleProducts.map((product, idx) => (
                  <LookbookCard
                    key={product.id}
                    product={product}
                    idx={idx}
                    shouldReduceMotion={shouldReduceMotion}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            {/* "View More" button when > 8 items match */}
            {remainingCount > 0 && (
              <div className="mt-10 md:mt-14 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + ITEMS_PER_PAGE)}
                  className="min-h-[48px] rounded-full border border-[#B89B55] bg-[#FDFBF7] hover:bg-[#B89B55] text-[#2B2723] px-9 py-3 text-[11px] font-medium tracking-[0.22em] uppercase transition-all duration-300 cursor-pointer"
                >
                  View More ({remainingCount})
                </button>
              </div>
            )}

            {filteredProducts.length === 0 && (
              <div className="text-center py-14 text-[15px] text-[#80672D]">
                Message us on WhatsApp for custom designs in this category.
              </div>
            )}

            {/* Elegant button linking to the dedicated /collections page */}
            <div className="mt-12 md:mt-16 flex justify-center">
              <Link
                to="/collections"
                className="group min-h-[50px] inline-flex items-center justify-center gap-3 rounded-full border border-[#B89B55] bg-[#FDFBF7] hover:bg-[#B89B55] text-[#2B2723] px-9 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase transition-all duration-300 shadow-[0_8px_24px_rgba(184,155,85,0.14)]"
              >
                <span>View All Collections</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
