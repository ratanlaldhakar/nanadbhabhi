import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  Check,
  ChevronDown,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ALL_COLLECTION_CATEGORIES,
  COLLECTION_HERO_MEDIA,
  EDITORIAL_BREAKS,
  MOBILE_CATEGORY_THUMBS,
  PRODUCTS,
  buildWhatsAppLink,
  isPlaceholderText,
  slugifyCategory,
} from '../data/boutiqueData';
import { WhatsAppIcon } from '../components/Icons';
import { useScrollLock } from '../context/SmoothScrollContext';

const PAGE_BATCH = 9;

function JaaliCorner({ className = '' }) {
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none text-[#B89B55] ${className}`}
    >
      <circle cx="160" cy="160" r="148" stroke="currentColor" strokeWidth="0.7" />
      <circle cx="160" cy="160" r="122" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 5" />
      <circle cx="160" cy="160" r="96" stroke="currentColor" strokeWidth="0.7" />
      <circle cx="160" cy="160" r="68" stroke="currentColor" strokeWidth="0.5" />
      <circle cx="160" cy="160" r="38" stroke="currentColor" strokeWidth="0.7" />
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 30} 160 160)`}>
          <path
            d="M160 12 C174 38, 182 54, 160 80 C138 54, 146 38, 160 12 Z"
            stroke="currentColor"
            strokeWidth="0.65"
          />
          <circle cx="160" cy="34" r="1.8" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}

function DesktopMagazineCard({ product, idx, shouldReduceMotion }) {
  // Middle column (idx % 3 === 1) offset down 80px on lg+
  const isMiddleCol = idx % 3 === 1;

  return (
    <motion.article
      layout
      initial={shouldReduceMotion ? false : 'hidden'}
      whileInView="visible"
      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
      viewport={{ once: true, amount: 'some' }}
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.6,
            delay: shouldReduceMotion ? 0 : (idx % 3) * 0.1,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
      transition={{
        layout: { type: 'spring', stiffness: 280, damping: 32 },
      }}
      className={`group flex flex-col ${isMiddleCol ? 'lg:translate-y-20' : ''}`}
    >
      <Link to={`/collections/${product.id}`} className="block focus:outline-none">
        {/* Arched Frame + Hover Gold Outline */}
        <div className="relative">
          {/* Thin gold arch outline fading in cleanly on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[10px] rounded-t-[210px] rounded-b-sm border border-[#B89B55]/0 group-hover:border-[#B89B55]/75 transition-all duration-500"
          />

          <div className="relative overflow-hidden rounded-t-[200px] rounded-b-sm bg-[#F6F0E4] aspect-[3/4]">
            {/* Nested unmask wrapper driven by parent article variants */}
            <motion.div
              variants={{
                hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
                visible: {
                  clipPath: 'inset(0% 0% 0% 0%)',
                  transition: {
                    duration: 0.85,
                    delay: shouldReduceMotion ? 0 : (idx % 3) * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  },
                },
              }}
              className="relative w-full h-full"
            >
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                className={`w-full h-full object-cover transition-all duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 ${
                  product.imagePosition || 'object-top'
                } ${product.secondaryImage ? 'group-hover:opacity-0' : ''}`}
              />
              {product.secondaryImage && (
                <img
                  src={product.secondaryImage}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-top opacity-0 transition-all duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:scale-105"
                />
              )}
            </motion.div>

            {/* Solid warm ivory "View Details" pill — crisp contrast, zero dark/grey photo haze */}
            <div className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-center">
              <span className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center justify-center rounded-full bg-[#FDFBF7] border border-[#B89B55]/80 px-6 py-2.5 text-[11px] font-medium tracking-[0.2em] uppercase text-[#2B2723] shadow-[0_10px_26px_rgba(43,39,35,0.16)]">
                View Details
              </span>
            </div>
          </div>
        </div>

        {/* Centred Editorial Caption */}
        <div className="pt-5 text-center">
          <p className="text-[11px] tracking-[0.24em] uppercase text-[#80672D]">
            {product.category}
          </p>
          <h2 className="mt-1.5 font-serif text-[1.4375rem] leading-snug text-[#2B2723] group-hover:text-[#80672D] transition-colors line-clamp-2">
            {product.name}
          </h2>
          {!isPlaceholderText(product.colours) && (
            <p className="mt-1 text-[12px] tracking-[0.06em] text-[#2B2723]/60">
              {product.colours}
            </p>
          )}
        </div>
      </Link>
    </motion.article>
  );
}

function CustomOrderCard({ offset = false }) {
  return (
    <div className={`flex flex-col ${offset ? 'lg:translate-y-20' : ''}`}>
      <a
        href={buildWhatsAppLink(
          'Namaste NB – Nanad Bhabhi, I would like to request a custom order.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex flex-col items-center justify-center text-center rounded-t-[200px] rounded-b-sm bg-[#F6F0E4]/75 border border-dashed border-[#B89B55]/60 hover:border-[#B89B55] hover:bg-[#F6F0E4] aspect-[3/4] px-8 transition-all duration-300"
      >
        <span className="w-12 h-12 rounded-full border border-[#B89B55]/50 bg-[#FDFBF7] flex items-center justify-center text-[#80672D] mb-5 group-hover:scale-105 transition-transform">
          <Sparkles className="w-5 h-5" strokeWidth={1.35} />
        </span>
        <p className="text-[11px] tracking-[0.26em] uppercase text-[#80672D]">
          Made to Measure
        </p>
        <h3 className="mt-2 font-serif text-[1.875rem] leading-tight text-[#2B2723]">
          Custom <span className="italic text-[#5A0F24]">Order</span>
        </h3>
        <p className="mt-3 text-[0.875rem] leading-relaxed text-[#2B2723]/75 max-w-[14.375rem]">
          Dreaming of a unique shade, weave, or silhouette? Let&apos;s design it
          together.
        </p>
        <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#B89B55] group-hover:bg-[#a98d49] text-[#2B2723] px-6 py-2.5 text-[11px] font-medium tracking-[0.18em] uppercase transition-colors">
          <WhatsAppIcon className="w-3.5 h-3.5" />
          <span>WhatsApp Us</span>
        </span>
      </a>
    </div>
  );
}

export default function CollectionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [visibleCount, setVisibleCount] = useState(PAGE_BATCH);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [sortSheetOpen, setSortSheetOpen] = useState(false);
  const mobileSearchInputRef = useRef(null);
  const desktopHeroRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useScrollLock('collections-sort-sheet', sortSheetOpen);

  // Soft parallax for the 3 desktop hero arches
  const { scrollYProgress: heroScroll } = useScroll({
    target: desktopHeroRef,
    offset: ['start start', 'end start'],
  });
  const sideArchY = useTransform(heroScroll, [0, 1], [0, 28]);
  const centerArchY = useTransform(heroScroll, [0, 1], [0, -24]);

  const rawCategorySlug = (searchParams.get('category') || 'all').toLowerCase();
  const activeCategoryObj =
    ALL_COLLECTION_CATEGORIES.find((c) => c.slug === rawCategorySlug) ||
    ALL_COLLECTION_CATEGORIES[0];
  const activeSlug = activeCategoryObj.slug;

  useEffect(() => {
    document.title =
      activeSlug === 'all'
        ? 'The Collection | NB – Nanad Bhabhi'
        : `${activeCategoryObj.label} Collection | NB – Nanad Bhabhi`;
  }, [activeSlug, activeCategoryObj.label]);

  useEffect(() => {
    if (mobileSearchOpen && mobileSearchInputRef.current) {
      mobileSearchInputRef.current.focus();
    }
  }, [mobileSearchOpen]);

  const setCategorySlug = (slug) => {
    const next = new URLSearchParams(searchParams);
    if (!slug || slug === 'all') {
      next.delete('category');
    } else {
      next.set('category', slug);
    }
    setSearchParams(next, { replace: false });
    setVisibleCount(PAGE_BATCH);
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        activeSlug === 'all' ||
        slugifyCategory(product.category) === activeSlug ||
        (product.tags || []).some((tag) => slugifyCategory(tag) === activeSlug);

      if (!matchesCategory) return false;
      if (!query) return true;

      return [product.name, product.category, product.colours, product.description]
        .filter(Boolean)
        .some((field) => field.toLowerCase().includes(query));
    });

    if (sortBy === 'name') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return [...list].reverse();
  }, [activeSlug, searchQuery, sortBy]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const remainingCount = filteredProducts.length - visibleProducts.length;

  // Desktop magazine split: first 3 items -> full-width story band -> remaining items
  const desktopFirstRow = visibleProducts.slice(0, 3);
  const desktopRest = visibleProducts.slice(3);
  const desktopRestRemainder = desktopRest.length % 3;
  const fillAfterRest =
    desktopRest.length > 0 && desktopRestRemainder !== 0;
  const fillAfterFirstRow =
    desktopRest.length === 0 &&
    desktopFirstRow.length > 0 &&
    desktopFirstRow.length < 3;

  // Group mobile products into chunks of 4 for editorial breaks
  const mobileChunks = useMemo(() => {
    const chunks = [];
    for (let i = 0; i < visibleProducts.length; i += 4) {
      chunks.push(visibleProducts.slice(i, i + 4));
    }
    return chunks;
  }, [visibleProducts]);

  return (
    <div className="bg-[#FDFBF7] min-h-screen overflow-x-clip">
      {/* ==================== MOBILE (<768px) — UNCHANGED ==================== */}
      <div className="md:hidden">
        {/* 1. Compact full-width banner (~46svh) — image shifted slightly down so face clears floating buttons & logo */}
        <section className="relative h-[46svh] min-h-[300px] w-full overflow-hidden flex items-end bg-[#F6F0E4]">
          <img
            src={COLLECTION_HERO_MEDIA.mobileBanner}
            alt="The Collection at NB – Nanad Bhabhi"
            className="absolute inset-0 w-full h-full object-cover object-[50%_22%]"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(253,251,247,0.48) 0%, rgba(253,251,247,0.06) 28%, rgba(253,251,247,0.06) 46%, rgba(253,251,247,0.78) 78%, #FDFBF7 100%)',
            }}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full px-4 pb-5 text-center">
            <h1 className="font-serif text-[36px] leading-[1.06] text-[#2B2723]">
              The <span className="italic text-[#5A0F24]">Collection</span>
            </h1>
            <p className="mt-1.5 text-[14px] text-[#2B2723]/80">
              Bridal, ethnic &amp; custom wear from Bhilwara.
            </p>
          </div>
        </section>

        {/* 2. Swipeable round category thumbnails with gold ring on active */}
        <div className="pt-3 pb-2 overflow-x-auto no-scrollbar">
          <div className="flex items-start gap-2 px-3 w-max min-w-full justify-between sm:justify-center sm:gap-6 sm:px-4">
            {MOBILE_CATEGORY_THUMBS.map((cat) => {
              const active = activeSlug === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setCategorySlug(cat.slug)}
                  className="flex flex-col items-center gap-1.5 shrink-0 w-[56px] sm:w-[64px] cursor-pointer active:scale-95 transition-transform focus:outline-none"
                >
                  <span
                    className={`block w-14 h-14 rounded-full overflow-hidden bg-[#F6F0E4] transition-all duration-300 ${
                      active
                        ? 'ring-[1.5px] ring-[#B89B55] ring-offset-2 ring-offset-[#FDFBF7]'
                        : 'ring-1 ring-[#B89B55]/20'
                    }`}
                  >
                    <img
                      src={cat.image}
                      alt={cat.label}
                      loading="lazy"
                      className={`w-full h-full object-cover ${cat.position}`}
                    />
                  </span>
                  <span
                    className={`text-[11px] leading-tight whitespace-nowrap ${
                      active
                        ? 'text-[#5A0F24] font-medium'
                        : 'text-[#2B2723]/75'
                    }`}
                  >
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. One slim non-sticky toolbar: Piece count | Search icon + Sort */}
        <div className="mt-2 px-4 border-y border-[#B89B55]/18 bg-[#FDFBF7]">
          <div className="h-12 flex items-center justify-between gap-3">
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#80672D]">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'Piece' : 'Pieces'}
            </p>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setMobileSearchOpen((o) => !o)}
                aria-label={mobileSearchOpen ? 'Close search' : 'Search collection'}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#2B2723] active:bg-[#F6F0E4] transition-colors cursor-pointer"
              >
                {mobileSearchOpen ? (
                  <X className="w-[18px] h-[18px] text-[#80672D]" />
                ) : (
                  <Search className="w-[18px] h-[18px] text-[#80672D]" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setSortSheetOpen(true)}
                className="min-h-[44px] inline-flex items-center gap-1.5 pl-2.5 pr-1 text-[11px] font-medium tracking-[0.16em] uppercase text-[#2B2723] active:opacity-70 cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#80672D]" />
                <span>Sort</span>
              </button>
            </div>
          </div>

          {/* Expandable Search Input */}
          <AnimatePresence initial={false}>
            {mobileSearchOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="relative pb-3">
                  <Search className="w-3.5 h-3.5 text-[#80672D] absolute left-3.5 top-3.5 pointer-events-none" />
                  <input
                    ref={mobileSearchInputRef}
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search sarees, lehengas, colours..."
                    aria-label="Search collections"
                    className="w-full min-h-[42px] rounded-full bg-[#F6F0E4]/80 border border-[#B89B55]/30 pl-9 pr-9 text-[14px] text-[#2B2723] placeholder:text-[#80672D]/70 focus:outline-none focus:border-[#B89B55]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2 top-1 min-w-[34px] min-h-[34px] flex items-center justify-center text-[#80672D] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 4. 2-Column Mobile Lookbook Grid */}
        <section className="px-4 pt-5 pb-12">
          {visibleProducts.length > 0 ? (
            <div className="space-y-7">
              {mobileChunks.map((chunk, chunkIdx) => {
                const showBreak =
                  chunk.length === 4 && chunkIdx < mobileChunks.length;
                const editorial =
                  EDITORIAL_BREAKS[chunkIdx % EDITORIAL_BREAKS.length];

                return (
                  <div key={`chunk-${chunkIdx}`} className="space-y-7">
                    <div className="grid grid-cols-2 gap-x-3 gap-y-6">
                      {chunk.map((product, idx) => (
                        <motion.article
                          key={product.id}
                          initial={
                            shouldReduceMotion ? false : { opacity: 0, y: 12 }
                          }
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 'some' }}
                          transition={{
                            duration: 0.45,
                            delay: shouldReduceMotion ? 0 : (idx % 2) * 0.06,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="flex flex-col"
                        >
                          <Link
                            to={`/collections/${product.id}`}
                            className="block active:scale-[0.98] transition-transform duration-150 focus:outline-none"
                          >
                            <div className="overflow-hidden rounded-t-[140px] rounded-b-sm bg-[#F6F0E4] aspect-[3/4]">
                              <img
                                src={product.image}
                                alt={product.name}
                                loading="lazy"
                                className={`w-full h-full object-cover ${
                                  product.imagePosition || 'object-top'
                                }`}
                              />
                            </div>
                            <div className="pt-2.5">
                              <h2 className="font-serif text-[15px] leading-snug text-[#2B2723] line-clamp-2">
                                {product.name}
                              </h2>
                              {!isPlaceholderText(product.colours) && (
                                <p className="mt-0.5 text-[11px] text-[#80672D] truncate">
                                  {product.colours}
                                </p>
                              )}
                            </div>
                          </Link>
                        </motion.article>
                      ))}
                    </div>

                    {showBreak && (
                      <motion.figure
                        initial={
                          shouldReduceMotion ? false : { opacity: 0, y: 14 }
                        }
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{ duration: 0.55 }}
                        className="relative -mx-4 overflow-hidden aspect-[4/3] bg-[#F6F0E4]"
                      >
                        <img
                          src={editorial.image}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          className="w-full h-full object-cover object-top"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#2B2723]/60 via-[#2B2723]/12 to-transparent flex items-end p-5">
                          <figcaption className="font-serif italic text-[20px] leading-snug text-[#FDFBF7]">
                            {editorial.line}
                          </figcaption>
                        </div>
                      </motion.figure>
                    )}
                  </div>
                );
              })}

              {remainingCount > 0 && (
                <div className="pt-2 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + PAGE_BATCH)}
                    className="min-h-[46px] rounded-full border border-[#B89B55] bg-[#FDFBF7] text-[#2B2723] px-8 py-2.5 text-[11px] font-medium tracking-[0.2em] uppercase active:bg-[#B89B55] transition-colors cursor-pointer"
                  >
                    Load More ({remainingCount})
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-[#F6F0E4] rounded-2xl border border-[#B89B55]/30 py-12 px-5 text-center">
              <Sparkles className="w-6 h-6 text-[#B89B55] mx-auto mb-3" strokeWidth={1.4} />
              <h2 className="font-serif text-[26px] text-[#2B2723]">
                Custom Designs in{' '}
                <span className="italic text-[#5A0F24]">
                  {activeCategoryObj.label}
                </span>
              </h2>
              <p className="mt-2 text-[14px] text-[#2B2723]/75 leading-relaxed">
                {searchQuery
                  ? `No pieces matched "${searchQuery}".`
                  : 'Message us on WhatsApp for custom designs and options.'}
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={buildWhatsAppLink(
                    `Namaste NB – Nanad Bhabhi, I would like to enquire about custom ${activeCategoryObj.label} designs.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-[#B89B55] text-[#2B2723] px-6 py-2.5 text-[11px] font-medium tracking-[0.18em] uppercase"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setCategorySlug('all');
                  }}
                  className="min-h-[44px] inline-flex items-center justify-center rounded-full border border-[#B89B55] text-[#2B2723] px-6 py-2 text-[11px] font-medium tracking-[0.18em] uppercase cursor-pointer"
                >
                  Show All Pieces
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Mobile Sort Bottom Sheet */}
        <AnimatePresence>
          {sortSheetOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSortSheetOpen(false)}
              data-lenis-prevent
              className="fixed inset-0 z-50 bg-[#2B2723]/45 flex items-end"
              role="dialog"
              aria-modal="true"
              aria-label="Sort collection"
            >
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 32, stiffness: 320 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full bg-[#FDFBF7] rounded-t-3xl border-t border-[#B89B55]/35 px-5 pt-3 pb-7 safe-bottom shadow-2xl"
              >
                <div
                  className="mx-auto w-10 h-1 rounded-full bg-[#2B2723]/20 mb-4"
                  aria-hidden="true"
                />
                <div className="flex items-center justify-between pb-3 border-b border-[#B89B55]/20">
                  <h3 className="font-serif text-[22px] text-[#2B2723]">
                    Sort By
                  </h3>
                  <button
                    type="button"
                    onClick={() => setSortSheetOpen(false)}
                    aria-label="Close sort options"
                    className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-full text-[#2B2723] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-2 divide-y divide-[#B89B55]/15">
                  {[
                    { value: 'newest', label: 'Newest' },
                    { value: 'name', label: 'Name (A – Z)' },
                  ].map((option) => {
                    const selected = sortBy === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => {
                          setSortBy(option.value);
                          setSortSheetOpen(false);
                        }}
                        className="w-full min-h-[52px] flex items-center justify-between text-[15px] text-[#2B2723] active:bg-[#F6F0E4] px-1 cursor-pointer"
                      >
                        <span className={selected ? 'text-[#5A0F24] font-medium' : ''}>
                          {option.label}
                        </span>
                        {selected && <Check className="w-4 h-4 text-[#80672D]" />}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ==================== DESKTOP (>=768px) — Luxury Fashion Magazine ==================== */}
      <div className="hidden md:block">
        {/* 1. Three-Arch Editorial Hero (~90vh) with Faint Corner Jaali */}
        <section
          ref={desktopHeroRef}
          className="relative bg-[#F6F0E4] min-h-[90vh] pt-28 pb-16 lg:pt-32 lg:pb-20 flex flex-col justify-between overflow-hidden"
        >
          {/* Very faint gold jaali patterns in opposite corners */}
          <JaaliCorner className="absolute -top-24 -left-24 w-[23.75rem] lg:w-[27.5rem] h-[23.75rem] lg:h-[27.5rem] opacity-[0.09]" />
          <JaaliCorner className="absolute -bottom-24 -right-24 w-[23.75rem] lg:w-[27.5rem] h-[23.75rem] lg:h-[27.5rem] opacity-[0.09]" />

          {/* Centred Large Heading (88px at 1920px, proportional rem on laptops, no breadcrumb) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 text-center max-w-4xl mx-auto px-8"
          >
            <p className="text-[11px] tracking-[0.36em] uppercase text-[#80672D] inline-flex items-center gap-3 mb-3">
              <span className="w-7 h-[1px] bg-[#B89B55]" />
              <span>Curated Lookbook</span>
              <span className="w-7 h-[1px] bg-[#B89B55]" />
            </p>
            <h1 className="font-serif text-[3.875rem] lg:text-[5.5rem] leading-[1] text-[#2B2723] tracking-[0.01em]">
              The <span className="italic text-[#5A0F24]">Collection</span>
            </h1>
            <p className="mt-4 text-[1.0625rem] lg:text-[1.125rem] text-[#2B2723]/75">
              Timeless bridal, ethnic, and party silhouettes crafted in Bhilwara.
            </p>
          </motion.div>

          {/* Three-Arch Composition: Tall Centre Arch + Two Shorter Side Arches */}
          <div className="relative z-10 max-w-[72.5rem] mx-auto w-full px-8 lg:px-14 mt-10 lg:mt-12 grid grid-cols-3 gap-6 lg:gap-10 items-end">
            {/* Left shorter arch */}
            <motion.div
              style={shouldReduceMotion ? undefined : { y: sideArchY }}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative will-change-transform"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-[9px] rounded-t-full border border-[#B89B55]/55"
              />
              <div className="overflow-hidden rounded-t-full rounded-b-sm aspect-[3/3.6] bg-[#FDFBF7]">
                <img
                  src={COLLECTION_HERO_MEDIA.leftArch}
                  alt="Teal Bandhani silk saree"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </motion.div>

            {/* Tall centre arch */}
            <motion.div
              style={shouldReduceMotion ? undefined : { y: centerArchY }}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative will-change-transform"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-[10px] rounded-t-full border border-[#B89B55]/65"
              />
              <div className="overflow-hidden rounded-t-full rounded-b-sm aspect-[3/4.35] bg-[#FDFBF7]">
                <img
                  src={COLLECTION_HERO_MEDIA.centerArch}
                  alt="Marigold bridal silk saree"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </motion.div>

            {/* Right shorter arch */}
            <motion.div
              style={shouldReduceMotion ? undefined : { y: sideArchY }}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="relative will-change-transform"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-[9px] rounded-t-full border border-[#B89B55]/55"
              />
              <div className="overflow-hidden rounded-t-full rounded-b-sm aspect-[3/3.6] bg-[#FDFBF7]">
                <img
                  src={COLLECTION_HERO_MEDIA.rightArch}
                  alt="Mauve Heritage Border Saree"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. Static Editorial Toolbar: Centred Serif Tabs + Minimal Line Search/Sort/Count Row */}
        <div id="collection-toolbar" className="bg-[#FDFBF7] pt-12 pb-6 scroll-mt-[5.25rem]">
          <div className="max-w-[85rem] mx-auto px-8 lg:px-14">
            {/* Centred Category Tabs in Serif with Sliding Gold Underline */}
            <div
              className="flex items-center justify-center gap-8 lg:gap-12 border-b border-[#B89B55]/20"
              role="tablist"
              aria-label="Filter collection"
            >
              {ALL_COLLECTION_CATEGORIES.map((cat) => {
                const active = activeSlug === cat.slug;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategorySlug(cat.slug)}
                    className={`relative pb-4 font-serif text-[1.3125rem] lg:text-[1.4375rem] tracking-[0.02em] transition-colors cursor-pointer ${
                      active
                        ? 'text-[#5A0F24] italic'
                        : 'text-[#2B2723]/65 hover:text-[#2B2723]'
                    }`}
                  >
                    {cat.label}
                    {active && (
                      <motion.span
                        layoutId="collections-desktop-tab"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 360, damping: 32 }
                        }
                        className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#B89B55]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Minimal Line-Style Search, Sort & Count Row */}
            <div className="mt-6 flex items-center justify-between gap-6">
              <p className="text-[11px] tracking-[0.26em] uppercase text-[#80672D]">
                Showing {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'Piece' : 'Pieces'}
              </p>

              <div className="flex items-center gap-8">
                <div className="relative w-60">
                  <Search className="w-3.5 h-3.5 text-[#80672D] absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search outfits..."
                    aria-label="Search collections"
                    className="w-full bg-transparent border-0 border-b border-[#B89B55]/45 focus:border-[#B89B55] pl-6 pr-6 py-2 text-[13px] text-[#2B2723] placeholder:text-[#80672D]/70 focus:outline-none transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-0 top-1/2 -translate-y-1/2 text-[#80672D] hover:text-[#2B2723] p-1 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="relative shrink-0">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort products"
                    className="appearance-none bg-transparent border-0 border-b border-[#B89B55]/45 focus:border-[#B89B55] pl-1 pr-6 py-2 text-[12px] tracking-[0.12em] uppercase text-[#2B2723] focus:outline-none cursor-pointer"
                  >
                    <option value="newest">Newest</option>
                    <option value="name">Name (A–Z)</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-[#80672D] absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Magazine 3-Column Editorial Grid + Full-Width Story Band */}
        {visibleProducts.length > 0 ? (
          <>
            {/* First 3 Products */}
            <section className="max-w-[85rem] mx-auto px-8 lg:px-14 pt-12 pb-24 lg:pb-32">
              <motion.div
                layout
                className="grid grid-cols-3 gap-x-10 lg:gap-x-14 gap-y-16 items-start"
              >
                <AnimatePresence mode="popLayout">
                  {desktopFirstRow.map((product, idx) => (
                    <DesktopMagazineCard
                      key={product.id}
                      product={product}
                      idx={idx}
                      shouldReduceMotion={shouldReduceMotion}
                    />
                  ))}
                  {fillAfterFirstRow && (
                    <CustomOrderCard
                      key="custom-order-first"
                      offset={desktopFirstRow.length % 3 === 1}
                    />
                  )}
                </AnimatePresence>
              </motion.div>
            </section>

            {/* Full-Width Story Band After First 3 Products (70vh, full face & outfit uncropped) */}
            {desktopRest.length > 0 && (
              <section className="bg-[#F6F0E4] my-4">
                <div className="max-w-[85rem] mx-auto min-h-[70vh] grid grid-cols-12 items-center">
                  <div className="col-span-6 px-8 py-10 flex items-center justify-center bg-[#F6F0E4]">
                    <img
                      src={COLLECTION_HERO_MEDIA.desktopStoryBand}
                      alt="NB – Nanad Bhabhi bridal drape"
                      loading="lazy"
                      className="max-h-[58vh] w-auto object-contain rounded-t-full rounded-b-sm shadow-[0_22px_50px_rgba(43,39,35,0.12)]"
                    />
                  </div>
                  <div className="col-span-6 px-10 lg:px-20 py-14">
                    <p className="text-[11px] tracking-[0.34em] uppercase text-[#80672D] mb-4 flex items-center gap-3">
                      <span className="w-8 h-[1px] bg-[#B89B55]" />
                      <span>The Atelier Note</span>
                    </p>
                    <blockquote className="font-serif italic text-[2rem] lg:text-[2.75rem] leading-[1.2] text-[#2B2723]">
                      “Every drape carries a story — tailored to feel
                      effortlessly yours.”
                    </blockquote>
                    <p className="mt-5 text-[0.9375rem] text-[#2B2723]/70">
                      NB – Nanad Bhabhi · Bapu Nagar, Bhilwara
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* Remaining Products + Custom Order Filler If Last Row Is Incomplete */}
            {desktopRest.length > 0 && (
              <section className="max-w-[85rem] mx-auto px-8 lg:px-14 pt-20 pb-32">
                <motion.div
                  layout
                  className="grid grid-cols-3 gap-x-10 lg:gap-x-14 gap-y-20 items-start"
                >
                  <AnimatePresence mode="popLayout">
                    {desktopRest.map((product, idx) => (
                      <DesktopMagazineCard
                        key={product.id}
                        product={product}
                        idx={idx}
                        shouldReduceMotion={shouldReduceMotion}
                      />
                    ))}
                    {fillAfterRest && (
                      <CustomOrderCard
                        key="custom-order-rest"
                        offset={desktopRest.length % 3 === 1}
                      />
                    )}
                  </AnimatePresence>
                </motion.div>

                {remainingCount > 0 && (
                  <div className="mt-20 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((c) => c + PAGE_BATCH)}
                      className="min-h-[48px] rounded-full border border-[#B89B55] bg-[#FDFBF7] hover:bg-[#B89B55] text-[#2B2723] px-10 py-3 text-[11px] font-medium tracking-[0.22em] uppercase transition-all cursor-pointer"
                    >
                      Load More ({remainingCount})
                    </button>
                  </div>
                )}
              </section>
            )}
          </>
        ) : (
          <section className="max-w-[1360px] mx-auto px-8 lg:px-14 py-20">
            <div className="bg-[#F6F0E4] rounded-3xl border border-[#B89B55]/30 py-16 px-6 text-center max-w-2xl mx-auto">
              <Sparkles className="w-7 h-7 text-[#B89B55] mx-auto mb-4" strokeWidth={1.4} />
              <h2 className="font-serif text-[34px] text-[#2B2723]">
                Custom Designs Available in{' '}
                <span className="italic text-[#5A0F24]">
                  {activeCategoryObj.label}
                </span>
              </h2>
              <p className="mt-3 text-[15px] text-[#2B2723]/75 max-w-md mx-auto leading-relaxed">
                {searchQuery
                  ? `No pieces matched "${searchQuery}". Try clearing your search or enquire directly on WhatsApp.`
                  : 'Message us on WhatsApp and we will happily share custom designs and fabric options.'}
              </p>
              <div className="mt-7 flex items-center justify-center gap-3">
                <a
                  href={buildWhatsAppLink(
                    `Namaste NB – Nanad Bhabhi, I would like to enquire about custom ${activeCategoryObj.label} designs.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#B89B55] hover:bg-[#a98d49] text-[#2B2723] px-7 py-3 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setCategorySlug('all');
                  }}
                  className="min-h-[48px] inline-flex items-center justify-center rounded-full border border-[#B89B55] bg-[#FDFBF7] hover:bg-[#F6F0E4] text-[#2B2723] px-7 py-3 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors cursor-pointer"
                >
                  Show All Pieces
                </button>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Bottom Custom Order Banner (both mobile & desktop) */}
      <section className="bg-[#F6F0E4] border-t border-[#B89B55]/25 pt-12 pb-20 md:pt-20 md:pb-28">
        <div className="max-w-3xl mx-auto px-5 text-center">
          <p className="text-[11px] tracking-[0.32em] uppercase text-[#80672D] inline-flex items-center gap-3 mb-3">
            <span className="w-6 h-[1px] bg-[#B89B55]" />
            <span>Made to Order</span>
            <span className="w-6 h-[1px] bg-[#B89B55]" />
          </p>
          <h2 className="font-serif text-[32px] md:text-[46px] leading-[1.1] text-[#2B2723]">
            Want something <span className="italic text-[#5A0F24]">custom?</span>
          </h2>
          <p className="mt-3 text-[15px] md:text-[17px] text-[#2B2723]/75 max-w-xl mx-auto">
            Share your inspiration, colour palette, or occasion date — we tailor
            every outfit personally to your measurements.
          </p>
          <div className="mt-7">
            <a
              href={buildWhatsAppLink(
                'Namaste NB – Nanad Bhabhi, I would like to customise an outfit for an upcoming occasion.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[50px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#B89B55] hover:bg-[#a98d49] text-[#2B2723] px-9 py-3.5 text-xs font-medium tracking-[0.2em] uppercase transition-all shadow-[0_10px_28px_rgba(184,155,85,0.28)]"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
